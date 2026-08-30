// ════════════════════════════════════════════════════════════════════
//  I sei eroi. Ritratti disegnati in un riquadro 64×64, pensati per
//  essere riconoscibili dalla silhouette a tre metri di distanza.
//  Ogni eroe ha un'abilità che si arma PRIMA di tirare il dado.
// ════════════════════════════════════════════════════════════════════

const SKIN = '#EBCBA4';
const WOOD = '#8A5A2B';
const STEEL = '#A8B0B8';
const SHADOW = '#1A120D';

export const HEROES = [
  { id:'borik',    name:'Borik',    title:'Spaccabotti',    role:'Barbaro',
    color:'#C4392B', dark:'#7A2118',
    ability:'Furia',       cost:'costa un sorso', limit:'ogni turno',
    desc:'Prendi +2 nel prossimo scontro, pagando un sorso.' },

  { id:'merlo',    name:'Merlò',    title:'il Confuso',     role:'Mago',
    color:'#4A8FC4', dark:'#245374',
    ability:'Rilancio',    cost:'gratis',        limit:'ogni turno',
    desc:'Se esce 1 o 2, il dado si ritira una volta sola.' },

  { id:'elira',    name:'Elira',    title:'Occhio di Vino', role:'Ranger',
    color:'#4E9B78', dark:'#2A5C46',
    ability:'Passo lungo', cost:'gratis',        limit:'ogni turno',
    desc:'Avanzi di una casella in più di quanto dice il dado.' },

  { id:'brindisi', name:'Sir Brindisi', title:'il Temprato', role:'Paladino',
    color:'#C98B2E', dark:'#7C5314',
    ability:'Scudo',       cost:'gratis',        limit:'una volta a partita',
    desc:'Annulla del tutto la prossima sbronza che prenderesti.' },

  { id:'nix',      name:'Nix',      title:'Mano Lesta',     role:'Ladra',
    color:'#9B5FA8', dark:'#5B3564',
    ability:'Scippo',      cost:'gratis',        limit:'ogni turno',
    desc:'Se atterri dove c\u2019è un altro, gli sfili 2 gloria.' },

  { id:'morgana',  name:'Morgana',  title:'Malto Nero',     role:'Strega',
    color:'#3FA9A0', dark:'#1F5F5B',
    ability:'Malocchio',   cost:'gratis',        limit:'una volta a partita',
    desc:'La prossima sbronza la beve chi ha più gloria.' },
];

export const hero = id => HEROES.find(h => h.id === id) || HEROES[0];

// ── parti comuni ────────────────────────────────────────────────────
const shoulders = c => `<path d="M6 64 q1-16 12-19 l14-3 14 3 q11 3 12 19z" fill="${c}"/>`;
const neck      = ()  => `<path d="M27 32 h10 v10 h-10z" fill="#D2AE86"/>`;
const head      = ()  => `<ellipse cx="32" cy="25" rx="12" ry="13" fill="${SKIN}"/>`;
const eyes      = (c='#2B1B10', r=1.9, y=25) =>
  `<ellipse cx="27" cy="${y}" rx="${r}" ry="${r*1.2}" fill="${c}"/>
   <ellipse cx="37" cy="${y}" rx="${r}" ry="${r*1.2}" fill="${c}"/>`;

