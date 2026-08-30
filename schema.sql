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
  hero       text not null default 'borik',
  seat       int  not null,
  sbronza    int  not null default 0,          -- 0 = lucido, 10 = KO
  glass      int  not null default 10,         -- sorsi rimasti nel bicchiere vero
  pos        int  not null default 0,
  points     int  not null default 0,
  faints     int  not null default 0,
  pending_sips int not null default 0,
  armed      boolean not null default false,   -- abilità caricata per questo turno
  once_used  boolean not null default false,   -- abilità da una volta a partita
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
-- migrazione dalla versione a boccale (life 0-100) alla Sbronza (0-10)
alter table public.players add column if not exists hero text not null default 'borik';
alter table public.players add column if not exists sbronza int not null default 0;
alter table public.players add column if not exists glass int not null default 10;
alter table public.players add column if not exists armed boolean not null default false;
alter table public.players add column if not exists once_used boolean not null default false;
alter table public.players drop column if exists color;
alter table public.players drop column if exists life;
update public.players set hero = 'borik' where hero not in
  ('borik','merlo','elira','brindisi','nix','morgana');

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
create or replace function public.join_room(p_code text, p_name text, p_hero text default 'borik')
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

  if p_hero not in ('borik','merlo','elira','brindisi','nix','morgana') then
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
--  ARMA L'ABILITÀ — si decide PRIMA di tirare, ed è la vera scelta
--  del turno. roll_dice poi la consuma.
-- =====================================================================

create or replace function public.arm_ability(p_code text)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare r public.rooms; me public.players;
begin
  select * into r from public.rooms where code = upper(p_code) for update;
  if not found then raise exception 'Partita inesistente'; end if;
  if r.phase <> 'playing' then raise exception 'La partita non è in corso'; end if;

  select * into me from public.players where room_id = r.id and user_id = auth.uid();
  if not found then raise exception 'Non sei a questo tavolo'; end if;
  if me.seat <> r.current_seat then raise exception 'Non è il tuo turno'; end if;
  if me.armed then raise exception 'Abilità già pronta'; end if;

  if me.hero in ('brindisi','morgana') and me.once_used then
    raise exception 'Questa abilità si usa una sola volta a partita';
  end if;

  if me.hero = 'borik' then
    if me.sbronza >= 9 then raise exception 'Troppo sbronzo per la furia'; end if;
    update public.players set sbronza = sbronza + 1, pending_sips = pending_sips + 1,
                              armed = true
     where id = me.id returning * into me;
  else
    update public.players set armed = true,
           once_used = (once_used or me.hero in ('brindisi','morgana'))
     where id = me.id returning * into me;
  end if;

  insert into public.events (room_id, type, payload)
  values (r.id, 'armed', jsonb_build_object('name', me.name, 'hero', me.hero,
                                            'sbronza', me.sbronza));

  return jsonb_build_object('ok', true, 'sbronza', me.sbronza);
end;
$$;

-- =====================================================================
--  TIRA I DADI — valida il turno, applica l'abilità armata, risolve
--  la casella e scrive un solo evento con tutta la sequenza.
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
  reroll boolean := false;
  from_pos int;
  to_pos int;
  lap boolean := false;
  tile text;
  d_sbr int := 0;
  d_points int := 0;
  outcome jsonb;
  battle int;
  ev_roll int;
  fainted boolean := false;
  next_seat int;
  winner uuid := null;
  used_ability boolean;
  ability_note text := null;
  victim public.players;
  payload jsonb;
