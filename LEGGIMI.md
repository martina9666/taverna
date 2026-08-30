# Le tue immagini

Metti i PNG qui dentro con i nomi esatti indicati sotto e il gioco li usa
da solo. Se un file manca, resta il disegno vettoriale: puoi aggiungerne
uno alla volta e vedere il risultato subito, senza rompere niente.

Formato: **PNG con sfondo trasparente**, quadrati.
Ritratti e icone 512×512, mostri 1024×1024, centro e sfondo 1200×1200.

## Ritratti degli eroi — valgono per tutti i temi

    art/eroi/borik.png
    art/eroi/merlo.png
    art/eroi/elira.png
    art/eroi/brindisi.png
    art/eroi/nix.png
    art/eroi/morgana.png

Vengono ritagliati in tondo, quindi inquadra il volto al centro e lascia
un po' d'aria attorno.

## Per ogni tema — cartella con l'identificativo del tema

Gli identificativi sono: `taverna`, `collegio`, `bestiole`, `ribellione`,
`regno`, `cacciatore`, `ali`, `nebulosa`, `abissi`, `neon`.

### Icone delle cinque caselle

    art/<tema>/taverna.png
    art/<tema>/mostro.png
    art/<tema>/tesoro.png
    art/<tema>/trappola.png
    art/<tema>/evento.png

Devono leggersi piccolissime, a tre metri di distanza: silhouette netta,
pochi dettagli, un colore dominante.

### I sette mostri — l'ordine conta, va dal più debole al più forte

    art/<tema>/mostro-0.png     il più debole, difficoltà 8
    art/<tema>/mostro-1.png     difficoltà 10
    art/<tema>/mostro-2.png     difficoltà 12
    art/<tema>/mostro-3.png     difficoltà 13
    art/<tema>/mostro-4.png     difficoltà 15
    art/<tema>/mostro-5.png     difficoltà 17
    art/<tema>/mostro-6.png     il più temibile, difficoltà 19

I nomi li trovi in `themes.js`, nella voce `deck.mostro` del tuo tema, e
sono nello stesso ordine. Questi compaiono grandi al centro dello schermo
quando li incontri: è qui che conviene mettere il lavoro migliore.

### Il fondo del tabellone

    art/<tema>/centro.png    l'illustrazione al centro del quadrato
    art/<tema>/sfondo.png    una texture di fondo, resta al 50% di opacità

Il centro è coperto in parte dalle carte che si girano, quindi tienilo
scuro ai bordi e senza scritte importanti al centro esatto.

## Suggerimenti per generarle

Chiedi immagini **con sfondo trasparente**, stile coerente fra loro, e
per i mostri una posa frontale a figura intera. Genera tutti i sette
mostri di un tema nella stessa sessione, così mantengono lo stesso tratto.
Usa ambientazioni tue: personaggi di film, serie e videogiochi sono marchi
registrati e non puoi metterli in un gioco che pensi di pubblicare.
