-- =====================================================================
--  EROI DA BANCONE — schema + motore di gioco
--  Incolla tutto questo nell'SQL Editor di Supabase ed esegui.
--  Tutta la logica sta qui dentro: i client non calcolano mai nulla.
-- =====================================================================

-- ---------- tabelle ----------

create table if not exists public.rooms (
  id            uuid primary key default gen_random_uuid(),
  code          text unique not null,
  phase         text not null default 'lobby',   -- lobby | playing | ended
  current_seat  int  not null default 0,
  turn_no       int  not null default 0,
  winner_id     uuid,
  state         jsonb not null default '{}'::jsonb,
  created_at    timestamptz not null default now()
);

create table if not exists public.players (
  id         uuid primary key default gen_random_uuid(),
  room_id    uuid not null references public.rooms(id) on delete cascade,
  user_id    uuid not null,
  name       text not null,
  hero       text not null default 'barbaro',   -- barbaro|nano|elfa|maga|ladro|chierico
  seat       int  not null,
  life       int  not null default 100,
  pos        int  not null default 0,
  points     int  not null default 0,
  faints     int  not null default 0,
  pending_sips int not null default 0,
  created_at timestamptz not null default now(),
  unique (room_id, seat),
  unique (room_id, user_id)
);

create table if not exists public.events (
  id         bigserial primary key,
  room_id    uuid not null references public.rooms(id) on delete cascade,
  type       text not null,                      -- joined | started | turn | drank | ended
  payload    jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- per chi aveva già creato le tabelle con la versione precedente
alter table public.players add column if not exists hero text not null default 'barbaro';
alter table public.players drop column if exists color;

create index if not exists events_room_idx on public.events (room_id, id desc);
create index if not exists players_room_idx on public.players (room_id, seat);

-- ---------- realtime ----------

-- Ripetibile: se una tabella è già nella pubblicazione, tira dritto
-- invece di interrompere tutto lo script.
do $$
declare t text;
begin
  foreach t in array array['rooms','players','events'] loop
    begin
      execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null;
    end;
  end loop;
end $$;

-- I client devono ricevere la riga completa negli UPDATE, non solo la PK.
alter table public.rooms    replica identity full;
alter table public.players  replica identity full;

-- ---------- RLS ----------
-- Lettura libera (è un gioco da tavolo: chi ha il codice vede la partita).
-- Scrittura: SOLO tramite le funzioni qui sotto, che sono security definer.

alter table public.rooms   enable row level security;
alter table public.players enable row level security;
alter table public.events  enable row level security;

drop policy if exists rooms_read   on public.rooms;
drop policy if exists players_read on public.players;
drop policy if exists events_read  on public.events;

create policy rooms_read   on public.rooms   for select to anon, authenticated using (true);
create policy players_read on public.players for select to anon, authenticated using (true);
create policy events_read  on public.events  for select to anon, authenticated using (true);

-- =====================================================================
--  IL TABELLONE
-- =====================================================================

create or replace function public.board_layout()
returns jsonb language sql immutable as $$
  select jsonb_build_array(
    'taverna','mostro','tesoro','trappola','mostro','evento',
    'taverna','mostro','tesoro','mostro','trappola','evento',
    'taverna','mostro','tesoro','trappola','mostro','evento',
    'taverna','mostro','tesoro','mostro','trappola','evento'
  );
$$;

create or replace function public.gen_code()
returns text language plpgsql as $$
declare
  alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';  -- niente O/0, I/1
  c text;
begin
  loop
    c := '';
    for i in 1..4 loop
      c := c || substr(alphabet, floor(random() * length(alphabet))::int + 1, 1);
    end loop;
    exit when not exists (select 1 from public.rooms where code = c);
  end loop;
  return c;
end;
$$;

-- =====================================================================
--  CREA STANZA  (la chiama la TV)
-- =====================================================================

create or replace function public.create_room()
returns jsonb
language plpgsql security definer set search_path = public as $$
declare r public.rooms;
begin
  insert into public.rooms (code, state)
  values (gen_code(), jsonb_build_object('board', board_layout(), 'target', 20))
  returning * into r;
  return jsonb_build_object('code', r.code, 'room_id', r.id);
end;
$$;

-- =====================================================================
--  ENTRA IN PARTITA  (la chiama il telefono)
-- =====================================================================

drop function if exists public.join_room(text, text, text);
create or replace function public.join_room(p_code text, p_name text, p_hero text default 'barbaro')
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  r public.rooms;
  p public.players;
  s int;
begin
  if auth.uid() is null then
    raise exception 'Devi essere autenticato';
  end if;

  select * into r from public.rooms where code = upper(p_code);
  if not found then
    raise exception 'Nessuna partita con il codice %', upper(p_code);
  end if;

  -- rientro dopo disconnessione: stesso utente, stessa pedina
  select * into p from public.players where room_id = r.id and user_id = auth.uid();
  if found then
    return jsonb_build_object('player_id', p.id, 'seat', p.seat, 'room_id', r.id, 'rejoined', true);
  end if;

  if r.phase <> 'lobby' then
    raise exception 'La partita è già iniziata';
  end if;

  select coalesce(max(seat) + 1, 0) into s from public.players where room_id = r.id;
  if s > 5 then
    raise exception 'Tavolo pieno: massimo 6 giocatori';
  end if;

  if p_hero not in ('barbaro','nano','elfa','maga','ladro','chierico') then
    raise exception 'Classe sconosciuta: %', p_hero;
  end if;

  insert into public.players (room_id, user_id, name, hero, seat)
  values (r.id, auth.uid(), trim(p_name), p_hero, s)
  returning * into p;

  insert into public.events (room_id, type, payload)
  values (r.id, 'joined', jsonb_build_object('name', p.name, 'seat', p.seat, 'hero', p.hero));

  return jsonb_build_object('player_id', p.id, 'seat', p.seat, 'room_id', r.id, 'rejoined', false);
end;
$$;

-- =====================================================================
--  INIZIA  (solo il giocatore al posto 0)
-- =====================================================================

create or replace function public.start_game(p_code text)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare r public.rooms; n int;
begin
  select * into r from public.rooms where code = upper(p_code);
  if not found then raise exception 'Partita inesistente'; end if;

  if not exists (select 1 from public.players
                 where room_id = r.id and user_id = auth.uid() and seat = 0) then
    raise exception 'Solo chi ha aperto il tavolo può iniziare';
  end if;

  select count(*) into n from public.players where room_id = r.id;
  if n < 2 then raise exception 'Servono almeno due giocatori'; end if;

  update public.rooms
     set phase = 'playing', current_seat = 0, turn_no = 1
   where id = r.id;

  insert into public.events (room_id, type, payload)
  values (r.id, 'started', jsonb_build_object('players', n));

  return jsonb_build_object('ok', true);
end;
$$;

-- =====================================================================
--  TIRA I DADI — il cuore. Valida il turno, risolve la casella,
--  scrive un solo evento con tutta la sequenza da animare.
-- =====================================================================

create or replace function public.roll_dice(p_code text)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  r public.rooms;
  me public.players;
  board jsonb;
  target int;
  dice int;
  from_pos int;
  to_pos int;
  lap boolean := false;
  tile text;
  d_life int := 0;
  d_points int := 0;
  sips int := 0;
  outcome jsonb;
  battle int;
  ev_roll int;
  fainted boolean := false;
  next_seat int;
  winner uuid := null;
  payload jsonb;
begin
  select * into r from public.rooms where code = upper(p_code) for update;
  if not found then raise exception 'Partita inesistente'; end if;
  if r.phase <> 'playing' then raise exception 'La partita non è in corso'; end if;

  select * into me from public.players
   where room_id = r.id and user_id = auth.uid();
  if not found then raise exception 'Non sei a questo tavolo'; end if;
  if me.seat <> r.current_seat then raise exception 'Non è il tuo turno'; end if;

  board  := r.state -> 'board';
  target := coalesce((r.state ->> 'target')::int, 20);

  dice := floor(random() * 6)::int + 1;
  if me.hero = 'elfa' then dice := dice + 1; end if;      -- passo lesto

  from_pos := me.pos;
  to_pos   := (from_pos + dice) % jsonb_array_length(board);
  lap      := (from_pos + dice) >= jsonb_array_length(board);
  if lap then d_points := d_points + 1; end if;

  tile := board ->> to_pos;

  if tile = 'mostro' then
    battle := floor(random() * 6)::int + 1 + (me.points / 8)
              + (case when me.hero = 'barbaro' then 2 else 0 end);   -- furia
    if battle >= 4 then
      d_points := d_points + 2;
      outcome := jsonb_build_object('kind','mostro','won',true,'battle',battle,
                 'title','Mostro abbattuto','text','Due punti gloria. Il boccale resta pieno.');
    else
      sips := 1; d_life := d_life - 20;
      outcome := jsonb_build_object('kind','mostro','won',false,'battle',battle,
                 'title','Le prendi di santa ragione','text','Un sorso. Adesso.');
    end if;

  elsif tile = 'tesoro' then
    d_points := d_points + 3 + (case when me.hero = 'ladro' then 2 else 0 end);  -- dita lunghe
    outcome := jsonb_build_object('kind','tesoro','won',true,
               'title','Bottino','text','Tre punti gloria.');

  elsif tile = 'trappola' then
    sips := 1; d_life := d_life - 20;
    outcome := jsonb_build_object('kind','trappola','won',false,
               'title','Trappola','text','Un sorso, e sta zitto.');

  elsif tile = 'taverna' then
    d_life := least(case when me.hero = 'chierico' then 100 else 40 end, 100 - me.life);
    outcome := jsonb_build_object('kind','taverna','won',true,
               'title','Giro di rabbocco','text','L''oste ti riempie il boccale.');

  else -- evento
    ev_roll := floor(random() * 4)::int;
    if me.hero = 'maga' and ev_roll in (1,2) then ev_roll := 0; end if;  -- fortuna arcana
    if ev_roll = 0 then
      d_points := d_points + 2;
      outcome := jsonb_build_object('kind','evento','won',true,
                 'title','Il bardo canta di te','text','Due punti gloria.');
    elsif ev_roll = 1 then
      sips := 2; d_life := d_life - 40;
      outcome := jsonb_build_object('kind','evento','won',false,
                 'title','Brindisi obbligatorio','text','Due sorsi. Le regole sono regole.');
    elsif ev_roll = 2 then
      d_points := d_points - 2;
      outcome := jsonb_build_object('kind','evento','won',false,
                 'title','Ti hanno derubato','text','Due punti gloria in meno.');
    else
      d_life := least(20, 100 - me.life); d_points := d_points + 1;
      outcome := jsonb_build_object('kind','evento','won',true,
                 'title','Sconosciuto generoso','text','Un punto e un dito di birra.');
    end if;
  end if;

  if me.hero = 'nano' and d_life < 0 then                -- regge l'alcol
    d_life := ceil(d_life / 2.0)::int;
  end if;

  update public.players
     set pos    = to_pos,
         life   = greatest(0, least(100, life + d_life)),
         points = greatest(0, points + d_points),
         pending_sips = pending_sips + sips
   where id = me.id
   returning * into me;

  -- svenimento: non elimini nessuno, lo rimandi all'ingresso più povero
  if me.life <= 0 then
    fainted := true;
    update public.players
       set life = 60, pos = 0, points = greatest(0, points - 3), faints = faints + 1
     where id = me.id
     returning * into me;
  end if;

  if me.points >= target then winner := me.id; end if;

  select seat into next_seat from public.players
   where room_id = r.id and seat > r.current_seat order by seat limit 1;
  if next_seat is null then
    select min(seat) into next_seat from public.players where room_id = r.id;
  end if;

  update public.rooms
     set current_seat = case when winner is null then next_seat else current_seat end,
         turn_no      = turn_no + 1,
         phase        = case when winner is null then 'playing' else 'ended' end,
         winner_id    = winner
   where id = r.id;

  payload := jsonb_build_object(
    'player_id', me.id, 'seat', me.seat, 'name', me.name, 'hero', me.hero,
    'dice', dice, 'from', from_pos, 'to', to_pos, 'lap', lap,
    'tile', tile, 'outcome', outcome,
    'sips', sips, 'd_life', d_life, 'd_points', d_points,
    'life_after', me.life, 'points_after', me.points,
    'fainted', fainted, 'next_seat', next_seat, 'winner', winner
  );

  insert into public.events (room_id, type, payload) values (r.id, 'turn', payload);

  if winner is not null then
    insert into public.events (room_id, type, payload)
    values (r.id, 'ended', jsonb_build_object('name', me.name, 'hero', me.hero, 'points', me.points));
  end if;

  return payload;
end;
$$;

-- =====================================================================
--  HO BEVUTO  (conferma manuale: nessuno beve al posto tuo)
-- =====================================================================

create or replace function public.ack_drink(p_code text)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare r public.rooms; me public.players;
begin
  select * into r from public.rooms where code = upper(p_code);
  if not found then raise exception 'Partita inesistente'; end if;

  update public.players set pending_sips = 0
   where room_id = r.id and user_id = auth.uid()
   returning * into me;
  if not found then raise exception 'Non sei a questo tavolo'; end if;

  insert into public.events (room_id, type, payload)
  values (r.id, 'drank', jsonb_build_object('name', me.name, 'hero', me.hero));

  return jsonb_build_object('ok', true);
end;
$$;

-- =====================================================================
--  RESET DEL TAVOLO — riporta tutti a zero senza cambiare codice
-- =====================================================================

create or replace function public.reset_room(p_code text)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare r public.rooms;
begin
  select * into r from public.rooms where code = upper(p_code) for update;
  if not found then raise exception 'Partita inesistente'; end if;

  if not exists (select 1 from public.players
                 where room_id = r.id and user_id = auth.uid() and seat = 0) then
    raise exception 'Solo chi ha aperto il tavolo può azzerare la partita';
  end if;

  update public.players
     set life = 100, pos = 0, points = 0, faints = 0, pending_sips = 0
   where room_id = r.id;

  -- via la cronologia: le animazioni non devono ripartire da capo
  delete from public.events where room_id = r.id;

  update public.rooms
     set phase = 'lobby', current_seat = 0, turn_no = 0, winner_id = null
   where id = r.id;

  insert into public.events (room_id, type, payload)
  values (r.id, 'reset', '{}'::jsonb);

  return jsonb_build_object('ok', true);
end;
$$;

-- ---------- permessi ----------

grant execute on function public.create_room()                       to anon, authenticated;
grant execute on function public.join_room(text, text, text)         to anon, authenticated;
grant execute on function public.start_game(text)                    to anon, authenticated;
grant execute on function public.roll_dice(text)                     to anon, authenticated;
grant execute on function public.ack_drink(text)                     to anon, authenticated;
grant execute on function public.reset_room(text)                    to anon, authenticated;
