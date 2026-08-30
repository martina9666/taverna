# Eroi da bancone

Gioco da tavolo per il salotto: la TV è il tabellone, i telefoni sono le pedine.
File statici, nessuna build.

    index.html      il tavolo sulla TV  (era tv.html)
    phone.html      il controller nel telefono
    characters.js   i sei eroi, disegnati in SVG
    config.js       le chiavi Supabase — già compilate
    schema.sql      tabelle, regole e motore di gioco

## Cosa fare, in ordine

1. **Supabase → SQL Editor**: incolla tutto `schema.sql` e premi Run.
   Deve arrivare in fondo dicendo "Success". È ripetibile: rilanciarlo non
   rompe niente.
2. **Supabase → Authentication → Providers**: attiva *Anonymous sign-ins*.
   Senza questo i telefoni non riescono a sedersi al tavolo.
3. **Vercel**: carica questa cartella. La TV apre l'indirizzo nudo
   (`iltuoprogetto.vercel.app`), i telefoni ci arrivano scansionando il QR.

Se qualcosa non va, il tabellone te lo scrive in rosso in mezzo allo schermo
invece di restare muto.

## Come si gioca

La TV mostra un codice di quattro lettere con il QR. Chi inquadra sceglie nome
e classe e si siede. Il primo arrivato fa partire la partita. Al proprio turno
si tira il dado dal telefono.

| Casella  | Effetto |
|----------|---------|
| Taverna  | l'oste rabbocca il boccale |
| Mostro   | tiro di scontro: due punti gloria, oppure un sorso |
| Tesoro   | tre punti gloria |
| Trappola | un sorso |
| Evento   | gloria, furto, brindisi doppio o sconosciuto generoso |

| Classe   | Tratto |
|----------|--------|
| Barbaro  | +2 a ogni tiro di scontro |
| Nano     | regge l'alcol: ogni sorso gli costa metà boccale |
| Elfa     | passo lesto: avanza una casella in più |
| Maga     | fortuna arcana: gli eventi cattivi le si girano bene |
| Ladro    | dita lunghe: +2 punti su ogni tesoro |
| Chierico | in taverna il boccale torna pieno, non mezzo |

Ogni sorso vale 20% del boccale. A boccale vuoto sviene: torna all'ingresso con
tre punti in meno e il bicchiere pieno a metà — nessuno viene eliminato. Vince
chi arriva a 20 punti gloria.

Il sorso non è mai automatico: il telefono mostra «Ho bevuto» e sei tu a
premerlo. Se al tavolo qualcuno beve analcolico la meccanica non cambia.

## Ritocchi rapidi

- **Ritmo delle animazioni**: in `index.html`, dentro `playTurn`, il
  `sleep(1250)` è il dado e il `215` è ogni passo della pedina.
- **Punti per vincere**: in `schema.sql`, il valore `'target', 20` dentro
  `create_room`.
- **Nuova classe**: una voce in `HEROES`, il disegno in `ART`
  (`characters.js`) e il tratto dentro `roll_dice`.

## Perché è fatto così

Il client non calcola mai niente. Il telefono chiede `roll_dice(codice)` e
riceve un esito; il dado lo tira Postgres dentro una funzione che verifica di
chi è il turno. Aprire la console del browser non serve a barare.

Ogni turno produce un solo evento con dentro tutta la sequenza — dado,
partenza, arrivo, casella, effetto, vita e punti finali. La TV lo legge e lo
suona come una linea del tempo di cinque secondi, con una coda che aspetta la
fine di un'animazione prima di iniziare la successiva.
