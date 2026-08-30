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
  tiles:{ taverna:'Attracco', mostro:'Predone', tesoro:'Relitto',
          trappola:'Avaria', evento:'Anomalia' },
  tint:{ taverna:'#3FD0C0', mostro:'#E8517A', tesoro:'#F2C044',
         trappola:'#8A6BE0', evento:'#4FA8F5' },
  css:{ night:'#080B16', wood:'#141A2E', rim:'#2C3654', parch:'#DCE6F5',
        dim:'#7C89A8', accent:'#3FD0C0', brass:'#F2C044', blood:'#E8517A',
        jade:'#3FD0C0', felt:'#101728', cell:'#0D1322', ink:'#050810',
        edge1:'#1B2440', edge2:'#2A3760' } },

{ id:'collegio',
  name:'Collegio d\u2019Inchiostro',
  tagline:'Studia, incanta, non farti scoprire',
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
  name:'Domatori di Bestiole',
  tagline:'Cattura, allena, non farti mordere',
  tiles:{ taverna:'Centro Cura', mostro:'Bestiola Selvatica', tesoro:'Bacca d\u2019Oro',
          trappola:'Erba Alta', evento:'Scambio' },
  tint:{ taverna:'#4FC08D', mostro:'#F0603C', tesoro:'#F5C93F',
         trappola:'#7B5AC4', evento:'#3FA9E8' },
  css:{ night:'#0E1418', wood:'#17242B', rim:'#2E4A54', parch:'#EAF4F2',
        dim:'#7FA0A8', accent:'#F5C93F', brass:'#F5C93F', blood:'#F0603C',
        jade:'#4FC08D', felt:'#132028', cell:'#0F1A20', ink:'#070E12',
        edge1:'#1B2E36', edge2:'#28454F' } },

{ id:'ribellione',
  name:'Ribellione Stellare',
  tagline:'Un impero cade un pezzo per volta',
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
  tiles:{ taverna:'Villaggio', mostro:'Guardiano', tesoro:'Frammento',
          trappola:'Rovo Nero', evento:'Spiritello' },
  tint:{ taverna:'#5FBF6B', mostro:'#C24A2E', tesoro:'#EFC748',
         trappola:'#6B5FC4', evento:'#48BFD9' },
  css:{ night:'#0C140E', wood:'#17281A', rim:'#33532F', parch:'#F1F0D8',
        dim:'#93A88C', accent:'#EFC748', brass:'#EFC748', blood:'#C24A2E',
        jade:'#5FBF6B', felt:'#122016', cell:'#0E1A12', ink:'#060D08',
        edge1:'#1D3320', edge2:'#2C4A2C' } },

{ id:'cacciatore',
  name:'Sentiero del Cacciatore',
  tagline:'Il minore dei mali si sceglie ogni notte',
  tiles:{ taverna:'Locanda', mostro:'Contratto', tesoro:'Bottino',
          trappola:'Agguato', evento:'Presagio' },
  tint:{ taverna:'#8A9A6B', mostro:'#B02F2F', tesoro:'#C9A356',
         trappola:'#6E5A8A', evento:'#4E7F93' },
  css:{ night:'#100F0E', wood:'#1E1C19', rim:'#3D3833', parch:'#DCD6C6',
        dim:'#8A8175', accent:'#C9A356', brass:'#C9A356', blood:'#B02F2F',
        jade:'#8A9A6B', felt:'#191715', cell:'#141210', ink:'#080706',
        edge1:'#242118', edge2:'#332E24' } },

{ id:'ali',
  name:'Ali di Cristallo',
  tagline:'La magia è amicizia, e qualche scazzottata',
  tiles:{ taverna:'Fonte', mostro:'Ombra', tesoro:'Gemma',
          trappola:'Incanto Nero', evento:'Trasformazione' },
  tint:{ taverna:'#5FD9C0', mostro:'#E8478F', tesoro:'#F5D45F',
         trappola:'#8F5FE0', evento:'#5FB0F5' },
  css:{ night:'#140A1C', wood:'#241333', rim:'#482B63', parch:'#F7E9FA',
        dim:'#A98CBD', accent:'#E8478F', brass:'#F5D45F', blood:'#E8478F',
        jade:'#5FD9C0', felt:'#1D1029', cell:'#180D22', ink:'#0C0612',
        edge1:'#2C1840', edge2:'#432461' } },

{ id:'neon',
  name:'Circuito Neon',
  tagline:'Corri, hackera, non firmare niente',
  tiles:{ taverna:'Chiosco', mostro:'Sicurezza', tesoro:'Chiave',
          trappola:'Sovraccarico', evento:'Glitch' },
  tint:{ taverna:'#3FE0B0', mostro:'#FF3D6E', tesoro:'#F5E04F',
         trappola:'#A24FFF', evento:'#3FC5FF' },
  css:{ night:'#06060E', wood:'#111124', rim:'#2A2A52', parch:'#E8ECFF',
        dim:'#7A7AA8', accent:'#3FE0B0', brass:'#F5E04F', blood:'#FF3D6E',
        jade:'#3FE0B0', felt:'#0C0C1C', cell:'#090914', ink:'#030308',
        edge1:'#161632', edge2:'#22224A' } },

];

// ════════════════════════════════════════════════════════════════════
//  I TUOI TEMI
//  Qui dentro scrivi quello che vuoi: è il tuo tavolo di casa. Copia un
//  blocco qui sopra, cambia i cinque nomi delle caselle e i colori, e
//  compare nel selettore del telefono. Ricordati di svuotare questo
//  elenco prima di pubblicare o vendere il gioco.
// ════════════════════════════════════════════════════════════════════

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

export const theme = id => THEMES.find(t => t.id === id) || THEMES[0];

// Applica un tema alla pagina: variabili CSS più nomi delle caselle.
export function applyTheme(id, TINT, TILE){
  const t = theme(id), root = document.documentElement;
  for(const [k,v] of Object.entries(t.css)) root.style.setProperty('--' + k, v);
  if(TINT) for(const k in t.tint) TINT[k] = t.tint[k];
  if(TILE) for(const k in t.tiles) TILE[k] = { n: t.tiles[k] };
  return t;
}
