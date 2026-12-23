// Lists every line the game can speak, in English and Portuguese, and the clip file for each.
// Used by voice/record.py (makes the clips) and build.js (tells the game which clips exist).
const fs = require('fs'), path = require('path');
require('../src/data.js');
const { COLORS, GENERIC, SHARED, LOCATIONS } = globalThis.MW_DATA;

/* same tiny hash as the game uses (FNV-1a, 32 bit) */
function clipName(lang, text) {
  let h = 0x811c9dc5;
  const s = lang + '|' + text;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return lang + '-' + h.toString(16).padStart(8, '0') + '.mp3';
}

function allLines() {
  const out = [];
  const add = (...xs) => xs.flat(Infinity).forEach(x => x && out.push(x));
  const thats = nm => GENERIC.thats(nm, nm.id || 'x');
  const N15 = [1, 2, 3, 4, 5], N25 = [2, 3, 4, 5];
  add(SHARED.welcome, SHARED.where, SHARED.stickers, SHARED.bedtime, SHARED.count);
  add(GENERIC.praise, GENERIC.tryAgain, GENERIC.here, GENERIC.guideTap, GENERIC.sticker, GENERIC.bye);
  for (const L of Object.values(LOCATIONS)) {
    const P = L.prompts;
    add(L.name, L.to, L.greet, L.setup, L.end, L.nameIntro, L.nameDone);
    switch (L.id) {
      case 'house':
        add(L.items.map(P.find), L.items.filter(i => i.use).map(P.use), L.items.map(thats));
        L.items.filter(i => i.colorable).forEach(it => L.colors.forEach(c => add(P.color(it, c), thats({ en: `${COLORS[c].en} ${it.en}`, pt: `${it.pt} ${COLORS[c].pt[it.g]}`, g: it.g }))));
        break;
      case 'farm': add(L.items.map(P.find), L.items.map(P.sound), L.items.map(P.animal), L.items.map(thats)); break;
      case 'market':
        add(L.items.map(P.find), L.items.map(P.along), L.items.map(thats));
        L.items.forEach(it => { add(N25.map(n => P.alongDone(it, n)), N15.map(n => P.count(it, n)), N15.map(n => P.countHint(it, n))); });
        break;
      case 'library': add('MARI'.split('').map(P.name), L.letters.map(P.find), L.letters.map(x => thats(L.letterName(x)))); break;
      case 'park': add(L.colors.map(P.color), ['big', 'little'].map(P.size), L.colors.map(c => thats({ en: `${COLORS[c].en} balloon`, pt: `balão ${COLORS[c].pt.m}`, g: 'm' }))); break;
      case 'garden': add(L.shapes.map(P.shape), L.bugs.map(P.bug), [...L.shapes, ...L.bugs].map(thats)); break;
      case 'lake':
        add(L.colors.map(P.color), ['big', 'little'].map(P.size), P.along(L.fish), N25.map(n => P.alongDone(L.fish, n)), N15.map(n => P.count(L.fish, n)), N15.map(n => P.countHint(L.fish, n)));
        add(L.colors.map(c => thats({ en: `${COLORS[c].en} fish`, pt: `peixe ${COLORS[c].pt.m}`, g: 'm' })));
        break;
      case 'beach': add(L.items.map(P.match), Object.keys(L.opposites).map(P.opp), L.items.map(thats)); break;
      default: throw new Error('voice/lines.js does not know the place ' + L.id + ': add its lines here');
    }
  }
  const seen = new Set(), clips = [];
  for (const l of out) for (const lang of ['en', 'pt']) {
    const text = l[lang]; if (!text) continue;
    const file = clipName(lang, text);
    if (seen.has(file)) continue; seen.add(file);
    clips.push({ file, lang, text });
  }
  return clips;
}

module.exports = { allLines, clipName };
if (require.main === module) {
  const clips = allLines();
  const f = path.join(__dirname, 'lines.json');
  fs.writeFileSync(f, JSON.stringify(clips, null, 1));
  console.log(clips.length, 'clips listed in', f);
}