// ── i sei ritratti ──────────────────────────────────────────────────
const ART = {

// Borik: elmo cornuto, barbone rosso, ascia sulla spalla
borik: h => `
  <path d="M47 12 L57 50" stroke="${WOOD}" stroke-width="4" stroke-linecap="round"/>
  <path d="M42 8 q14-5 17 6 q-12 7-17-1z" fill="${STEEL}"/>
  ${shoulders(h.color)} ${neck()} ${head()}
  <path d="M17 19 q-9-2-11-13 q9 2 13 11z" fill="#EFE2C4"/>
  <path d="M47 19 q9-2 11-13 q-9 2-13 11z" fill="#EFE2C4"/>
  <path d="M19 23 q1-15 13-15 q12 0 13 15 q-13-6-26 0z" fill="${h.dark}"/>
  <path d="M21 30 q11 8 22 0 q-1 20-11 24 q-10-4-11-24z" fill="#B4541F"/>
  ${eyes()}`,

// Merlò: cappellone a punta, barba bianca, bastone con gemma
merlo: h => `
  <path d="M12 62 L21 10" stroke="${WOOD}" stroke-width="4" stroke-linecap="round"/>
  <circle cx="21" cy="8" r="5" fill="${h.color}"/>
  <circle cx="21" cy="8" r="2" fill="#FFF3D6" opacity=".85"/>
  ${shoulders(h.color)} ${neck()} ${head()}
  ${eyes()}
  <path d="M20 34 q12 5 24 0 q-2 20-12 24 q-10-4-12-24z" fill="#E8E2D2"/>
  <path d="M34 1 q8 10 12 20 q-14 5-28 0 q6-12 16-20z" fill="${h.dark}"/>
  <ellipse cx="32" cy="21" rx="22" ry="5.5" fill="${h.color}"/>
  <path d="M38 10 l1.6 3.4 3.4 1.6 -3.4 1.6 -1.6 3.4 -1.6-3.4 -3.4-1.6 3.4-1.6z" fill="#FFF3D6"/>`,

// Elira: arco in spalla, orecchie a punta, cerchietto
elira: h => `
  <path d="M53 7 q11 25 0 50" stroke="${WOOD}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M53 7 L53 57" stroke="#E8DCC0" stroke-width="1" opacity=".7"/>
  <path d="M15 26 q0-21 17-21 q17 0 17 21 v26 q-8-7-17-7 q-9 0-17 7z" fill="${h.dark}"/>
  ${shoulders(h.color)} ${neck()} ${head()}
  <path d="M21 21 l-7-9 l1 14z" fill="${SKIN}"/>
  <path d="M43 21 l7-9 l-1 14z" fill="${SKIN}"/>
  <path d="M17 24 q0-19 15-19 q15 0 15 19 q-6-9-15-9 q-9 0-15 9z" fill="${h.dark}"/>
  <path d="M22 17 q10-5 20 0" stroke="${h.color}" stroke-width="2" fill="none" stroke-linecap="round"/>
  ${eyes('#33452F', 1.8, 26)}`,

// Sir Brindisi: elmo con visiera, aureola, boccale alzato
brindisi: h => `
  <path d="M48 30 h12 v18 h-12z" fill="#C98B2E" opacity=".9"/>
  <path d="M46 27 h16 v4 h-16z" fill="#EFE2C4"/>
  ${shoulders(h.dark)} ${neck()}
  <path d="M20 26 q0-19 12-19 q12 0 12 19 q0 10-12 12 q-12-2-12-12z" fill="${STEEL}"/>
  <path d="M22 24 h20 v6 h-20z" fill="${SHADOW}"/>
  ${eyes('#8FD3FF', 1.7, 27)}
  <path d="M31 7 h2 v20 h-2z" fill="#8C8F93"/>
  <ellipse cx="32" cy="3" rx="12" ry="3.4" fill="none" stroke="#F2A93B" stroke-width="2.5"/>
  <path d="M14 46 q18 7 36 0 q-3 10-18 10 q-15 0-18-10z" fill="${h.color}"/>`,

// Nix: cappuccio calato, occhi che brillano, pugnale
nix: h => `
  <path d="M50 20 L56 46" stroke="${WOOD}" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M48 22 L52 6 L56 22z" fill="${STEEL}"/>
  ${shoulders(h.dark)} ${neck()} ${head()}
  <path d="M32 5 q19 5 19 25 q0 7-4 9 h-30 q-4-2-4-9 q0-20 19-25z" fill="${h.color}"/>
  <path d="M21 22 q11 9 22 0 q-1 13-11 16 q-10-3-11-16z" fill="${SHADOW}"/>
  ${eyes('#E6C7FF', 2.1, 27)}
  <path d="M12 40 q20 8 40 0 q-4 8-20 8 q-16 0-20-8z" fill="${h.dark}"/>`,

// Morgana: capelli lunghi scuri, cappuccio, ampolla che brilla
morgana: h => `
  <path d="M14 24 q0-19 18-19 q18 0 18 19 v30 q-9-8-18-8 q-9 0-18 8z" fill="${SHADOW}"/>
  ${shoulders(h.dark)} ${neck()} ${head()}
  ${eyes('#2A6F6B', 1.9, 25)}
  <path d="M32 3 q17 5 17 22 q0 5-3 7 q-2-16-14-16 q-12 0-14 16 q-3-2-3-7 q0-17 17-22z" fill="${h.color}"/>
  <path d="M18 30 q-4 16 0 26 q-6-4-6-14 q0-8 6-12z" fill="${SHADOW}"/>
  <path d="M46 30 q4 16 0 26 q6-4 6-14 q0-8-6-12z" fill="${SHADOW}"/>
  <path d="M45 43 h9 v3 h-9z" fill="#C9B68C"/>
  <path d="M46 46 q-3 13 3.5 14 q6.5-1 3.5-14z" fill="#7BE3B8"/>
  <circle cx="49" cy="55" r="2" fill="#FFF3D6" opacity=".8"/>`,
};

