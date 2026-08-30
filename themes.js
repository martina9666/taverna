// ════════════════════════════════════════════════════════════════════
//  I TEMI
//  Un tema è solo dati: palette, nomi delle caselle, titolo. Per
//  aggiungerne uno basta copiare un blocco qui sotto e cambiare i
//  valori — non serve toccare né il tabellone né il motore di gioco.
//
//  Nota: usa ambientazioni tue o di pubblico dominio. Personaggi e
//  mondi di film, serie o videogiochi sono marchi registrati e non si
//  possono usare in un gioco che pensi di pubblicare o vendere.
// ════════════════════════════════════════════════════════════════════

export const THEMES = [

{ id:'taverna',
  name:'Taverna Maledetta',
  tagline:'Bevi, combatti, sopravvivi',
  icons:'fantasy',
  deck:{ mostro:["Cane dell’Oste","Ratto della Cantina","Ubriacone Splatucco","Mimic del Boccale","Orco del Bancone","Cavaliere Senza Fegato","Luppolax, Drago della Birra"], tesoro:["Elisir del Coraggio","Borsa di Monete","Pozione Annacquata","Spada Arrugginita","Calice d’Argento","Pane e Formaggio"], trappola:["Brindisi Reale","Boccale Stregato","Sbornia Anticipata","Mano Pesante dell’Oste","Conto Salato","Nebbia nel Cranio"], evento:["Il Bardo Canta di Te","Rissa Generale","Sconosciuto Generoso","Borseggiato","Giro Offerto","Scommessa Vinta"], taverna:["Acqua e Pane","Zuppa dell’Oste","Riposo sulla Panca"] },
  tiles:{ taverna:'Taverna', mostro:'Mostro', tesoro:'Bottino',
          trappola:'Maledizione', evento:'Evento' },
  tint:{ taverna:'#4E9B78', mostro:'#C4392B', tesoro:'#C98B2E',
         trappola:'#9B5FA8', evento:'#4A8FC4' },
  css:{ night:'#17100D', wood:'#2E1D14', rim:'#5A3D28', parch:'#F0DFB8',
        dim:'#A08767', accent:'#F2A93B', brass:'#C98B2E', blood:'#C4392B',
        jade:'#4E9B78', felt:'#2B2521', cell:'#221C18', ink:'#12100E',
        edge1:'#3A2E24', edge2:'#4A3B2C' } },

{ id:'nebulosa',
  name:'Rotta Nebulosa',
  tagline:'Contrabbando fra le stelle',
  icons:'spazio',
  deck:{ mostro:["Drone Spazzino","Sciame Metallico","Pirata Solitario","Relitto Vivente","Bestia da Stiva","Corsaro Corazzato","Leviatano del Vuoto"], tesoro:["Cella a Ioni","Crediti","Depuratore d’Acqua","Utensile Raro","Nucleo Prezioso","Razione Doppia"], trappola:["Distillato di Stiva","Fermentato Locale","Giro al Bar Orbitale","Fuga di Gas","Dazio di Attracco","Vertigine da Salto"], evento:["Segnale Amico","Speronamento","Mercante Onesto","Predoni Rapidi","Baldoria all’Attracco","Rotta Fortunata"], taverna:["Acqua Filtrata","Pasto Riscaldato","Ciclo di Sonno"] },
  tiles:{ taverna:'Attracco', mostro:'Predone', tesoro:'Relitto',
          trappola:'Avaria', evento:'Anomalia' },
  tint:{ taverna:'#3FD0C0', mostro:'#E8517A', tesoro:'#F2C044',
         trappola:'#8A6BE0', evento:'#4FA8F5' },
  css:{ night:'#080B16', wood:'#141A2E', rim:'#2C3654', parch:'#DCE6F5',
        dim:'#7C89A8', accent:'#3FD0C0', brass:'#F2C044', blood:'#E8517A',
        jade:'#3FD0C0', felt:'#101728', cell:'#0D1322', ink:'#050810',
        edge1:'#1B2440', edge2:'#2A3760' } },

{ id:'collegio',
  name:'Accademia Arcana',
  tagline:'Studia, incanta, non farti scoprire',
  icons:'arcano',
  deck:{ mostro:["Gatto del Custode","Troll del Sotterraneo","Ragno della Serra","Specchio Bugiardo","Guardiano di Pietra","Professore Furioso","Basilisco d’Inchiostro"], tesoro:["Bacchetta di Scorta","Sacchetto di Zecchini","Cioccorana","Mantello Rammendato","Coppa del Torneo","Panino della Cucina"], trappola:["Sciroppo Bollicino","Idromele Speziato","Ponce del Preside","Calderone Traboccante","Multa del Bidello","Incantesimo Confusorio"], evento:["Punti alla Casa","Duello nel Corridoio","Elfo Generoso","Gufo Ladro","Festa nei Dormitori","Scommessa sul Torneo"], taverna:["Tè e Biscotti","Zuppa del Refettorio","Sonnellino in Biblioteca"] },
  tiles:{ taverna:'Refettorio', mostro:'Bestia', tesoro:'Reliquia',
          trappola:'Maleficio', evento:'Prodigio' },
  tint:{ taverna:'#6FBF73', mostro:'#B03A4A', tesoro:'#D9A441',
         trappola:'#7A5AA8', evento:'#3E8FA8' },
  css:{ night:'#0F1512', wood:'#1C2A22', rim:'#3A5244', parch:'#EDE3CB',
        dim:'#93A392', accent:'#D9A441', brass:'#D9A441', blood:'#B03A4A',
        jade:'#6FBF73', felt:'#16211B', cell:'#111A15', ink:'#0A0F0C',
        edge1:'#243428', edge2:'#33482F' } },

{ id:'abissi',
  name:'Abissi di Corallo',
  tagline:'Scendi, respira, non guardare indietro',
  icons:'natura',
  deck:{ mostro:["Granchio Corazzato","Murena","Medusa Ardente","Conchiglia Vorace","Squalo Cieco","Piovra Antica","Leviatano di Corallo"], tesoro:["Perla","Dobloni","Alga Curativa","Arpione","Corona Sommersa","Provviste Asciutte"], trappola:["Rum del Relitto","Acqua Salmastra","Brindisi ai Naufraghi","Corrente Violenta","Pedaggio del Nostromo","Narcosi"], evento:["Canto delle Sirene","Assalto del Branco","Delfino Amico","Sciacallo di Relitti","Festa sul Ponte","Rotta Fortunata"], taverna:["Bolla d’Aria","Pasto sul Ponte","Riposo in Amaca"] },
  tiles:{ taverna:'Bolla d\u2019aria', mostro:'Creatura', tesoro:'Tesoro',
          trappola:'Corrente', evento:'Miraggio' },
  tint:{ taverna:'#5FD6C4', mostro:'#E07A3F', tesoro:'#F0D264',
         trappola:'#6E7BE0', evento:'#48B6D9' },
  css:{ night:'#04141C', wood:'#0C2733', rim:'#1E4A5C', parch:'#DFF2F5',
        dim:'#6E97A3', accent:'#5FD6C4', brass:'#F0D264', blood:'#E07A3F',
        jade:'#5FD6C4', felt:'#08202B', cell:'#061A23', ink:'#020D13',
        edge1:'#0F3140', edge2:'#175064' } },

// ── generi classici, con nomi e colori originali ────────────────────

{ id:'bestiole',
  name:'Mostri Tascabili',
  tagline:'Cattura, allena, non farti mordere',
  icons:'natura',
  deck:{ mostro:["Roditopo","Alacorta","Sassoduro","Fiammacoda","Zannalunga","Guardiano di Palestra","Leggendaria del Lago"], tesoro:["Sfera Extra","Monetine","Bacca Lenitiva","Pietra Lucente","Medaglia","Panino Riso"], trappola:["Bibita Frizzante","Latte Curativo","Sciroppo Amaro","Puntura Velenosa","Tassa del Centro","Polvere Confondente"], evento:["Applauso del Pubblico","Scontro Improvviso","Allenatore Gentile","Borsa Rubata","Festa al Villaggio","Torneo Vinto"], taverna:["Acqua Fresca","Pasto Completo","Riposo al Centro"] },
  tiles:{ taverna:'Centro Cura', mostro:'Bestiola Selvatica', tesoro:'Bacca d\u2019Oro',
          trappola:'Erba Alta', evento:'Scambio' },
  tint:{ taverna:'#4FC08D', mostro:'#F0603C', tesoro:'#F5C93F',
         trappola:'#7B5AC4', evento:'#3FA9E8' },
  css:{ night:'#0E1418', wood:'#17242B', rim:'#2E4A54', parch:'#EAF4F2',
        dim:'#7FA0A8', accent:'#F5C93F', brass:'#F5C93F', blood:'#F0603C',
        jade:'#4FC08D', felt:'#132028', cell:'#0F1A20', ink:'#070E12',
        edge1:'#1B2E36', edge2:'#28454F' } },

{ id:'ribellione',
  name:'Ribellione Galattica',
  tagline:'Un impero cade un pezzo per volta',
  icons:'spazio',
  deck:{ mostro:["Drone Ricognitore","Sentinella","Mercenario","Cacciatore di Taglie","Ufficiale Imperiale","Comandante Corazzato","Incrociatore Ammiraglia"], tesoro:["Cella Energetica","Crediti","Razione Idrica","Blaster Usato","Cristallo Raro","Kit Medico"], trappola:["Distillato di Cargo","Grappa di Stiva","Doppio Giro al Bar","Perdita d’Ossigeno","Dazio Doganale","Interferenza"], evento:["Trasmissione Amica","Abbordaggio","Pilota Generoso","Furto nel Molo","Festa dei Ribelli","Contratto Vinto"], taverna:["Acqua Riciclata","Razione Calda","Sonno in Branda"] },
  tiles:{ taverna:'Base Ribelle', mostro:'Pattuglia', tesoro:'Cristallo',
          trappola:'Campo Minato', evento:'Trasmissione' },
  tint:{ taverna:'#42C9B0', mostro:'#E23C3C', tesoro:'#E8D26A',
         trappola:'#9A63D6', evento:'#3E8FE0' },
  css:{ night:'#06070C', wood:'#12141F', rim:'#2A2F45', parch:'#E4E8F2',
        dim:'#7A8199', accent:'#42C9B0', brass:'#E8D26A', blood:'#E23C3C',
        jade:'#42C9B0', felt:'#0D0F18', cell:'#0A0C13', ink:'#030407',
        edge1:'#181C2C', edge2:'#262C44' } },

{ id:'regno',
  name:'Il Regno Spezzato',
  tagline:'Tre frammenti, un mondo da rimettere insieme',
  icons:'fantasy',
  deck:{ mostro:["Slime di Palude","Corvo Nero","Lupo Grigio","Armatura Vuota","Golem di Roccia","Cavaliere Ombra","Drago del Crepuscolo"], tesoro:["Cuore di Cristallo","Rupie","Pozione Rossa","Scudo di Legno","Frammento Sacro","Pane del Villaggio"], trappola:["Sidro Fermentato","Pozione Sbagliata","Brindisi al Re","Rovo Velenoso","Pedaggio del Ponte","Nebbia della Palude"], evento:["Canto del Menestrello","Imboscata","Fata Guaritrice","Ladro nel Bosco","Sagra del Raccolto","Sfida Vinta"], taverna:["Acqua di Fonte","Stufato del Villaggio","Riposo al Falò"] },
  tiles:{ taverna:'Villaggio', mostro:'Guardiano', tesoro:'Frammento',
          trappola:'Rovo Nero', evento:'Spiritello' },
  tint:{ taverna:'#5FBF6B', mostro:'#C24A2E', tesoro:'#EFC748',
         trappola:'#6B5FC4', evento:'#48BFD9' },
  css:{ night:'#0C140E', wood:'#17281A', rim:'#33532F', parch:'#F1F0D8',
        dim:'#93A88C', accent:'#EFC748', brass:'#EFC748', blood:'#C24A2E',
        jade:'#5FBF6B', felt:'#122016', cell:'#0E1A12', ink:'#060D08',
        edge1:'#1D3320', edge2:'#2C4A2C' } },

{ id:'cacciatore',
  name:'Il Cacciatore Grigio',
  tagline:'Il minore dei mali si sceglie ogni notte',
  icons:'fantasy',
  deck:{ mostro:["Ghoul","Lupo Mannaro","Strige","Annegatore","Grifone","Lesir","Drago Antico"], tesoro:["Fiala d’Argento","Corone","Decotto Amaro","Spada d’Argento","Trofeo","Pane Nero"], trappola:["Acquavite Forte","Vino di Contrabbando","Bevuta col Villico","Ferita Infetta","Tassa della Gilda","Maledizione Minore"], evento:["Ballata del Bardo","Rissa alla Locanda","Mercante Generoso","Borsa Tagliata","Festa del Raccolto","Contratto Ben Pagato"], taverna:["Acqua di Pozzo","Zuppa della Locanda","Notte al Sicuro"] },
  tiles:{ taverna:'Locanda', mostro:'Contratto', tesoro:'Bottino',
          trappola:'Agguato', evento:'Presagio' },
  tint:{ taverna:'#8A9A6B', mostro:'#B02F2F', tesoro:'#C9A356',
         trappola:'#6E5A8A', evento:'#4E7F93' },
  css:{ night:'#100F0E', wood:'#1E1C19', rim:'#3D3833', parch:'#DCD6C6',
        dim:'#8A8175', accent:'#C9A356', brass:'#C9A356', blood:'#B02F2F',
        jade:'#8A9A6B', felt:'#191715', cell:'#141210', ink:'#080706',
        edge1:'#242118', edge2:'#332E24' } },

{ id:'ali',
  name:'Fate di Lumaria',
  tagline:'La magia è amicizia, e qualche scazzottata',
  icons:'arcano',
  deck:{ mostro:["Folletto Dispettoso","Ombra Sussurrante","Vespa di Rovi","Specchio Oscuro","Strega Minore","Regina delle Ombre","Drago di Cenere"], tesoro:["Polvere di Stelle","Gemme","Nettare Chiaro","Ala di Ricambio","Corona di Cristallo","Dolcetto di Miele"], trappola:["Nettare Frizzante","Sciroppo Incantato","Brindisi alla Regina","Rovo Velenoso","Pegno Magico","Incanto Confusorio"], evento:["Applauso delle Fate","Scontro fra Amiche","Sorella Generosa","Furto d’Incanto","Ballo di Corte","Prova Superata"], taverna:["Rugiada Fresca","Banchetto delle Fate","Riposo nel Bocciolo"] },
  tiles:{ taverna:'Fonte', mostro:'Ombra', tesoro:'Gemma',
          trappola:'Incanto Nero', evento:'Trasformazione' },
  tint:{ taverna:'#5FD9C0', mostro:'#E8478F', tesoro:'#F5D45F',
         trappola:'#8F5FE0', evento:'#5FB0F5' },
  css:{ night:'#140A1C', wood:'#241333', rim:'#482B63', parch:'#F7E9FA',
        dim:'#A98CBD', accent:'#E8478F', brass:'#F5D45F', blood:'#E8478F',
        jade:'#5FD9C0', felt:'#1D1029', cell:'#180D22', ink:'#0C0612',
        edge1:'#2C1840', edge2:'#432461' } },

{ id:'neon',
  name:'Isola della Tempesta',
  tagline:'Corri, hackera, non firmare niente',
  icons:'spazio',
  deck:{ mostro:["Drone di Guardia","Cane Cibernetico","Buttafuori","Torretta","Agente Corporativo","Mercenario Aumentato","Intelligenza Ribelle"], tesoro:["Scudo Piccolo","Crediti","Barretta Energetica","Modulo Usato","Chiave Maestra","Ricarica Completa"], trappola:["Bibita Fluo","Distillato Sintetico","Giro al Chiosco","Sovraccarico","Multa di Rete","Interferenza Neurale"], evento:["Sponsor Generoso","Inseguimento","Fixer Onesto","Portafoglio Clonato","Rave nel Settore","Gara Vinta"], taverna:["Acqua Depurata","Pasto Caldo","Reset nel Capsulotel"] },
  tiles:{ taverna:'Chiosco', mostro:'Sicurezza', tesoro:'Chiave',
          trappola:'Sovraccarico', evento:'Glitch' },
  tint:{ taverna:'#3FE0B0', mostro:'#FF3D6E', tesoro:'#F5E04F',
         trappola:'#A24FFF', evento:'#3FC5FF' },
  css:{ night:'#06060E', wood:'#111124', rim:'#2A2A52', parch:'#E8ECFF',
        dim:'#7A7AA8', accent:'#3FE0B0', brass:'#F5E04F', blood:'#FF3D6E',
        jade:'#3FE0B0', felt:'#0C0C1C', cell:'#090914', ink:'#030308',
        edge1:'#161632', edge2:'#22224A' } },

{ id:'medievale', name:'Regno Medievale', tagline:'Conquista feudi, castelli e gloria', icons:'fantasy',
  deck:{ mostro:["Lupo della Foresta","Brigante","Cinghiale Corazzato","Cavaliere Nero","Troll del Ponte","Drago delle Torri","Re Ombra"], tesoro:["Chiave del Castello","Fiorini","Erbe Curative","Spada Forgiata","Corona Reale","Provviste"], trappola:["Ponte Crollato","Pozzo Avvelenato","Assedio","Imboscata","Pedaggio del Feudo","Nebbia Nera"], evento:["Fiera del Villaggio","Duello d’Onore","Mercante Errante","Furto al Mercato","Banchetto Reale","Torneo Vinto"], taverna:["Acqua di Fonte","Stufato Caldo","Riposo alla Locanda"] },
  tiles:{taverna:'Castello',mostro:'Assedio',tesoro:'Feudo',trappola:'Segreta',evento:'Torneo'},
  tint:{taverna:'#587B45',mostro:'#A83232',tesoro:'#C89B3C',trappola:'#624B78',evento:'#3F7187'},
  css:{night:'#0B0C09',wood:'#211B12',rim:'#493A26',parch:'#E7D7B0',dim:'#97866A',accent:'#D0A64B',brass:'#C89B3C',blood:'#A83232',jade:'#587B45',felt:'#182018',cell:'#151711',ink:'#080906',edge1:'#2D261B',edge2:'#463923'} },

];

