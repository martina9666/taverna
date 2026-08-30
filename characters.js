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
