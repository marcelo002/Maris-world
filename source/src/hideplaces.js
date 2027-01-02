/* Mari's World: hide and seek away from home. The farm (Nana), the beach (Aunt Aimee) and the park (Maxi).
   Each place has three scenes and its own hiding places; hideseek.js plays the game.
   How a hiding place is drawn is explained at the top of SPOTS in hideseek.js.
   Only safe hiding places: nothing that shuts, no water, no tractors or other machines, nothing behind a horse or a cow. */
(function (G) {
  G.MW_HIDEPLACES = ({ A, lg, at, F, P, hop, drape }) => {
    const S = A.S, lean = { transform: 'rotate(-9deg)' }, none = () => '';
    const line = (d, c, w = 5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    const dots = (pts, r, c) => pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}"/>`).join('');

    const SPOTS = {
      /* ---------- farm ---------- */
      barndoor: {
        w: 230, tall: 370, body: 0.7, at: [22, -4], peek: [-74, 0], open: { transform: 'scaleX(.35)' }, origin: '100% 50%',
        back: () => P(`<rect x="-116" y="-366" width="232" height="366" rx="8" ${F('#ffffff')}/>`) + '<rect x="-94" y="-344" width="188" height="344" fill="#5d3b34"/><rect x="-94" y="-52" width="188" height="52" fill="#e0b64f"/>',
        cover: () => P(`<rect x="-46" y="-350" width="146" height="352" rx="6" ${F('#D9483B')}/>`) + line('M-34 -338 L88 -338 L88 -10 L-34 -10Z M-34 -174 L88 -174 M-34 -338 L88 -174 M88 -338 L-34 -174 M-34 -174 L88 -10 M88 -174 L-34 -10', '#fff', 11),
      },
      hay: {
        w: 330, tall: 210, head: 0.82, at: [0, -110], peek: [0, -112], open: hop, back: none,
        cover: () => at(-82, -47, 1, hayBale()) + at(82, -47, 1, hayBale()) + at(0, -142, 1.1, hayBale()),
      },
      corn: {
        w: 260, tall: 340, head: 0.8, at: [0, -170], peek: [148, 0], open: lean, origin: '50% 100%', back: none,
        cover: () => P(`<path d="M-108 0 L-112 -200 Q-100 -262 -62 -256 Q-30 -296 0 -262 Q34 -298 64 -256 Q104 -262 112 -200 L108 0Z" ${F('#4f9e38')}/>`)
          + [-84, -42, 0, 42, 84].map((x, i) => `<path d="M${x} 0 L${x} ${-262 - (i % 2) * 34}" stroke="#7cc24f" stroke-width="12" stroke-linecap="round"/>` + [-50, -120, -190].map((y, j) => `<path d="M${x} ${y} q${(i + j) % 2 ? 30 : -30} -50 ${(i + j) % 2 ? 44 : -44} -28 q${(i + j) % 2 ? -18 : 18} 6 ${(i + j) % 2 ? -44 : 44} 42Z" fill="#8fd062" stroke="#3f8f2c" stroke-width="2.5"/>`).join('')
            + P(`<ellipse cx="${x}" cy="${-252 - (i % 2) * 34}" rx="17" ry="38" ${F('#F7C928')}/>`) + `<path d="M${x - 18} ${-222 - (i % 2) * 34} q18 26 36 0 q-4 32 -18 34 q-14 -2 -18 -34Z" fill="#6bbf49"/>`).join(''),
      },
      pumpkin: {
        w: 290, tall: 210, head: 0.82, at: [0, -94], peek: [0, -124], open: lean, origin: '20% 100%', back: none,
        cover: () => P(`<path d="M-12 -176 Q-20 -214 14 -222 L28 -206 Q12 -200 16 -176Z" ${F('#4f9e38')}/>${[[-84, 58, 82], [84, 58, 82], [-44, 60, 90], [44, 60, 90], [0, 48, 94]].map(([x, rx, ry]) => `<ellipse cx="${x}" cy="-94" rx="${rx}" ry="${ry}" ${F('#F58A2A')}/>`).join('')}`) + line('M14 -178 q30 -30 62 -14 q20 12 8 26', '#4f9e38', 7),
      },
      sunflowers: {
        w: 270, tall: 340, head: 0.8, at: [0, -140], peek: [148, 0], open: lean, origin: '50% 100%', back: none,
        cover: () => P(`<path d="M-104 0 Q-132 -90 -106 -170 Q-96 -232 -40 -226 Q0 -250 40 -226 Q98 -232 106 -170 Q132 -90 104 0Z" ${F('#57b04a')}/>`) + [[-60, -60], [50, -50], [0, -110], [-4, -30]].map(([x, y]) => `<path d="M${x} ${y} q-30 -34 0 -62 q30 28 0 62Z" fill="#7cc95c"/>`).join('')
          + [[-82, -250, 1], [2, -290, 1.08], [84, -252, 1], [-44, -176, 0.84], [50, -168, 0.84]].map(([x, y, k]) => at(x, y, k, Array.from({ length: 12 }, (_, i) => `<ellipse cx="0" cy="-36" rx="11" ry="20" fill="#F7C928" stroke="#d9a520" stroke-width="2.5" transform="rotate(${i * 30})"/>`).join('') + '<circle r="26" fill="#8a5530" stroke="#6b3f22" stroke-width="3"/>' + dots([[-9, -8], [9, -8], [0, 4], [-10, 10], [10, 10]], 3, '#5a3319'))).join(''),
      },
      crates: {
        w: 270, tall: 250, head: 0.8, at: [0, -126], peek: [0, -142], open: hop, back: none,
        cover: () => at(0, -188, 1.06, A.crate('apple')) + P(`<rect x="-122" y="-116" width="244" height="116" rx="8" ${F('#D9A15A')}/>`) + line('M-112 -78 L112 -78 M-112 -38 L112 -38', '#b97f3c') + at(0, -58, 0.5, A.apple()),
      },
      coop: {
        w: 280, tall: 250, head: 0.84, at: [0, -106], peek: [0, -136], open: hop, back: none,
        cover: () => P(`<rect x="-102" y="-142" width="204" height="142" rx="8" ${F('#F7C928')}/><path d="M-134 -122 L0 -240 L134 -122 Q136 -108 122 -108 L-122 -108 Q-136 -108 -134 -122Z" ${F('#3A9AD9')}/>`) + '<path d="M-78 0 L-78 -44 Q-78 -84 -40 -84 Q-2 -84 -2 -44 L-2 0Z" fill="#6b4a2e"/><circle cx="52" cy="-58" r="30" fill="#fff3c4" stroke="#b98a1c" stroke-width="5"/>' + line('M52 -88 L52 -28 M22 -58 L82 -58', '#b98a1c', 4) + at(-40, -28, 0.38, A.chick()),
      },
      sheep: {
        w: 330, tall: 240, head: 0.78, at: [-24, -126], peek: [0, -124], open: hop, back: none,
        cover: () => P(`${[-96, -50, 26, 70].map(x => `<rect x="${x}" y="-58" width="24" height="58" rx="9" ${F('#4a4450')}/>`).join('')}`) + `<g stroke="#b9afc9" stroke-width="5">${[[-112, -128, 46], [-82, -178, 46], [-22, -196, 50], [42, -178, 46], [72, -126, 46], [40, -76, 44], [-22, -68, 46], [-84, -78, 44]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('')}</g><ellipse cx="-20" cy="-126" rx="104" ry="72" fill="#fff"/>` + line('M-76 -120 q14 -22 28 0 M-30 -156 q14 -22 28 0 M-10 -96 q14 -22 28 0', '#d9d2e6', 5) + at(104, -150, 0.66, A.sheep()),
      },
      barrel: {
        w: 210, tall: 230, head: 0.74, at: [0, -114], peek: [0, -130], open: lean, origin: '20% 100%', back: none,
        cover: () => P(`<path d="M-78 -212 L78 -212 Q112 -106 78 0 L-78 0 Q-112 -106 -78 -212Z" ${F('#b9783f')}/>`) + line('M-36 -206 Q-50 -106 -36 -6 M0 -206 L0 -6 M36 -206 Q50 -106 36 -6', '#96602f', 4) + line('M-86 -172 L86 -172 M-88 -40 L88 -40', '#8b8f9a', 14),
      },

      /* ---------- beach ---------- */
      hut: {
        w: 290, tall: 390, body: 0.46, at: [0, -50], peek: [0, 48], open: { transform: 'scaleX(.22)' }, origin: '0% 50%',
        back: () => P(`<rect x="-114" y="-276" width="228" height="276" ${F('#ffffff')}/>`) + [-92, -36, 20, 76].map(x => `<rect x="${x - 2}" y="-274" width="28" height="272" fill="#7cc0ef"/>`).join('') + P(`<path d="M-144 -262 L0 -384 L144 -262Z" ${F('#F25F8B')}/><rect x="-82" y="-246" width="164" height="246" rx="6" ${F('#ffffff')}/>`) + '<rect x="-70" y="-234" width="140" height="234" fill="#3d5a78"/>' + at(0, -308, 0.3, A.starfish('#F7C928')),
        cover: () => drape(134, 236, '#F7C928', [-36, 0, 36], 42),
      },
      palm: {
        w: 260, tall: 420, head: 0.82, at: [0, -124], peek: [102, 0], open: { transform: 'rotate(-3deg)' }, origin: '50% 100%', back: none,
        cover: () => P(`<path d="M-78 0 Q-58 -90 -62 -290 L62 -290 Q58 -90 78 0Z" ${F('#b9783f')}/>`) + line('M-62 -60 q62 26 124 0 M-60 -116 q60 26 120 0 M-60 -172 q60 26 120 0 M-60 -228 q60 26 120 0', '#8f5a2c', 6)
          + P([[-1, 0], [1, 0], [-1, 1], [1, 1], [-1, 2], [1, 2]].map(([d, i]) => `<path d="M0 -300 Q${d * [90, 110, 50][i]} ${[-330, -410, -440][i]} ${d * [150, 142, 84][i]} ${[-214, -322, -412][i]} Q${d * [84, 84, 34][i]} ${[-278, -350, -390][i]} 0 -286Z" ${F(['#3f9e3a', '#4CB944', '#62cc55'][i])}/>`).join('')) + P(`<circle cx="-26" cy="-282" r="22" ${F('#7a4a2a')}/><circle cx="24" cy="-278" r="22" ${F('#7a4a2a')}/>`),
      },
      boat: {
        w: 350, tall: 200, head: 0.8, at: [-20, -82], peek: [0, -106], open: hop, back: none,
        cover: () => P(`<rect x="100" y="-200" width="12" height="60" rx="5" ${F('#a8693a')}/><path d="M-174 -152 L174 -152 Q152 -14 92 -6 L-92 -6 Q-152 -14 -174 -152Z" ${F('#E8453C')}/><rect x="-182" y="-166" width="364" height="28" rx="12" ${F('#ffffff')}/>`) + line('M-148 -86 L148 -86', '#fff', 10) + at(-84, -48, 0.24, A.star('#F7C928')) + P(`<path d="M112 -200 L160 -184 L112 -168Z" ${F('#3A7BE0')}/>`),
      },
      surf: {
        w: 260, tall: 350, head: 0.8, at: [0, -160], peek: [150, 0], open: lean, origin: '50% 100%', back: none,
        cover: () => P([[-68, -158, '#2EB8A6', -5], [68, -158, '#F58A2A', 5], [0, -168, '#F7C928', 0]].map(([x, y, c, r]) => `<ellipse cx="${x}" cy="${y}" rx="52" ry="${-y}" ${F(c)} transform="rotate(${r} ${x} 0)"/>`).join('')) + line('M0 -318 L0 -18', '#E8453C', 9) + at(0, -190, 0.34, A.starfish('#F25F8B')) + line('M-96 -200 l44 -14 M-92 -120 l44 -14 M58 -214 l44 14 M52 -134 l44 14', '#fff', 10),
      },
      towel: {
        w: 290, tall: 340, body: 0.7, at: [0, -58], peek: [0, 54], open: { transform: 'scaleX(.4)' }, origin: '0% 50%',
        back: () => P(`<rect x="-158" y="-330" width="16" height="330" rx="7" ${F('#d9b27c')}/><rect x="142" y="-330" width="16" height="330" rx="7" ${F('#d9b27c')}/>`) + line('M-150 -312 Q0 -288 150 -312', '#8a7a6a'),
        cover: () => drape(228, 302, '#2EB8A6', [], 44) + [-240, -180, -120].map(y => `<rect x="-112" y="${y}" width="224" height="24" fill="#fff" opacity=".8"/>`).join('') + at(0, -168, 0.72, A.fish('#F58A2A')) + [-90, 0, 90].map(x => P(`<rect x="${x - 7}" y="-318" width="14" height="34" rx="5" ${F('#F25F8B')}/>`)).join(''),
      },
      bigball: {
        w: 260, tall: 250, head: 0.84, at: [0, -124], peek: [0, -144], open: { transform: 'translateX(-46px) rotate(-30deg)' }, origin: '50% 50%', back: none,
        cover: () => at(0, -124, 1.48, A.beachball()),
      },
      cart: {
        w: 290, tall: 370, head: 0.8, at: [-16, -108], peek: [0, -102], open: hop, back: none,
        cover: () => P(`<rect x="72" y="-330" width="12" height="160" rx="5" ${F('#a8693a')}/><path d="M-76 -282 Q-40 -366 78 -368 Q150 -350 156 -282 q-19 18 -39 0 q-19 18 -39 0 q-19 18 -38 0 q-20 18 -39 0 q-19 18 -38 0 q-20 18 -39 0Z" ${F('#F78FB3')}/><rect x="-124" y="-182" width="238" height="142" rx="18" ${F('#ffffff')}/><rect x="-134" y="-194" width="258" height="26" rx="12" ${F('#7cc0ef')}/><circle cx="-76" cy="-32" r="32" ${F('#F7C928')}/><circle cx="66" cy="-32" r="32" ${F('#F7C928')}/><circle cx="-76" cy="-32" r="10" ${F('#ffffff')}/><circle cx="66" cy="-32" r="10" ${F('#ffffff')}/>`)
          + at(-6, -94, 1, P(`<path d="M-26 -12 L26 -12 L0 46Z" ${F('#e2a65c')}/><circle cx="-16" cy="-22" r="22" ${F('#F78FB3')}/><circle cx="16" cy="-22" r="22" ${F('#fff3c4')}/><circle cx="0" cy="-46" r="21" ${F('#a98bd8')}/>`)),
      },
      rock: {
        w: 300, tall: 190, head: 0.82, at: [0, -86], peek: [0, -114], open: lean, origin: '20% 100%', back: none,
        cover: () => P(`<path d="M-144 0 Q-156 -76 -106 -104 Q-92 -172 -24 -172 Q46 -192 82 -142 Q140 -124 144 -62 Q152 -26 142 0Z" ${F('#a9abb8')}/>`) + line('M-70 -128 q30 -26 62 -22 M58 -96 q30 4 42 30', '#d3d5df', 9) + at(-64, -52, 0.38, A.starfish('#F58A2A')) + at(66, -26, 0.3, A.shell('#F78FB3')),
      },
      parasol: {
        w: 290, tall: 200, head: 0.84, at: [0, -72], peek: [0, -124], open: { transform: 'rotate(-24deg)' }, origin: '0% 100%', back: none,
        cover: () => P(`<path d="M-140 0 Q-140 -168 0 -172 Q140 -168 140 0Z" ${F('#2EB8A6')}/><path d="M-88 0 Q-88 -128 0 -172 Q88 -128 88 0Z" ${F('#ffffff')}/><path d="M-32 0 Q-34 -110 0 -172 Q34 -110 32 0Z" ${F('#2EB8A6')}/><circle cx="0" cy="-180" r="14" ${F('#F7C928')}/>`),
      },
      castle: {
        w: 270, tall: 330, head: 0.8, at: [0, -78], peek: [154, -36], open: lean, origin: '20% 100%', back: none,
        cover: () => at(0, -90, 1.28, A.sandcastle()),
      },
      shell: {
        w: 270, tall: 270, head: 0.8, at: [0, -146], peek: [0, -138], open: lean, origin: '50% 100%', back: none,
        cover: () => at(0, -130, 1.5, A.shell('#F78FB3')),
      },

      /* ---------- park ---------- */
      slide: {
        w: 340, tall: 340, head: 0.78, at: [-60, -104], peek: [-122, 0], open: hop, back: none,
        cover: () => P(`<path d="M-148 -268 L-68 -336 L12 -268Z" ${F('#E8453C')}/><rect x="-136" y="-270" width="14" height="80" ${F('#3A7BE0')}/><rect x="-14" y="-270" width="14" height="80" ${F('#3A7BE0')}/><path d="M-10 -206 Q50 -196 84 -110 Q112 -40 172 -34 L172 0 L-10 0Z" ${F('#F7C928')}/><rect x="-142" y="-206" width="148" height="206" rx="10" ${F('#5AA9E6')}/>`) + line('M6 -192 Q48 -178 76 -104 Q104 -28 164 -22', '#fff3c4', 9) + P([-160, -112, -64].map(y => `<rect x="-110" y="${y}" width="84" height="18" rx="8" ${F('#ffffff')}/>`).join('')),
      },
      tunnel: {
        w: 330, tall: 200, head: 0.78, at: [-58, -92], peek: [158, 6], open: hop, origin: '0% 100%',
        back: () => P(`<ellipse cx="98" cy="-92" rx="58" ry="92" ${F('#4CB944')}/>`) + '<ellipse cx="98" cy="-92" rx="44" ry="76" fill="#34404f"/>',
        cover: () => P(`<path d="M98 -184 L-104 -184 Q-158 -180 -158 -92 Q-158 -4 -104 0 L98 0 Q40 -4 40 -92 Q40 -180 98 -184Z" ${F('#4CB944')}/>`) + [[-112, '#F7C928'], [-56, '#F25F8B'], [0, '#5AA9E6']].map(([x, c]) => `<path d="M${x} -181 Q${x - 46} -92 ${x} -3 L${x + 26} -3 Q${x - 20} -92 ${x + 26} -181Z" fill="${c}"/>`).join(''),
      },
      playhouse: {
        w: 320, tall: 370, body: 0.46, at: [-44, -50], peek: [0, 48], open: { transform: 'scaleX(.22)' }, origin: '0% 50%',
        back: () => P(`<rect x="70" y="-356" width="34" height="90" ${F('#b9783f')}/><rect x="-132" y="-254" width="264" height="254" rx="6" ${F('#8fd062')}/><path d="M-160 -240 L-96 -350 L96 -350 L160 -240Z" ${F('#9B5DE5')}/><rect x="46" y="-196" width="70" height="74" rx="8" ${F('#dff3ff')}/>`) + line('M81 -194 L81 -124 M48 -159 L114 -159', '#fff', 7) + '<rect x="-114" y="-232" width="140" height="232" rx="8" fill="#4a5a3e"/>' + [56, 82, 106].map((x, i) => `<path d="M${x} 0 L${x} -36" stroke="#3f8f2c" stroke-width="5"/>` + at(x, -42, 0.9, A.flowerSmall(['#F78FB3', '#F7C928', '#ffffff'][i]))).join(''),
        cover: () => at(-44, 0, 1, drape(134, 234, '#F58A2A', [-36, 0, 36], 42)),
      },
      bench: {
        w: 330, tall: 210, head: 0.76, at: [0, -134], peek: [0, -94], open: hop, back: none,
        cover: () => `<rect x="-140" y="-196" width="280" height="130" fill="#8a5530"/>` + P(`<rect x="-118" y="-66" width="20" height="66" rx="5" ${F('#4a4952')}/><rect x="98" y="-66" width="20" height="66" rx="5" ${F('#4a4952')}/>${[-206, -160, -114].map(y => `<rect x="-154" y="${y}" width="308" height="42" rx="12" ${F('#c98a52')}/>`).join('')}<rect x="-162" y="-78" width="324" height="30" rx="12" ${F('#dfa066')}/>`) + at(-104, -96, 0.34, A.teddy()),
      },
      balloons: {
        w: 290, tall: 330, head: 0.8, at: [0, -176], peek: [156, 0], open: { transform: 'translateY(-60px)' }, back: none,
        cover: () => [[-78, -270], [0, -286], [78, -270], [-104, -196], [-36, -206], [36, -206], [104, -196], [-78, -128], [0, -134], [78, -128], [-102, -54], [-34, -60], [34, -60], [102, -54]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${P(`<ellipse rx="44" ry="50" ${F(['#E8453C', '#F7C928', '#3A7BE0', '#4CB944', '#F78FB3', '#9B5DE5', '#F58A2A', '#5AA9E6'][(i * 3) % 8])}/>`)}<ellipse cx="-15" cy="-20" rx="9" ry="13" fill="#fff" opacity=".5"/></g>`).join(''),
      },
      log: {
        w: 340, tall: 170, head: 0.76, at: [-24, -80], peek: [0, -106], open: hop, back: none,
        cover: () => P(`<path d="M-148 -152 L120 -152 L120 0 L-148 0 Q-176 -76 -148 -152Z" ${F('#a8693a')}/><ellipse cx="120" cy="-76" rx="44" ry="76" ${F('#e8c394')}/>`) + '<ellipse cx="120" cy="-76" rx="28" ry="50" fill="none" stroke="#b98a52" stroke-width="5"/><ellipse cx="120" cy="-76" rx="12" ry="24" fill="none" stroke="#b98a52" stroke-width="5"/>' + line('M-130 -112 L-10 -112 M-60 -66 L50 -66 M-136 -30 L-30 -30', '#84502a', 6) + P(`<path d="M-118 -150 q0 -18 22 -18 q22 0 22 18Z" ${F('#5cb84a')}/><path d="M30 -150 q0 -16 20 -16 q20 0 20 16Z" ${F('#5cb84a')}/>`),
      },
      toadstool: {
        w: 300, tall: 320, head: 0.76, at: [0, -206], peek: [150, 14], open: lean, origin: '50% 100%', back: none,
        cover: () => P(`<path d="M-58 0 Q-44 -70 -52 -170 L52 -170 Q44 -70 58 0Z" ${F('#fbf1de')}/><path d="M-146 -146 Q-146 -306 0 -308 Q146 -306 146 -146 Q0 -112 -146 -146Z" ${F('#E8453C')}/>`) + dots([[-76, -206], [66, -226], [104, -166]], 21, '#fff') + dots([[-6, -262], [-10, -172], [-112, -160]], 15, '#fff') + at(0, -72, 0.9, '<circle cx="-16" cy="0" r="5" fill="#4a3a3a"/><circle cx="16" cy="0" r="5" fill="#4a3a3a"/><path d="M-10 12 Q0 24 10 12" stroke="#4a3a3a" stroke-width="4" fill="none" stroke-linecap="round"/>'),
      },
    };
    const hayBale = () => P(`<rect x="-84" y="-47" width="168" height="94" rx="20" ${F('#F0C24B')}/>`) + line('M-60 -20 q60 10 118 -4 M-62 6 q60 12 120 -2 M-58 28 q50 6 112 0', '#d9a233', 4) + line('M-34 -44 L-34 44 M34 -44 L34 44', '#a8693a', 7);

    /* ---------- the scenes ---------- */
    const sky = (id, a, b) => `<defs>${lg(id, [a, b])}</defs><rect x="-200" y="-300" width="1800" height="1000" fill="url(#${id})"/>`;
    const ground = (id, a, b, y = 616) => `<defs>${lg(id, [a, b])}</defs><path d="M-200 ${y + 10} Q300 ${y - 12} 800 ${y + 6} Q1200 ${y - 10} 1600 ${y + 8} L1600 1300 L-200 1300Z" fill="url(#${id})"/>`;
    const hills = (c, y) => `<path d="M-200 ${y} Q150 ${y - 90} 520 ${y - 20} Q850 ${y - 100} 1200 ${y - 30} Q1450 ${y - 70} 1600 ${y - 20} L1600 760 L-200 760Z" fill="${c}"/>`;
    const tufts = c => [[330, 800], [700, 790], [1010, 800], [1340, 830], [690, 975], [1040, 985]].map(p => at(p[0], p[1], 1, A.tuft(c))).join('');
    const blooms = [[400, 790], [860, 800], [1130, 800], [610, 980], [1370, 985]].map((p, i) => at(p[0], p[1], 0.9, A.flowerSmall(['#F78FB3', '#F7C928', '#ffffff', '#9B5DE5'][i % 4]))).join('');
    const clouds = at(330, 230, 0.7, A.cloudSoft()) + at(880, 260, 0.5, A.cloudSoft());
    const waves = (y0, c = '#fff') => Array.from({ length: 12 }, (_, i) => `<path d="M${(i * 157) % 1600 - 150} ${y0 + (i % 4) * 36} q20 -10 40 0 q20 10 40 0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" opacity=".55"/>`).join('');
    const grains = [[420, 800], [620, 830], [860, 800], [1120, 820], [610, 990], [870, 985], [1120, 1000], [1360, 820]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#d9b368"/>`).join('');

    const ROOMS = {
      farm: [
        /* the barnyard */
        { edge: 'linear-gradient(#8ecdf0 50%, #6fb54a 50%)', bg: () => sky('hp1', '#7cc8f2', '#e2f4fb') + clouds + at(1180, 290, 0.6, A.sun()) + hills('#c6dc8a', 560) + at(850, 430, 0.5, A.windmill()) + at(-200, 640, 1.5, A.fence(1220)) + ground('hp2', '#a9d96f', '#6fb54a') + tufts('#4a9e36') + blooms,
          spots: [['tree', 440, 690, 0.86], ['hay', 715, 690, 0.78], ['coop', 975, 690, 0.86], ['sunflowers', 1235, 690, 0.8], ['sheep', 480, 955, 0.78], ['barrow', 750, 960, 0.78], ['crates', 1000, 960, 0.82], ['bush', 1250, 960, 0.76]] },
        /* inside the barn */
        { edge: 'linear-gradient(#c9744a 50%, #d9b25c 50%)', bg: () => `<defs>${lg('hp1', ['#b9623f', '#cf7d52'])}</defs><rect x="-200" y="-300" width="1800" height="1000" fill="url(#hp1)"/>${Array.from({ length: 18 }, (_, i) => `<path d="M${-180 + i * 100} -300 L${-180 + i * 100} 640" stroke="#9c4f31" stroke-width="5" opacity=".6"/>`).join('')}<rect x="-200" y="196" width="1800" height="34" fill="#8a4a2c"/>${[330, 1110].map(x => `<rect x="${x - 17}" y="-300" width="34" height="940" fill="#8a4a2c"/><path d="M${x - 110} 230 L${x} 340 M${x + 110} 230 L${x} 340" stroke="#8a4a2c" stroke-width="24"/>`).join('')}<g transform="translate(715 330)"><rect x="-84" y="-64" width="168" height="128" rx="10" fill="#bfe8fb" stroke="#fff" stroke-width="12"/><path d="M0 -60 L0 60 M-80 0 L80 0" stroke="#fff" stroke-width="9"/></g>` + ground('hp2', '#ecca74', '#d0a04a') + [[330, 800], [700, 790], [1010, 800], [690, 975], [1040, 985], [1350, 820]].map(p => line(`M${p[0]} ${p[1]} l34 -10 M${p[0] + 8} ${p[1] + 8} l30 6`, '#b98a35', 5)).join(''),
          spots: [['barndoor', 440, 680, 0.88], ['hay', 715, 686, 0.78], ['barrel', 965, 686, 0.88], ['crates', 1235, 686, 0.86], ['sheep', 480, 955, 0.78], ['pumpkin', 755, 960, 0.78], ['barrow', 1000, 960, 0.76], ['box', 1255, 960, 0.8]] },
        /* the pumpkin field */
        { edge: 'linear-gradient(#f9b98a 50%, #8a6a3a 50%)', bg: () => sky('hp1', '#ffbf85', '#fff0c8') + at(1160, 300, 0.62, A.sun()) + at(420, 270, 0.6, A.cloudSoft('#fff4e6')) + hills('#d9cf7e', 560) + at(330, 560, 0.6, A.barn()) + at(850, 520, 0.56, A.scarecrow()) + ground('hp2', '#c29a5c', '#9a7440') + [690, 740, 820, 900, 975].map(y => `<path d="M-200 ${y} Q700 ${y - 24} 1600 ${y}" stroke="#7a5a2e" stroke-width="9" fill="none" opacity=".25"/>`).join('') + [[330, 800], [870, 800], [1120, 810], [615, 975], [1365, 830]].map(p => at(p[0], p[1], 1, A.tuft('#5aa83f'))).join(''),
          spots: [['corn', 430, 690, 0.84], ['sunflowers', 690, 690, 0.82], ['tree', 970, 690, 0.84], ['corn', 1215, 690, 0.84], ['pumpkin', 480, 955, 0.84], ['sheep', 745, 955, 0.76], ['barrel', 1000, 960, 0.84], ['pumpkin', 1250, 960, 0.78]] },
      ],
      beach: [
        /* by the sea */
        { edge: 'linear-gradient(#62c4f2 50%, #efd08a 50%)', bg: () => sky('hp1', '#62c4f2', '#d8f3ff') + clouds + at(1170, 290, 0.6, A.sun()) + at(640, 300, 0.8, A.gull()) + '<rect x="-200" y="450" width="1800" height="220" fill="#47b5e6"/>' + waves(480) + `<path d="M-200 622 Q300 604 800 622 Q1200 606 1600 624 L1600 700 L-200 700Z" fill="#fff" opacity=".8"/>` + ground('hp2', '#f8e6b0', '#efd08a', 634) + grains,
          spots: [['palm', 440, 692, 0.84], ['boat', 715, 696, 0.74], ['surf', 965, 692, 0.8], ['hut', 1245, 692, 0.84], ['castle', 470, 960, 0.78], ['bigball', 750, 960, 0.82], ['rock', 1000, 960, 0.8], ['parasol', 1250, 960, 0.82]] },
        /* the boardwalk */
        { edge: 'linear-gradient(#7fd0f5 50%, #c9975c 50%)', bg: () => sky('hp1', '#7fd0f5', '#e6f8ff') + at(420, 260, 0.6, A.cloudSoft()) + at(1060, 250, 0.7, A.cloudSoft()) + at(760, 280, 0.7, A.gull()) + '<rect x="-200" y="470" width="1800" height="200" fill="#47b5e6"/>' + waves(500) + `<rect x="-200" y="500" width="1800" height="16" rx="8" fill="#fff"/><rect x="-200" y="560" width="1800" height="12" fill="#fff"/>${Array.from({ length: 13 }, (_, i) => `<rect x="${-180 + i * 150}" y="488" width="20" height="150" rx="6" fill="#fff"/>`).join('')}<defs>${lg('hp2', ['#dcb07c', '#c08a50'])}</defs><rect x="-200" y="628" width="1800" height="700" fill="url(#hp2)"/>${[690, 760, 840, 930].map(y => `<path d="M-200 ${y} L1600 ${y}" stroke="#8a5a2b" stroke-width="4" opacity=".35"/>`).join('')}`,
          spots: [['cart', 440, 680, 0.84], ['towel', 715, 682, 0.82], ['palm', 985, 684, 0.84], ['hut', 1250, 682, 0.84], ['bench', 480, 955, 0.78], ['bigball', 750, 960, 0.8], ['plant', 1000, 960, 0.74], ['parasol', 1255, 960, 0.82]] },
        /* the cove at sunset */
        { edge: 'linear-gradient(#f58f7c 50%, #e6b877 50%)', bg: () => sky('hp1', '#f2849a', '#ffe0a3') + '<circle cx="860" cy="452" r="96" fill="#fff0b8"/>' + at(400, 260, 0.66, A.cloudSoft('#ffe3dc')) + at(1150, 280, 0.6, A.cloudSoft('#ffe3dc')) + '<rect x="-200" y="450" width="1800" height="220" fill="#7a8fd0"/><path d="M770 470 L950 470 M800 510 L920 510 M780 550 L940 550" stroke="#ffe9b0" stroke-width="10" stroke-linecap="round" opacity=".8"/>' + waves(480, '#ffe3dc') + '<path d="M-200 640 L-200 380 Q-60 330 60 420 Q200 470 240 640Z" fill="#a0788c"/>' + ground('hp2', '#f6d79b', '#e2b06e', 634) + grains,
          spots: [['tent', 440, 692, 0.8], ['rock', 715, 692, 0.84], ['palm', 985, 692, 0.84], ['towel', 1245, 692, 0.82], ['shell', 470, 960, 0.8], ['boat', 745, 960, 0.72], ['castle', 985, 960, 0.74], ['umbrella', 1262, 960, 0.8]] },
      ],
      park: [
        /* the playground */
        { edge: 'linear-gradient(#5fbdf0 50%, #5eb042 50%)', bg: () => sky('hp1', '#5fbdf0', '#cdeffd') + clouds + at(1170, 290, 0.6, A.sun()) + hills('#b5e38a', 590) + at(580, 540, 0.5, A.roundTree('#4fae3f')) + at(1100, 540, 0.5, A.roundTree('#5aaa45')) + ground('hp2', '#8ed664', '#5eb042') + '<ellipse cx="850" cy="900" rx="560" ry="130" fill="#f1dfae" opacity=".9"/>' + tufts('#3f8f2c'),
          spots: [['playhouse', 440, 690, 0.8], ['slide', 725, 690, 0.8], ['tree', 990, 690, 0.82], ['balloons', 1235, 690, 0.78], ['tunnel', 480, 955, 0.8], ['bigball', 755, 960, 0.78], ['bench', 1005, 960, 0.74], ['bush', 1262, 960, 0.74]] },
        /* a picnic by the pond */
        { edge: 'linear-gradient(#78cdf5 50%, #6dbf4c 50%)', bg: () => sky('hp1', '#78cdf5', '#e2f7ff') + at(400, 250, 0.66, A.cloudSoft()) + at(1060, 270, 0.56, A.cloudSoft()) + at(740, 290, 0.8, A.kite()) + hills('#aee08a', 590) + ground('hp2', '#9fdc70', '#67ba48') + '<ellipse cx="850" cy="765" rx="250" ry="34" fill="#6cc3ea" stroke="#3d8fc2" stroke-width="5"/>' + at(790, 756, 0.5, A.pondDuck()) + at(920, 762, 0.4, A.pondDuck()) + blooms,
          spots: [['cart', 440, 690, 0.82], ['bush', 715, 690, 0.8], ['balloons', 965, 690, 0.8], ['tree', 1240, 690, 0.84], ['table', 480, 955, 0.78], ['umbrella', 752, 960, 0.8], ['log', 1000, 960, 0.72], ['bench', 1256, 960, 0.74]] },
        /* the little woods */
        { edge: 'linear-gradient(#a8dcc4 50%, #5a9a48 50%)', bg: () => sky('hp1', '#9fdcd6', '#eef9d8') + [[330, 0.9], [560, 1.1], [840, 0.95], [1110, 1.1], [1360, 0.9]].map(([x, k], i) => at(x, 560, k * 1.5, A.pine(i % 2 ? '#8cc79a' : '#7dba8c'))).join('') + hills('#9ccf86', 620) + ground('hp2', '#7fc460', '#4f9440') + tufts('#3a7d2c') + [[560, 800], [890, 810], [1180, 980]].map(p => at(p[0], p[1], 0.34, A.mushroom())).join(''),
          spots: [['toadstool', 440, 690, 0.84], ['tent', 715, 690, 0.8], ['tree', 975, 690, 0.84], ['toadstool', 1225, 690, 0.8], ['log', 480, 955, 0.76], ['rock', 750, 960, 0.78], ['tunnel', 1000, 960, 0.74], ['bush', 1262, 960, 0.74]] },
      ],
    };
    /* who pops up when nobody is hiding there: [drawing, sound, colour] */
    const DECOYS = {
      farm: [['cat', 'meow'], ['duck', 'quack'], ['chick', 'tweet'], ['pig', 'giggle'], ['sheep', 'boing'], ['dog', 'pop']],
      beach: [['crab', 'pop', '#E8453C'], ['starfish', 'sparkle', '#F58A2A'], ['duck', 'quack'], ['fish', 'splash', '#3A7BE0'], ['shell', 'boing', '#F78FB3'], ['gull', 'tweet']],
      park: [['frog', 'ribbit'], ['butterfly', 'sparkle'], ['ball', 'boing', '#E8453C'], ['owl', 'hoot'], ['dog', 'pop'], ['duck', 'quack']],
    };
    return { SPOTS, ROOMS, DECOYS, ROOMY: ['barndoor', 'hay', 'corn', 'pumpkin', 'sunflowers', 'coop', 'palm', 'boat', 'surf', 'towel', 'cart', 'rock', 'bigball', 'slide', 'bench', 'balloons', 'toadstool'] };
  };
})(typeof window !== 'undefined' ? window : globalThis);