// ════════════════════════════════════════════════════════════════════
//  I TUOI TEMI
//  Qui dentro scrivi quello che vuoi: è il tuo tavolo di casa. Copia un
//  blocco qui sopra, cambia i cinque nomi delle caselle e i colori, e
//  compare nel selettore del telefono. Ricordati di svuotare questo
//  elenco prima di pubblicare o vendere il gioco.
// ════════════════════════════════════════════════════════════════════


// I temi illustrati principali compaiono per primi nel selettore.
const ORDINE_PRINCIPALE = ['taverna','collegio','neon','ribellione','bestiole','cacciatore','ali','medievale'];
THEMES.sort((a,b)=>{
  const ai=ORDINE_PRINCIPALE.indexOf(a.id), bi=ORDINE_PRINCIPALE.indexOf(b.id);
  return (ai<0?999:ai)-(bi<0?999:bi);
});

export const MIEI_TEMI = [
  // { id:'mio1', name:'...', tagline:'...',
  //   tiles:{ taverna:'...', mostro:'...', tesoro:'...',
  //           trappola:'...', evento:'...' },
  //   tint:{ taverna:'#4E9B78', mostro:'#C4392B', tesoro:'#C98B2E',
  //          trappola:'#9B5FA8', evento:'#4A8FC4' },
  //   css:{ night:'#17100D', wood:'#2E1D14', rim:'#5A3D28', parch:'#F0DFB8',
  //         dim:'#A08767', accent:'#F2A93B', brass:'#C98B2E', blood:'#C4392B',
  //         jade:'#4E9B78', felt:'#2B2521', cell:'#221C18', ink:'#12100E',
  //         edge1:'#3A2E24', edge2:'#4A3B2C' } },
];

