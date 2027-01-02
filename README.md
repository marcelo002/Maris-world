# Mari's World

A cartoon point-and-click learning game for Mari (ages 2-3), in English and Portuguese, made for the iPad.

Play it at https://marcelo002.github.io/Maris-world/ On the iPad, open it in Safari, then choose Share and Add to Home Screen to get a full-screen app that works offline.

- `index.html`, `manifest.webmanifest`, `sw.js`, icons: the built game that GitHub Pages serves.
- `source/`: the editable source. `source/src/data.js` holds every word, person and place.
- `source/src/stickers.js`: every sticker, the sticker book and the pictures to decorate. `source/src/puzzles.js`: Maxi's Puzzle Tent, six puzzles that need no sound. `source/src/handeye.js`: the tent's second page, eight hand-eye coordination games. `source/src/brainy.js`: the third page, eight more puzzles.
- `source/src/hideseek.js`: hide and seek (the game, its levels, and the rooms at Mari's House). `source/src/hideplaces.js`: its scenes and hiding places at the farm, the beach and the park.
- `source/src/dragplay.js`: two dragging games: clean up at Mari's House, and dress up at the Story Tree Library (the storybook pictures, and the Big Closet for free play), plus the game menus. `source/src/wardrobe.js`: six of the costumes, the mixing pieces and the big backgrounds.
- `voice-scripts/`: recording scripts for each family member.

To rebuild after editing the source: `cd source && node build.js && node scripts.js`, then copy `dist/web/*` to the repository root.