begin
  select * into r from public.rooms where code = upper(p_code) for update;
  if not found then raise exception 'Partita inesistente'; end if;
  if r.phase <> 'playing' then raise exception 'La partita non è in corso'; end if;

  select * into me from public.players where room_id = r.id and user_id = auth.uid();
  if not found then raise exception 'Non sei a questo tavolo'; end if;
  if me.seat <> r.current_seat then raise exception 'Non è il tuo turno'; end if;

  board  := r.state -> 'board';
  target := coalesce((r.state ->> 'target')::int, 20);
  used_ability := me.armed;

  dice := floor(random() * 6)::int + 1;

  -- Merlò: il rilancio sui numeri bassi
  if used_ability and me.hero = 'merlo' and dice <= 2 then
    dice := floor(random() * 6)::int + 1;
    reroll := true;
    ability_note := 'Rilancio del mago';
  end if;

  -- Elira: una casella in più
  if used_ability and me.hero = 'elira' then
    dice := dice + 1;
    ability_note := 'Passo lungo';
  end if;

  from_pos := me.pos;
  to_pos   := (from_pos + dice) % jsonb_array_length(board);
  lap      := (from_pos + dice) >= jsonb_array_length(board);
  if lap then d_points := d_points + 1; end if;

  tile := board ->> to_pos;

  if tile = 'mostro' then
    battle := floor(random() * 6)::int + 1 + (me.points / 8)
              + (case when used_ability and me.hero = 'borik' then 2 else 0 end);
    if used_ability and me.hero = 'borik' then ability_note := 'Furia: +2'; end if;
    if battle >= 4 then
      d_points := d_points + 2;
      outcome := jsonb_build_object('kind','mostro','won',true,'battle',battle,
                 'title','Mostro abbattuto','text','Due punti gloria, e resti in piedi.');
    else
      d_sbr := d_sbr + 1;
      outcome := jsonb_build_object('kind','mostro','won',false,'battle',battle,
                 'title','Le prendi di santa ragione','text','Un sorso. Adesso.');
    end if;

  elsif tile = 'tesoro' then
    d_points := d_points + 3;
    outcome := jsonb_build_object('kind','tesoro','won',true,
               'title','Bottino','text','Tre punti gloria.');

  elsif tile = 'trappola' then
    d_sbr := d_sbr + 1;
    outcome := jsonb_build_object('kind','trappola','won',false,
               'title','Trappola','text','Un sorso, e sta zitto.');

  elsif tile = 'taverna' then
    d_sbr := -2;
    outcome := jsonb_build_object('kind','taverna','won',true,
               'title','Acqua e pane','text','L''oste ti rimette in sesto: due sbronze in meno.');

  else -- evento
    ev_roll := floor(random() * 4)::int;
    if ev_roll = 0 then
      d_points := d_points + 2;
      outcome := jsonb_build_object('kind','evento','won',true,
                 'title','Il bardo canta di te','text','Due punti gloria.');
    elsif ev_roll = 1 then
      d_sbr := d_sbr + 2;
      outcome := jsonb_build_object('kind','evento','won',false,
                 'title','Brindisi obbligatorio','text','Due sorsi. Le regole sono regole.');
    elsif ev_roll = 2 then
      d_points := d_points - 2;
      outcome := jsonb_build_object('kind','evento','won',false,
                 'title','Ti hanno derubato','text','Due punti gloria in meno.');
    else
      d_sbr := -1; d_points := d_points + 1;
      outcome := jsonb_build_object('kind','evento','won',true,
                 'title','Sconosciuto generoso','text','Un punto, e un bicchiere d''acqua.');
    end if;
  end if;

  -- Nix: se atterra addosso a qualcuno, gli sfila due punti
  if used_ability and me.hero = 'nix' then
    select * into victim from public.players
     where room_id = r.id and id <> me.id and pos = to_pos and points > 0
     order by points desc limit 1;
    if found then
      update public.players set points = greatest(0, points - 2) where id = victim.id;
      d_points := d_points + 2;
      ability_note := 'Scippo a ' || victim.name;
    else
      ability_note := 'Scippo a vuoto';
    end if;
  end if;

  -- Sir Brindisi: lo scudo annulla la sbronza in arrivo
  if used_ability and me.hero = 'brindisi' and d_sbr > 0 then
    ability_note := 'Scudo: sbronza annullata';
    d_sbr := 0;
  end if;

  -- Morgana: la sbronza la beve chi sta vincendo
  if used_ability and me.hero = 'morgana' and d_sbr > 0 then
    select * into victim from public.players
     where room_id = r.id and id <> me.id order by points desc limit 1;
    if found then
      update public.players
         set sbronza = least(10, sbronza + d_sbr),
             pending_sips = pending_sips + d_sbr,
             glass = greatest(0, glass - d_sbr)
       where id = victim.id;
      ability_note := 'Malocchio su ' || victim.name;
      d_sbr := 0;
    end if;
  end if;

  update public.players
     set pos     = to_pos,
         sbronza = greatest(0, least(10, sbronza + d_sbr)),
         points  = greatest(0, points + d_points),
         pending_sips = pending_sips + greatest(0, d_sbr),
         glass   = greatest(0, glass - greatest(0, d_sbr)),
         armed   = false
   where id = me.id
   returning * into me;

  -- KO: non elimini nessuno, lo rimandi all'ingresso più povero e mezzo sobrio
  if me.sbronza >= 10 then
    fainted := true;
    update public.players
       set sbronza = 5, pos = 0, points = greatest(0, points - 3), faints = faints + 1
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
    'dice', dice, 'reroll', reroll, 'from', from_pos, 'to', to_pos, 'lap', lap,
    'tile', tile, 'outcome', outcome,
    'ability', case when used_ability then ability_note else null end,
    'sips', greatest(0, d_sbr), 'd_sbr', d_sbr, 'd_points', d_points,
    'sbronza_after', me.sbronza, 'glass_after', me.glass, 'points_after', me.points,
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
     set sbronza = 0, glass = 10, pos = 0, points = 0, faints = 0, pending_sips = 0,
         armed = false, once_used = false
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

-- =====================================================================
--  RABBOCCA — il bicchiere torna pieno. La sbronza no.
-- =====================================================================

create or replace function public.refill_glass(p_code text)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare r public.rooms; me public.players;
begin
  select * into r from public.rooms where code = upper(p_code);
  if not found then raise exception 'Partita inesistente'; end if;

  update public.players set glass = 10
   where room_id = r.id and user_id = auth.uid()
   returning * into me;
  if not found then raise exception 'Non sei a questo tavolo'; end if;

  insert into public.events (room_id, type, payload)
  values (r.id, 'refill', jsonb_build_object('name', me.name, 'hero', me.hero));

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
grant execute on function public.arm_ability(text)                   to anon, authenticated;
grant execute on function public.refill_glass(text)                  to anon, authenticated;
