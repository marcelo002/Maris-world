// Lists every line the game can speak, in English and Portuguese, and the clip file for each.
// Used by voice/record.py (makes the clips) and build.js (tells the game which clips exist).
const fs = require('fs'), path = require('path');
require('../src/data.js');
const { COLORS, GENERIC, SHARED, LOCATIONS, GUIDES } = globalThis.MW_DATA;
/* grown-up men speak with Michael (English) and Alex (Portuguese); clip names use the language codes enm / ptm */
const isMan = id => GUIDES[id] && GUIDES[id].g === 'm' && !GUIDES[id].look.kid;

/* same tiny hash as the game uses (FNV-1a, 32 bit) */
function clipName(lang, text) {
  let h = 0x811c9dc5;
  const s = lang + '|' + text;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return lang + '-' + h.toString(16).padStart(8, '0') + '.mp3';
}

function allLines() {
  let out = [];
  const add = (...xs) => xs.flat(Infinity).forEach(x => x && out.push(x));
  const male = [];
  const thats = nm => GENERIC.thats(nm, nm.id || 'x');
  const N16 = [1, 2, 3, 4, 5, 6], N29 = [2, 3, 4, 5, 6, 7, 8, 9];
  add(SHARED.welcome, SHARED.where, SHARED.stickers, SHARED.bedtime, SHARED.count, SHARED.next, SHARED.missing, SHARED.pickSticker, SHARED.playStickers, SHARED.pickGame);
  add(GENERIC.praise, GENERIC.tryAgain, GENERIC.here, GENERIC.guideTap, GENERIC.sticker, GENERIC.bye);
  const common = out.slice(); /* lines any host may say */
  for (const L of Object.values(LOCATIONS)) {
    const P = L.prompts, start = out.length;
    add(L.name, L.to, L.greet, L.setup, L.end, L.nameIntro, L.nameDone);
    switch (L.id) {
      case 'house':
        add(L.items.map(P.and), L.items.map(P.find), L.items.filter(i => i.use).map(P.use), L.items.map(thats));
        L.items.filter(i => i.colorable).forEach(it => L.colors.forEach(c => add(P.color(it, c), thats({ en: `${COLORS[c].en} ${it.en}`, pt: `${it.pt} ${COLORS[c].pt[it.g]}`, g: it.g }))));
        { const H = L.hide, W = Object.keys(H.places); add(H.intro, H.ready, H.nobody, H.all, H.end, H.everybody.map(H.found), W.map(H.at), W.map(H.look)); }
        { const C = L.tidy; add(C.intro, C.more, Object.values(C.homes), C.clean, C.end); }
        break;
      case 'farm': add(L.items.map(P.and), L.items.map(P.find), L.items.map(P.sound), L.items.map(P.animal), L.items.map(thats)); break;
      case 'market':
        add(L.digits.map(P.find), L.digits.map(d => thats(L.digitName(d))), L.items.map(P.along), L.items.map(P.howMany));
        L.items.forEach(it => { add(N29.map(n => P.alongDone(it, n)), N29.map(n => P.count(it, n)), L.digits.map(n => P.countHint(it, n))); });
        break;
      case 'library': add(L.letters.map(P.and), 'MARI'.split('').map(P.name), L.letters.map(P.find), L.letters.map(x => thats(L.letterName(x))));
        { const W = L.dress; add(W.intro, Object.values(W.looks), Object.entries(W.pieces).map(([k, p]) => W.piece(k, p)), W.silly, W.free, W.photo, W.end, W.pick, Object.keys(GUIDES).map(g => W.who(g, GUIDES[g].name)), Object.entries(W.places).map(([k, p]) => W.place(k, p))); }
        break;
      case 'park': add(L.colors.map(P.and), L.colors.map(P.color), ['big', 'little'].map(P.size), L.colors.map(c => thats({ en: `${COLORS[c].en} balloon`, pt: `balão ${COLORS[c].pt.m}`, g: 'm' }))); break;
      case 'garden': add([...L.shapes, ...L.bugs].map(P.and), L.shapes.map(P.shape), L.bugs.map(P.bug), [...L.shapes, ...L.bugs].map(thats)); break;
      case 'lake':
        add(L.colors.map(P.and), L.colors.map(P.color), ['big', 'little'].map(P.size), P.along(L.fish), N29.map(n => P.alongDone(L.fish, n)), N16.map(n => P.count(L.fish, n)), N16.map(n => P.countHint(L.fish, n)));
        add(L.colors.map(c => thats({ en: `${COLORS[c].en} fish`, pt: `peixe ${COLORS[c].pt.m}`, g: 'm' })));
        break;
      case 'beach': add(L.items.map(P.match), Object.keys(L.opposites).map(P.opp), L.items.map(thats)); break;
      case 'tent': break; /* picture puzzles: only the hello and the ending are spoken */
      default: throw new Error('voice/lines.js does not know the place ' + L.id + ': add its lines here');
    }
    if (L.guides.some(isMan)) male.push(...out.slice(start), GENERIC.praise, GENERIC.tryAgain, GENERIC.here, GENERIC.guideTap, GENERIC.sticker, GENERIC.bye, SHARED.count, SHARED.next, SHARED.pickSticker);
  }
  const seen = new Set(), clips = [];
  const put = (lines, suffix) => { for (const l of lines.flat(Infinity)) for (const lang of ['en', 'pt']) {
    const text = l && l[lang]; if (!text) continue;
    const code = lang + suffix, file = clipName(code, text);
    if (seen.has(file)) continue; seen.add(file);
    clips.push({ file, lang: code, text });
  } };
  put(out, ''); put(male, 'm');
  return clips;
}

module.exports = { allLines, clipName };
if (require.main === module) {
  const clips = allLines();
  const f = path.join(__dirname, 'lines.json');
  fs.writeFileSync(f, JSON.stringify(clips, null, 1));
  console.log(clips.length, 'clips listed in', f);
}