// Ritratto grezzo: markup interno di un riquadro 64×64, senza wrapper.
export const heroArt = id => ART[hero(id).id](hero(id));

// Ritratto tondo pronto da inserire.
export function heroBust(id, size = 48){
  const h = hero(id), cid = 'b' + h.id + size + Math.random().toString(36).slice(2,7);
  return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-label="${h.name}">
    <defs><clipPath id="${cid}"><circle cx="32" cy="32" r="31"/></clipPath></defs>
    <circle cx="32" cy="32" r="31" fill="#20140E"/>
    <g clip-path="url(#${cid})">${heroArt(h.id)}</g>
    <circle cx="32" cy="32" r="30" fill="none" stroke="${h.color}" stroke-width="2.5"/>
  </svg>`;
}

// ════════════════════════════════════════════════════════════════════
//  I MOSTRI — sagome in un riquadro 140×110, pensate per comparire
//  grandi al centro dello schermo quando ci finisci sopra.
// ════════════════════════════════════════════════════════════════════

const MONSTER = {

'Luppolax, Drago della Birra': `
  <path d="M70 78 q-34 4 -52 -22 q-6 -30 14 -44 q4 24 20 32 q6-18 18-18 q12 0 18 18
           q16-8 20-32 q20 14 14 44 q-18 26 -52 22z" fill="#1F5F35"/>
  <path d="M46 30 q-14-14 -8-26 q10 6 14 20z" fill="#3E8A56"/>
  <path d="M94 30 q14-14 8-26 q-10 6 -14 20z" fill="#3E8A56"/>
  <path d="M70 40 q-24 2 -28 20 q-2 16 12 22 q10 5 16 5 q6 0 16-5 q14-6 12-22
           q-4-18 -28-20z" fill="#2E7A46"/>
  <path d="M42 62 q28-10 56 0 q-4 16 -28 16 q-24 0 -28-16z" fill="#12351F"/>
  <path d="M50 64 l4 8 M60 66 l2 9 M80 66 l-2 9 M90 64 l-4 8"
        stroke="#F3E4C0" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="57" cy="52" rx="7" ry="6" fill="#F2A93B"/>
  <ellipse cx="83" cy="52" rx="7" ry="6" fill="#F2A93B"/>
  <ellipse cx="57" cy="52" rx="2.5" ry="5" fill="#12351F"/>
  <ellipse cx="83" cy="52" rx="2.5" ry="5" fill="#12351F"/>
  <path d="M52 24 q-6-14 2-20 q4 8 6 18z M88 24 q6-14 -2-20 q-4 8 -6 18z" fill="#C9B68C"/>`,

'Orco del Bancone': `
  <path d="M70 96 q-30 0 -34 -22 q-4-26 8-38 q10-10 26-10 q16 0 26 10 q12 12 8 38
           q-4 22 -34 22z" fill="#5C7A34"/>
  <path d="M40 44 q-14-6 -14-18 q12 2 18 12z M100 44 q14-6 14-18 q-12 2 -18 12z" fill="#48632A"/>
  <path d="M46 62 q24 10 48 0 q-2 22 -24 22 q-22 0 -24-22z" fill="#2E3F1B"/>
  <path d="M54 70 l3 12 q-6-2 -3-12z M86 70 l-3 12 q6-2 3-12z" fill="#F3E4C0"/>
  <ellipse cx="56" cy="48" rx="8" ry="6" fill="#F3E4C0"/>
  <ellipse cx="84" cy="48" rx="8" ry="6" fill="#F3E4C0"/>
  <circle cx="57" cy="49" r="3.4" fill="#20140E"/>
  <circle cx="83" cy="49" r="3.4" fill="#20140E"/>
  <path d="M44 34 q12-6 22-2 M96 34 q-12-6 -22-2" stroke="#2E3F1B" stroke-width="3"
        fill="none" stroke-linecap="round"/>`,

'Cavaliere Senza Fegato': `
  <path d="M70 98 q-28 0 -32 -20 v-30 q0-26 32-26 q32 0 32 26 v30 q-4 20 -32 20z"
        fill="#8A8F93"/>
  <path d="M70 22 q-6-14 0-20 q6 6 0 20z" fill="#C4392B"/>
  <path d="M42 52 h56 v14 h-56z" fill="#2A2E31"/>
  <path d="M50 56 h12 v6 h-12z M78 56 h12 v6 h-12z" fill="#8FD3FF" opacity=".55"/>
  <path d="M68 40 h4 v46 h-4z" fill="#6E7377"/>
  <path d="M40 74 q30 10 60 0 v10 q-30 10 -60 0z" fill="#6E7377"/>
  <path d="M28 60 l-14 30 h10 l14-30z" fill="#5C6165"/>`,

'Mimic del Boccale': `
  <path d="M28 46 q42-22 84 0 v40 q-42 14 -84 0z" fill="#6B4A2A"/>
  <path d="M28 46 q42-22 84 0 q-42 16 -84 0z" fill="#8A5F35"/>
  <path d="M30 58 q40 16 80 0 q-6 12 -40 12 q-34 0 -40-12z" fill="#2A1408"/>
  <path d="M40 60 l5 12 M56 64 l3 13 M84 64 l-3 13 M100 60 l-5 12"
        stroke="#F3E4C0" stroke-width="4" stroke-linecap="round"/>
  <path d="M56 74 q14 10 28 0 q-6 12 -14 12 q-8 0 -14-12z" fill="#C4392B"/>
  <ellipse cx="52" cy="40" rx="8" ry="9" fill="#F3E4C0"/>
  <ellipse cx="88" cy="40" rx="8" ry="9" fill="#F3E4C0"/>
  <circle cx="53" cy="41" r="4" fill="#20140E"/>
  <circle cx="87" cy="41" r="4" fill="#20140E"/>
  <path d="M22 56 h10 v22 h-10z" fill="#4A3320"/>`,

'Ubriacone Splatucco': `
  <path d="M70 98 q-32 0 -34 -20 q-2-22 12-30 q8-5 22-5 q14 0 22 5 q14 8 12 30
           q-2 20 -34 20z" fill="#B4541F"/>
  <ellipse cx="70" cy="34" rx="22" ry="21" fill="#EBCBA4"/>
  <path d="M50 30 q20 12 40 0 q-2 24 -20 26 q-18-2 -20-26z" fill="#C96A2E"/>
  <ellipse cx="61" cy="28" rx="3" ry="2" fill="#20140E"/>
  <ellipse cx="79" cy="28" rx="3" ry="2" fill="#20140E"/>
  <ellipse cx="70" cy="36" rx="5" ry="4" fill="#D4735C"/>
  <path d="M100 52 h20 v30 h-20z" fill="#C9B68C"/>
  <path d="M100 52 h20 v8 h-20z" fill="#FFF3D6"/>
  <path d="M120 58 h5 a6 6 0 0 1 0 12 h-5" fill="none" stroke="#C9B68C" stroke-width="4"/>`,

'Ratto della Cantina': `
  <ellipse cx="66" cy="66" rx="38" ry="24" fill="#6E6157"/>
  <ellipse cx="102" cy="54" rx="20" ry="16" fill="#7D6F63"/>
  <ellipse cx="96" cy="38" rx="9" ry="10" fill="#C08E86"/>
  <ellipse cx="112" cy="42" rx="8" ry="9" fill="#C08E86"/>
  <circle cx="108" cy="52" r="3.6" fill="#C4392B"/>
  <path d="M120 58 l8 2 M120 62 l8 5" stroke="#F3E4C0" stroke-width="2" stroke-linecap="round"/>
  <path d="M28 66 q-18 6 -14 24 q2 8 10 6 q-6-14 8-22z" fill="#6E6157"/>
  <path d="M50 86 l2 12 M74 88 l2 10" stroke="#4A4038" stroke-width="6" stroke-linecap="round"/>`,

"Cane dell'Oste": `
  <ellipse cx="70" cy="62" rx="30" ry="28" fill="#7C5314"/>
  <path d="M42 40 q-10-22 4-26 q10 8 10 24z" fill="#5E3D0E"/>
  <path d="M98 40 q10-22 -4-26 q-10 8 -10 24z" fill="#5E3D0E"/>
  <ellipse cx="70" cy="76" rx="18" ry="14" fill="#9A6A1E"/>
  <circle cx="70" cy="74" r="6" fill="#20140E"/>
  <path d="M52 84 q18 12 36 0 q-6 10 -18 10 q-12 0 -18-10z" fill="#2A1A10"/>
  <path d="M58 86 l3 8 M82 86 l-3 8" stroke="#F3E4C0" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="58" cy="56" rx="5" ry="6" fill="#F3E4C0"/>
  <ellipse cx="82" cy="56" rx="5" ry="6" fill="#F3E4C0"/>
  <circle cx="59" cy="57" r="2.8" fill="#20140E"/>
  <circle cx="81" cy="57" r="2.8" fill="#20140E"/>`,
};

// Sagoma del mostro pronta da mostrare, con ripiego se il nome è nuovo.
export function monsterArt(nome, size = 300){
  const art = MONSTER[nome] || MONSTER['Orco del Bancone'];
  return `<svg viewBox="0 0 140 110" width="${size}" height="${size*110/140}"
            aria-label="${nome}">${art}</svg>`;
}