THEMES.push(...MIEI_TEMI);

// Anche le parole fanno parte dell'ambientazione: TV e telefono le leggono qui.
const UI_BY_THEME = {
  taverna:    {points:'gloria', danger:'sbronza', reserve:'sorsi nel boccale', roll:'Tira i dadi', attack:'Attacca!', refill:'Rabbocca il boccale', acknowledge:'Ho bevuto', difficulty:'classe difficoltà', turn:'tocca a', prompt:'tira il dado dal telefono'},
  nebulosa:   {points:'crediti', danger:'stress di bordo', reserve:'ossigeno', roll:'Avvia il lancio', attack:'Fuoco!', refill:'Ricarica ossigeno', acknowledge:'Danno registrato', difficulty:'livello minaccia', turn:'rotta di', prompt:'avvia il lancio dal comunicatore'},
  collegio:   {points:'punti casata', danger:'caos magico', reserve:'cariche bacchetta', roll:'Lancia i dadi', attack:'Duella!', refill:'Ricarica la bacchetta', acknowledge:'Incantesimo subito', difficulty:'livello d’incanto', turn:'lezione di', prompt:'lancia il dado dal grimorio'},
  abissi:     {points:'perle', danger:'narcosi', reserve:'aria rimasta', roll:'Lancia i dadi', attack:'Colpisci!', refill:'Ricarica l’aria', acknowledge:'Effetto subito', difficulty:'profondità pericolo', turn:'immersione di', prompt:'lancia il dado dal sonar'},
  bestiole:   {points:'medaglie', danger:'stanchezza', reserve:'energia squadra', roll:'Lancia i dadi', attack:'Sfida!', refill:'Cura la squadra', acknowledge:'Effetto applicato', difficulty:'livello sfida', turn:'turno di', prompt:'lancia il dado dal dispositivo'},
  ribellione: {points:'onore ribelle', danger:'allerta imperiale', reserve:'cariche energetiche', roll:'Lancia i dadi', attack:'Combatti!', refill:'Ricarica la cella', acknowledge:'Danno registrato', difficulty:'livello minaccia', turn:'missione di', prompt:'lancia il dado dal comunicatore'},
  regno:      {points:'frammenti', danger:'maledizione', reserve:'cuori rimasti', roll:'Lancia i dadi', attack:'Combatti!', refill:'Riposa al villaggio', acknowledge:'Colpo subito', difficulty:'forza guardiano', turn:'viaggio di', prompt:'lancia il dado dal talismano'},
  cacciatore: {points:'corone', danger:'tossicità', reserve:'pozioni rimaste', roll:'Getta i dadi', attack:'Affronta il mostro!', refill:'Prepara le pozioni', acknowledge:'Pozione bevuta', difficulty:'pericolosità', turn:'contratto di', prompt:'getta il dado dal medaglione'},
  ali:        {points:'luce', danger:'ombra', reserve:'energia magica', roll:'Lancia i dadi', attack:'Trasformati!', refill:'Ricarica la magia', acknowledge:'Magia usata', difficulty:'potere oscuro', turn:'volo di', prompt:'lancia il dado dal cristallo'},
  neon:       {points:'crediti vittoria', danger:'allerta', reserve:'energia', roll:'Avvia il lancio', attack:'Hackera!', refill:'Ricarica energia', acknowledge:'Sovraccarico gestito', difficulty:'livello sicurezza', turn:'corsa di', prompt:'avvia il lancio dal controller'},
  medievale:  {points:'prestigio', danger:'ferite', reserve:'provviste', roll:'Lancia i dadi', attack:'All’assalto!', refill:'Rifornisci le scorte', acknowledge:'Danno subito', difficulty:'forza nemica', turn:'turno di', prompt:'lancia il dado dallo scudo'}
};
const UI_FALLBACK = UI_BY_THEME.taverna;
THEMES.forEach(t => { t.ui = {...UI_FALLBACK, ...(UI_BY_THEME[t.id] || {})}; });

export const theme = id => THEMES.find(t => t.id === id) || THEMES[0];

// Applica un tema alla pagina: variabili CSS più nomi delle caselle.
export function applyTheme(id, TINT, TILE){
  const t = theme(id), root = document.documentElement;
  for(const [k,v] of Object.entries(t.css)) root.style.setProperty('--' + k, v);
  if(TINT) for(const k in t.tint) TINT[k] = t.tint[k];
  if(TILE) for(const k in t.tiles) TILE[k] = { n: t.tiles[k] };
  return t;
}
