// ════════════════════════════════════════════════════════════════════
//  Gli eroi. Disegnati in un riquadro 64×64, pensati per essere
//  riconoscibili dalla silhouette a tre metri di distanza.
//  Importato sia dal tavolo (tv.html) sia dal telefono (phone.html).
// ════════════════════════════════════════════════════════════════════

const SKIN = '#EBCBA4';
const WOOD = '#8A5A2B';
const STEEL = '#A8B0B8';
const SHADOW = '#1A120D';

export const HEROES = [
  { id:'barbaro',  name:'Barbaro',  color:'#C4392B', dark:'#7A2118',
    trait:'+2 in ogni scontro' },
  { id:'nano',     name:'Nano',     color:'#C98B2E', dark:'#7C5314',
    trait:'Regge l\u2019alcol: mezzo sorso' },
  { id:'elfa',     name:'Elfa',     color:'#4E9B78', dark:'#2A5C46',
    trait:'Passo lesto: +1 casella' },
  { id:'maga',     name:'Maga',     color:'#9B5FA8', dark:'#5B3564',
    trait:'Gli eventi le vanno bene' },
  { id:'ladro',    name:'Ladro',    color:'#4A8FC4', dark:'#245374',
    trait:'+2 punti su ogni tesoro' },
  { id:'chierico', name:'Chierico', color:'#E8DCC0', dark:'#8C7F63',
    trait:'In taverna: boccale pieno' },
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

barbaro: h => `
  <path d="M47 12 L57 50" stroke="${WOOD}" stroke-width="4" stroke-linecap="round"/>
  <path d="M42 8 q14-5 17 6 q-12 7-17-1z" fill="${STEEL}"/>
  ${shoulders(h.color)} ${neck()} ${head()}
  <path d="M17 19 q-9-2-11-13 q9 2 13 11z" fill="#EFE2C4"/>
  <path d="M47 19 q9-2 11-13 q-9 2-13 11z" fill="#EFE2C4"/>
  <path d="M19 23 q1-15 13-15 q12 0 13 15 q-13-6-26 0z" fill="${h.dark}"/>
  <path d="M22 30 q10 7 20 0 q-1 17-10 20 q-9-3-10-20z" fill="${h.dark}"/>
  ${eyes()}`,

nano: h => `
  <path d="M50 14 L56 52" stroke="${WOOD}" stroke-width="4" stroke-linecap="round"/>
  <rect x="43" y="8" width="16" height="11" rx="2" fill="${STEEL}"/>
  ${shoulders(h.color)} ${neck()} ${head()}
  <path d="M19 24 q0-16 13-16 q13 0 13 16z" fill="${h.dark}"/>
  <path d="M30 20 h4 v14 h-4z" fill="${h.dark}"/>
  <path d="M32 2 q3 4 0 7 q-3-3 0-7z" fill="${STEEL}"/>
  <path d="M19 29 q13 7 26 0 q2 25-13 30 q-15-5-13-30z" fill="#EFE2C4"/>
  ${eyes('#2B1B10', 1.9, 26)}`,

elfa: h => `
  <path d="M53 7 q11 25 0 50" stroke="${WOOD}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M53 7 L53 57" stroke="#E8DCC0" stroke-width="1" opacity=".7"/>
  <path d="M15 26 q0-21 17-21 q17 0 17 21 v26 q-8-7-17-7 q-9 0-17 7z" fill="${h.dark}"/>
  ${shoulders(h.color)} ${neck()} ${head()}
  <path d="M21 21 l-7-9 l1 14z" fill="${SKIN}"/>
  <path d="M43 21 l7-9 l-1 14z" fill="${SKIN}"/>
  <path d="M17 24 q0-19 15-19 q15 0 15 19 q-6-9-15-9 q-9 0-15 9z" fill="${h.dark}"/>
  <path d="M22 17 q10-5 20 0" stroke="${h.color}" stroke-width="2" fill="none" stroke-linecap="round"/>
  ${eyes('#33452F', 1.8, 26)}`,

maga: h => `
  <path d="M12 62 L21 10" stroke="${WOOD}" stroke-width="4" stroke-linecap="round"/>
  <circle cx="21" cy="8" r="5" fill="${h.color}"/>
  <circle cx="21" cy="8" r="2" fill="#FFF3D6" opacity=".8"/>
  ${shoulders(h.color)} ${neck()} ${head()}
  ${eyes()}
  <path d="M34 1 q8 10 12 20 q-14 5-28 0 q6-12 16-20z" fill="${h.dark}"/>
  <ellipse cx="32" cy="21" rx="22" ry="5.5" fill="${h.color}"/>
  <path d="M38 10 l1.6 3.4 3.4 1.6 -3.4 1.6 -1.6 3.4 -1.6-3.4 -3.4-1.6 3.4-1.6z" fill="#FFF3D6"/>`,

ladro: h => `
  <path d="M50 20 L56 46" stroke="${WOOD}" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M48 22 L52 6 L56 22z" fill="${STEEL}"/>
  ${shoulders(h.dark)} ${neck()} ${head()}
  <path d="M32 5 q19 5 19 25 q0 7-4 9 h-30 q-4-2-4-9 q0-20 19-25z" fill="${h.color}"/>
  <path d="M21 22 q11 9 22 0 q-1 13-11 16 q-10-3-11-16z" fill="${SHADOW}"/>
  ${eyes('#8FD3FF', 2.1, 27)}
  <path d="M12 40 q20 8 40 0 q-4 8-20 8 q-16 0-20-8z" fill="${h.dark}"/>`,

chierico: h => `
  <path d="M14 60 L20 18" stroke="${WOOD}" stroke-width="4" stroke-linecap="round"/>
  <circle cx="20" cy="15" r="6" fill="${STEEL}"/>
  ${shoulders(h.dark)} ${neck()} ${head()}
  <path d="M32 6 q18 4 18 23 q0 8-4 10 h-8 q4-8 4-16 q0-10-10-10 q-10 0-10 10 q0 8 4 16 h-8 q-4-2-4-10 q0-19 18-23z" fill="${h.color}"/>
  ${eyes('#3A2E1E', 1.8, 27)}
  <ellipse cx="32" cy="4" rx="13" ry="3.6" fill="none" stroke="#F2A93B" stroke-width="2.5"/>
  <path d="M32 48 v14 M25 54 h14" stroke="#F2A93B" stroke-width="3" stroke-linecap="round"/>`,
};

// Ritratto grezzo: markup interno di un riquadro 64×64, senza wrapper.
export const heroArt = id => ART[hero(id).id](hero(id));

// Ritratto tondo pronto da inserire: usato nelle schede giocatore.
export function heroBust(id, size = 48){
  const h = hero(id), cid = 'b' + id + size + Math.random().toString(36).slice(2,7);
  return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-label="${h.name}">
    <defs><clipPath id="${cid}"><circle cx="32" cy="32" r="31"/></clipPath></defs>
    <circle cx="32" cy="32" r="31" fill="#20140E"/>
    <g clip-path="url(#${cid})">${heroArt(id)}</g>
    <circle cx="32" cy="32" r="30" fill="none" stroke="${h.color}" stroke-width="2.5"/>
  </svg>`;
}
