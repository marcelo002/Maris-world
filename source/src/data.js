/* Mari's World: all words, people and places.
   Edit this file to change names, looks, lines or items. */
(function (G) {
  const art = g => (g === 'f' ? 'a' : 'o');
  const na = g => (g === 'f' ? 'na' : 'no');
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const NUM = {
    en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'],
    m: ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'],
    f: ['zero', 'uma', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'],
  };

  const COLORS = {
    red: { hex: '#E8453C', en: 'red', pt: { m: 'vermelho', f: 'vermelha' } },
    blue: { hex: '#3A7BE0', en: 'blue', pt: { m: 'azul', f: 'azul' } },
    yellow: { hex: '#F7C928', en: 'yellow', pt: { m: 'amarelo', f: 'amarela' } },
    green: { hex: '#4CB944', en: 'green', pt: { m: 'verde', f: 'verde' } },
    orange: { hex: '#F58A2A', en: 'orange', pt: { m: 'laranja', f: 'laranja' } },
    purple: { hex: '#9B5DE5', en: 'purple', pt: { m: 'roxo', f: 'roxa' } },
    pink: { hex: '#F78FB3', en: 'pink', pt: { m: 'rosa', f: 'rosa' } },
  };

  /* Looks: skin, hair colour, hair style (short, long, part, bob, receding, bun, curly, curls, bangs, pigtails, thin (+ wisps), wavy), gray (temple colour),
     pattern (plaid, lace, dots), plaid colours, collar, belt, belly, earrings, skirt, cardigan, buttons, necklace, wheelchair (seated in a power chair),
     shirt, pants, shoes, eyes (iris colour), glasses, beard, dress, shorts, backpack, kid, tall (big kid). Change these to match the real family. */
  const GUIDES = {
    mommy: { name: { en: 'Mommy', pt: 'Mamãe' }, g: 'f', look: { skin: '#F1C7A2', hair: '#5A3522', style: 'part', eyes: '#5B3A26', shirt: '#7E2A3E', pants: '#2B2A33', shoes: '#B78A5E' } },
    daddy: { name: { en: 'Daddy', pt: 'Papai' }, g: 'm', look: { skin: '#EDC09C', hair: '#4A3A30', gray: '#9C948C', style: 'receding', shirt: '#8E2F3C', pattern: 'plaid', plaid: ['#2C3E66', '#F2E6E0'], collar: true, pants: '#2F4F7F', shoes: '#5C4A3A' } },
    maxi: { name: { en: 'Maxi', pt: 'Maxi' }, g: 'm', look: { skin: '#F3CBA8', hair: '#6E5238', style: 'bangs', eyes: '#7F9C8C', shirt: '#7D838D', pants: '#3A5FC8', shorts: true, shoes: '#4A5A78', kid: true, tall: true } },
    nana: { name: { en: 'Nana', pt: 'Nana' }, g: 'f', look: { skin: '#F0C4A0', hair: '#B5532E', style: 'bob', shirt: '#13917C', pattern: 'lace', pants: '#25232B', shoes: '#25232B', earrings: '#F3E9D2' } },
    papa: { name: { en: 'Papa', pt: 'Papa' }, g: 'm', look: { skin: '#EDBE9C', hair: '#EEEAE6', style: 'thin', wisps: true, shirt: '#B9CBE6', pattern: 'dots', collar: true, belt: '#2B2A33', belly: true, pants: '#7C7D82', shoes: '#2B2A33', glasses: '#8A7A5A' } },
    gail: { name: { en: 'Nana Gail', pt: 'Nana Gail' }, g: 'f', look: { skin: '#F4CDB0', hair: '#B5653A', style: 'curly', belly: true, shirt: '#2A6F97', skirt: '#2A6F97', cardigan: '#F7F4EE', pants: '#2A6F97', shoes: '#3A3440', earrings: '#C9D3DC', wheelchair: true } },
    spera: { name: { en: 'Nana Spera', pt: 'Nana Spera' }, g: 'f', look: { skin: '#EBC09C', hair: '#8C6446', style: 'curly', shirt: '#2C3A7A', buttons: '#E6E8EE', necklace: '#D9B45A', pants: '#25232B', shoes: '#25232B', earrings: '#D9B45A' } },
    mimi: { name: { en: 'Mimi', pt: 'Mimi' }, g: 'f', look: { skin: '#E9B48C', hair: '#D9C590', style: 'bob', shirt: '#7A5BA6', necklace: '#D9B45A', pants: '#B9CDE3', shoes: '#F1ECE4' } },
    grandpa: { name: { en: 'Grandpa', pt: 'Vovô' }, g: 'm', look: { skin: '#E4AE86', hair: '#F2F0EC', style: 'receding', beard: true, shirt: '#2F3F63', pants: '#C9BBA0', shorts: true, belly: true, shoes: '#6B5A48' } },
    paulo: { name: { en: 'Uncle Paulo', pt: 'Tio Paulo' }, g: 'm', look: { skin: '#EDBF9E', hair: '#8C6A52', style: 'bald', shirt: '#8FA3C2', pattern: 'dots', collar: true, belt: '#B08A5A', pants: '#23263A', shoes: '#2C3654' } },
    aimee: { name: { en: 'Aunt Aimee', pt: 'Tia Aimee' }, g: 'f', look: { skin: '#F3D0B4', hair: '#D7A56E', style: 'part', eyes: '#5B7FA6', shirt: '#F5EEDF', pants: '#4A4E5C', shoes: '#2E2C34' } },
    mari: { name: { en: 'Mari', pt: 'Mari' }, g: 'f', look: { skin: '#F8DAC8', hair: '#D7A35E', style: 'curls', eyes: '#5E95D0', shirt: '#F27FB2', pants: '#F49AC4', shorts: true, shoes: '#F4EFE6', backpack: '#F8B9D2', kid: true } },
  };

  const GENERIC = {
    praise: [
      { id: 'praise.1', en: 'Yay!', pt: 'Eba!' },
      { id: 'praise.2', en: 'Great job, Mari!', pt: 'Muito bem, Mari!' },
      { id: 'praise.3', en: 'You did it!', pt: 'Você conseguiu!' },
      { id: 'praise.4', en: "Wow, you're so smart!", pt: 'Uau, que esperta!' },
      { id: 'praise.5', en: 'Hooray!', pt: 'Viva!' },
    ],
    tryAgain: { id: 'hint.again', en: "Let's try again!", pt: 'Vamos tentar de novo!' },
    here: { id: 'hint.here', en: 'Look, here it is!', pt: 'Olha, está aqui!' },
    thats: (nm, id) => ({ id: 'hint.that.' + id, en: `That's the ${nm.en}!`, pt: `${nm.g === 'f' ? 'Essa é a' : 'Esse é o'} ${nm.pt}!` }),
    guideTap: [
      { id: 'tap.hi', en: 'Hi Mari!', pt: 'Oi Mari!' },
      { id: 'tap.love', en: 'I love you, Mari!', pt: 'Eu te amo, Mari!' },
      { id: 'tap.fun', en: 'This is fun!', pt: 'Que divertido!' },
    ],
    sticker: { id: 'sticker.got', en: 'You got a sticker!', pt: 'Você ganhou uma figurinha!' },
    bye: { id: 'bye', en: 'Bye bye! See you soon!', pt: 'Tchau tchau! Até logo!' },
  };

  const SHARED = {
    welcome: { id: 'title.welcome', en: "Welcome to Mari's World!", pt: 'Bem-vinda ao Mundo da Mari!' },
    where: { id: 'map.where', en: 'Where do you want to go?', pt: 'Aonde você quer ir?' },
    stickers: { id: 'book.look', en: 'Look at all your stickers!', pt: 'Olha todas as suas figurinhas!' },
    bedtime: { id: 'bedtime', en: 'Time for a rest, Mari. Bye bye!', pt: 'Hora de descansar, Mari. Tchau tchau!' },
    next: { id: 'q.next', en: 'What comes next?', pt: 'O que vem depois?' },
    missing: { id: 'q.missing', en: 'Which letter is missing?', pt: 'Que letra está faltando?' },
    pickSticker: { id: 'sticker.pick', en: 'Pick a sticker!', pt: 'Escolha uma figurinha!' },
    pickGame: { id: 'house.pick', en: 'What do you want to play?', pt: 'Do que você quer brincar?' },
    playStickers: { id: 'sticker.play', en: "Let's play with your stickers!", pt: 'Vamos brincar com as suas figurinhas!' },
    count: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => ({ id: 'count.' + n, en: cap(NUM.en[n]) + '!', pt: cap(NUM.m[n]) + '!' })),
  };

  /* hiding places. First the ones at Mari's House */
  const HIDE_PLACES = {
    curtain: { en: 'behind the curtain', pt: 'atrás da cortina' },
    door: { en: 'behind the door', pt: 'atrás da porta' },
    sofa: { en: 'behind the sofa', pt: 'atrás do sofá' },
    table: { en: 'under the table', pt: 'embaixo da mesa' },
    box: { en: 'inside the box', pt: 'dentro da caixa' },
    plant: { en: 'behind the plant', pt: 'atrás da planta' },
    blanket: { en: 'under the blanket', pt: 'embaixo do cobertor' },
    tent: { en: 'inside the tent', pt: 'dentro da barraca' },
    basket: { en: 'behind the laundry basket', pt: 'atrás do cesto de roupa' },
    bear: { en: 'behind the big teddy bear', pt: 'atrás do ursão' },
    tree: { en: 'behind the tree', pt: 'atrás da árvore' },
    bush: { en: 'behind the bush', pt: 'atrás do arbusto' },
    sheet: { en: 'behind the sheet', pt: 'atrás do lençol' },
    umbrella: { en: 'behind the umbrella', pt: 'atrás do guarda-chuva' },
    shelf: { en: 'behind the bookshelf', pt: 'atrás da estante' },
    chair: { en: 'behind the armchair', pt: 'atrás da poltrona' },
    kennel: { en: 'behind the doghouse', pt: 'atrás da casinha do cachorro' },
    barrow: { en: 'behind the wheelbarrow', pt: 'atrás do carrinho de mão' },
    /* at the farm */
    barndoor: { en: 'behind the barn door', pt: 'atrás da porta do celeiro' },
    hay: { en: 'behind the hay', pt: 'atrás do feno' },
    corn: { en: 'behind the corn', pt: 'atrás do milho' },
    pumpkin: { en: 'behind the giant pumpkin', pt: 'atrás da abóbora gigante' },
    sunflowers: { en: 'behind the sunflowers', pt: 'atrás dos girassóis' },
    crates: { en: 'behind the apple crates', pt: 'atrás das caixas de maçã' },
    coop: { en: 'behind the chicken coop', pt: 'atrás do galinheiro' },
    sheep: { en: 'behind the fluffy sheep', pt: 'atrás da ovelha fofinha' },
    barrel: { en: 'behind the barrel', pt: 'atrás do barril' },
    /* at the beach */
    hut: { en: 'inside the beach hut', pt: 'dentro da cabana de praia' },
    palm: { en: 'behind the palm tree', pt: 'atrás do coqueiro' },
    boat: { en: 'behind the boat', pt: 'atrás do barco' },
    surf: { en: 'behind the surfboards', pt: 'atrás das pranchas de surfe' },
    towel: { en: 'behind the beach towel', pt: 'atrás da toalha de praia' },
    bigball: { en: 'behind the giant ball', pt: 'atrás da bola gigante' },
    cart: { en: 'behind the ice cream cart', pt: 'atrás do carrinho de sorvete' },
    rock: { en: 'behind the big rock', pt: 'atrás da pedra grande' },
    parasol: { en: 'behind the beach umbrella', pt: 'atrás do guarda-sol' },
    castle: { en: 'behind the sandcastle', pt: 'atrás do castelo de areia' },
    shell: { en: 'behind the giant shell', pt: 'atrás da concha gigante' },
    /* at the park */
    slide: { en: 'behind the slide', pt: 'atrás do escorregador' },
    tunnel: { en: 'inside the tunnel', pt: 'dentro do túnel' },
    playhouse: { en: 'inside the playhouse', pt: 'dentro da casinha' },
    bench: { en: 'behind the bench', pt: 'atrás do banco' },
    balloons: { en: 'behind the balloons', pt: 'atrás dos balões' },
    log: { en: 'behind the log', pt: 'atrás do tronco' },
    toadstool: { en: 'behind the giant mushroom', pt: 'atrás do cogumelo gigante' },
  };

  /* hide and seek: who can hide. The host of a place looks with Mari, so they never hide there.
     Grandpa is left out on purpose, so nobody asks where he is. */
  const HIDERS = ['mommy', 'daddy', 'maxi', 'nana', 'papa', 'gail', 'spera', 'mimi', 'paulo', 'aimee'];
  const hideWith = host => ({ host, hiders: HIDERS.filter(w => w !== host) });

  const LOCATIONS = {
    house: {
      id: 'house', name: { en: "Mari's House", pt: 'Casa da Mari' }, to: { en: "Let's go home!", pt: 'Vamos para casa!' },
      guides: ['mommy'], sticker: { art: 'teddy' }, menu: true, things: { en: 'Find things', pt: 'Achar coisas' },
      greet: [{ id: 'house.greet', en: "Hi Mari! It's Mommy!", pt: 'Oi Mari! É a mamãe!' }],
      setup: [{ id: 'house.setup', en: "Let's get ready to go out and play. Can you help me find some things?", pt: 'Vamos nos arrumar para brincar lá fora. Você me ajuda a achar algumas coisas?' }],
      end: [{ id: 'house.end', en: 'We are all ready! Thank you for helping, Mari!', pt: 'Estamos prontas! Obrigada pela ajuda, Mari!' }],
      colors: ['red', 'blue', 'yellow', 'green', 'pink', 'purple'],
      items: [
        { id: 'hairbrush', en: 'hairbrush', pt: 'escova de cabelo', g: 'f', colorable: true, use: { en: 'Which one do we brush our hair with?', pt: 'Com qual a gente penteia o cabelo?' } },
        { id: 'cup', en: 'cup', pt: 'copo', g: 'm', colorable: true, use: { en: 'Which one do we drink from?', pt: 'Em qual a gente bebe?' } },
        { id: 'sock', en: 'sock', pt: 'meia', g: 'f', colorable: true },
        { id: 'ball', en: 'ball', pt: 'bola', g: 'f', colorable: true, use: { en: 'Which one do we kick and throw?', pt: 'Qual a gente chuta e joga?' } },
        { id: 'shoe', en: 'shoe', pt: 'sapato', g: 'm', colorable: true, use: { en: 'What do we wear on our feet?', pt: 'O que a gente usa nos pés?' } },
        { id: 'hat', en: 'hat', pt: 'chapéu', g: 'm', colorable: true, use: { en: 'What do we wear on our head?', pt: 'O que a gente usa na cabeça?' } },
        { id: 'teddy', en: 'teddy bear', pt: 'ursinho', g: 'm', use: { en: 'Which one do we hug at bedtime?', pt: 'Qual a gente abraça na hora de dormir?' } },
        { id: 'spoon', en: 'spoon', pt: 'colher', g: 'f', use: { en: 'Which one do we eat with?', pt: 'Com qual a gente come?' } },
        { id: 'toothbrush', en: 'toothbrush', pt: 'escova de dentes', g: 'f', use: { en: 'Which one do we brush our teeth with?', pt: 'Com qual a gente escova os dentes?' } },
        { id: 'book', en: 'book', pt: 'livro', g: 'm', use: { en: 'Which one do we read?', pt: 'Qual a gente lê?' } },
      ],
      prompts: {
        find: it => ({ id: `house.find.${it.id}`, en: `Can you find the ${it.en}?`, pt: `Você acha ${art(it.g)} ${it.pt}?` }),
        and: it => ({ id: `house.and.${it.id}`, en: `And the ${it.en}!`, pt: `E ${art(it.g)} ${it.pt}!` }),
        color: (it, c) => ({ id: `house.color.${it.id}.${c}`, en: `Tap the ${COLORS[c].en} ${it.en}!`, pt: `Toque ${na(it.g)} ${it.pt} ${COLORS[c].pt[it.g]}!` }),
        use: it => ({ id: `house.use.${it.id}`, en: it.use.en, pt: it.use.pt }),
      },
      /* hide and seek (see hideseek.js). The words here are used at every place. */
      hide: {
        name: { en: 'Hide and seek', pt: 'Esconde-esconde' },
        ...hideWith('mommy'), everybody: HIDERS,
        places: HIDE_PLACES,
        intro: { id: 'hide.intro', en: "Everybody is going to hide! Cover your eyes and count with me.", pt: 'Todo mundo vai se esconder! Feche os olhos e conte comigo.' },
        ready: { id: 'hide.ready', en: 'Ready or not, here we come!', pt: 'Prontos ou não, lá vamos nós!' },
        nobody: { id: 'hide.nobody', en: 'Nobody here!', pt: 'Não tem ninguém aqui!' },
        all: { id: 'hide.all', en: 'You found everybody!', pt: 'Você achou todo mundo!' },
        end: { id: 'hide.end', en: 'You are so good at hide and seek, Mari!', pt: 'Você é ótima no esconde-esconde, Mari!' },
        found: w => ({ id: `hide.found.${w}`, en: `You found ${GUIDES[w].name.en}!`, pt: `Você achou ${art(GUIDES[w].g)} ${GUIDES[w].name.pt.replace(/^(Mamãe|Papai|Tio|Tia)/, x => x.toLowerCase())}!` }),
        at: p => ({ id: `hide.at.${p}`, en: cap(HIDE_PLACES[p].en) + '!', pt: cap(HIDE_PLACES[p].pt) + '!' }),
        look: p => ({ id: `hide.look.${p}`, en: `Look ${HIDE_PLACES[p].en}!`, pt: `Olha ${HIDE_PLACES[p].pt}!` }),
      },
      /* clean up the room (see dragplay.js) */
      tidy: {
        name: { en: 'Clean up', pt: 'Arrumar' },
        intro: { id: 'tidy.intro', en: 'Oh my, what a mess! Can you help me clean up?', pt: 'Nossa, que bagunça! Você me ajuda a arrumar?' },
        more: { id: 'tidy.more', en: 'Look, there is more to clean up here!', pt: 'Olha, tem mais bagunça aqui!' },
        homes: {
          toys: { id: 'tidy.toys', en: 'Toys go in the toy box!', pt: 'Os brinquedos vão na caixa de brinquedos!' },
          books: { id: 'tidy.books', en: 'Books go on the bookshelf!', pt: 'Os livros vão na estante!' },
          clothes: { id: 'tidy.clothes', en: 'Clothes go in the laundry basket!', pt: 'As roupas vão no cesto de roupa!' },
          shoes: { id: 'tidy.shoes', en: 'Shoes go on the shoe rack!', pt: 'Os sapatos vão na sapateira!' },
        },
        clean: { id: 'tidy.clean', en: 'All clean!', pt: 'Tudo arrumado!' },
        end: { id: 'tidy.end', en: 'The whole house is clean! Thank you for helping, Mari!', pt: 'A casa está toda arrumada! Obrigada pela ajuda, Mari!' },
      },
    },

    farm: {
      id: 'farm', name: { en: 'Sunny Farm', pt: 'Fazenda do Sol' }, to: { en: "Let's go to the farm!", pt: 'Vamos para a fazenda!' },
      guides: ['nana', 'papa'], sticker: { art: 'cow' }, menu: true, things: { en: 'Find animals', pt: 'Achar bichinhos' }, hide: hideWith('nana'),
      greet: [
        { id: 'farm.greet.nana', who: 'nana', en: "Hi Mari! It's Nana!", pt: 'Oi Mari! É a Nana!' },
        { id: 'farm.greet.papa', who: 'papa', en: 'And Papa! Welcome to the farm!', pt: 'E o Papa! Bem-vinda à fazenda!' },
      ],
      setup: [{ id: 'farm.setup', who: 'nana', en: "The animals are playing hide and seek. Let's find them!", pt: 'Os bichinhos estão brincando de esconde-esconde. Vamos achar eles!' }],
      end: [{ id: 'farm.end', who: 'papa', en: 'You found all the animals! Time for their dinner.', pt: 'Você achou todos os bichinhos! Hora do jantar deles.' }],
      items: [
        { id: 'cow', en: 'cow', pt: 'vaca', g: 'f', sound: { en: 'moo', pt: 'muuu' } },
        { id: 'pig', en: 'pig', pt: 'porco', g: 'm', sound: { en: 'oink oink', pt: 'óinc óinc' } },
        { id: 'sheep', en: 'sheep', pt: 'ovelha', g: 'f', sound: { en: 'baa', pt: 'méé' } },
        { id: 'chick', en: 'chick', pt: 'pintinho', g: 'm', sound: { en: 'peep peep', pt: 'piu piu' } },
        { id: 'horse', en: 'horse', pt: 'cavalo', g: 'm', sound: { en: 'neigh', pt: 'hiiinn' } },
        { id: 'duck', en: 'duck', pt: 'pato', g: 'm', sound: { en: 'quack quack', pt: 'quá quá' } },
        { id: 'dog', en: 'dog', pt: 'cachorro', g: 'm', sound: { en: 'woof woof', pt: 'au au' } },
        { id: 'cat', en: 'cat', pt: 'gato', g: 'm', sound: { en: 'meow', pt: 'miau' } },
      ],
      prompts: {
        find: it => ({ id: `farm.find.${it.id}`, en: `Where is the ${it.en}?`, pt: `Cadê ${art(it.g)} ${it.pt}?` }),
        and: it => ({ id: `farm.and.${it.id}`, en: `And the ${it.en}!`, pt: `E ${art(it.g)} ${it.pt}!` }),
        sound: it => ({ id: `farm.sound.${it.id}`, en: `Who says ${it.sound.en}?`, pt: `Quem faz ${it.sound.pt}?` }),
        animal: it => ({ id: `farm.says.${it.id}`, en: cap(it.sound.en) + '!', pt: cap(it.sound.pt) + '!' }),
      },
    },

    market: {
      id: 'market', name: { en: 'Corner Market', pt: 'Mercadinho' }, to: { en: "Let's go to the market!", pt: 'Vamos para o mercadinho!' },
      guides: ['daddy'], sticker: { art: 'apple' },
      greet: [{ id: 'market.greet', en: "Hi Mari! It's Daddy!", pt: 'Oi Mari! É o papai!' }],
      setup: [{ id: 'market.setup', en: "Let's go shopping and play with numbers! Can you help me count the fruit?", pt: 'Vamos fazer compras e brincar com os números! Você me ajuda a contar as frutas?' }],
      end: [{ id: 'market.end', en: 'We counted all the fruit! You know your numbers! Thank you, Mari!', pt: 'Contamos todas as frutas! Você sabe os números! Obrigado, Mari!' }],
      digits: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      digitName: n => ({ id: 'number.' + n, en: `number ${NUM.en[n]}`, pt: `número ${NUM.m[n]}`, g: 'm' }),
      items: [
        { id: 'apple', en: 'apple', enPl: 'apples', pt: 'maçã', ptPl: 'maçãs', g: 'f' },
        { id: 'banana', en: 'banana', enPl: 'bananas', pt: 'banana', ptPl: 'bananas', g: 'f' },
        { id: 'orange', en: 'orange', enPl: 'oranges', pt: 'laranja', ptPl: 'laranjas', g: 'f' },
        { id: 'strawberry', en: 'strawberry', enPl: 'strawberries', pt: 'morango', ptPl: 'morangos', g: 'm' },
        { id: 'pear', en: 'pear', enPl: 'pears', pt: 'pera', ptPl: 'peras', g: 'f' },
        { id: 'watermelon', en: 'watermelon', enPl: 'watermelons', pt: 'melancia', ptPl: 'melancias', g: 'f' },
      ],
      prompts: {
        find: n => ({ id: `market.find.${n}`, en: `Find the number ${NUM.en[n]}!`, pt: `Ache o número ${NUM.m[n]}!` }),
        howMany: it => ({ id: `market.howmany.${it.id}`, en: `How many ${it.enPl} are there?`, pt: `${it.g === 'f' ? 'Quantas' : 'Quantos'} ${it.ptPl} tem aqui?` }),
        count: (it, n) => ({ id: `market.count.${it.id}.${n}`, en: `Which basket has ${NUM.en[n]} ${n === 1 ? it.en : it.enPl}?`, pt: `Qual cestinha tem ${NUM[it.g][n]} ${n === 1 ? it.pt : it.ptPl}?` }),
        countHint: (it, n) => ({ id: `market.has.${it.id}.${n}`, en: `That one has ${NUM.en[n]}!`, pt: `Essa tem ${NUM[it.g][n]}!` }),
        along: it => ({ id: `market.along.${it.id}`, en: `Let's count the ${it.enPl}! Tap each one.`, pt: `Vamos contar ${it.g === 'f' ? 'as' : 'os'} ${it.ptPl}! Toque em cada ${it.g === 'f' ? 'uma' : 'um'}.` }),
        alongDone: (it, n) => ({ id: `market.counted.${it.id}.${n}`, en: `${cap(NUM.en[n])} ${it.enPl}! Great counting!`, pt: `${cap(NUM[it.g][n])} ${it.ptPl}! Muito bem contado!` }),
      },
    },

    library: {
      id: 'library', name: { en: 'Story Tree Library', pt: 'Biblioteca da Árvore' }, to: { en: "Let's go to the library!", pt: 'Vamos para a biblioteca!' },
      guides: ['gail'], sticker: { art: 'letterM' }, menu: true, things: { en: 'Find letters', pt: 'Achar letras' },
      greet: [{ id: 'library.greet', en: "Hi Mari! It's Nana Gail!", pt: 'Oi Mari! É a Nana Gail!' }],
      setup: [{ id: 'library.setup', en: "Oh no, the letters fell out of the storybook! Let's put them back.", pt: 'Ah não, as letras caíram do livro de histórias! Vamos colocar de volta.' }],
      end: [{ id: 'library.end', en: 'All the letters are back! Now we can read the story. Thank you, Mari!', pt: 'As letras voltaram! Agora podemos ler a história. Obrigada, Mari!' }],
      /* dress up Mari and Maxi (see dragplay.js). pieces: said when she puts them on */
      dress: {
        name: { en: 'Storybook dress-up', pt: 'Fantasias do livro' }, closet: { en: 'Big closet', pt: 'Guarda-roupa' },
        pick: { id: 'dress.pick', en: 'Who do you want to dress up?', pt: 'Quem você quer vestir?' },
        who: (g, nm) => ({ id: `dress.who.${g}`, en: nm.en + '!', pt: nm.pt + '!' }),
        intro: { id: 'dress.intro', en: "Let's dress up like the pictures in my storybook!", pt: 'Vamos nos vestir como nas figuras do meu livro!' },
        looks: {
          rain: { id: 'dress.rain', en: "It's raining! Let's get dressed for the rain.", pt: 'Está chovendo! Vamos nos vestir para a chuva.' },
          snow: { id: 'dress.snow', en: "It's snowing! Let's get dressed for the snow.", pt: 'Está nevando! Vamos nos vestir para a neve.' },
          beach: { id: 'dress.beach', en: "It's sunny! Let's get dressed for the beach.", pt: 'Está sol! Vamos nos vestir para a praia.' },
          royal: { id: 'dress.royal', en: "Let's dress up for the castle!", pt: 'Vamos nos vestir para o castelo!' },
          pirate: { id: 'dress.pirate', en: "Let's dress up like a pirate!", pt: 'Vamos nos vestir de pirata!' },
          space: { id: 'dress.space', en: "Let's dress up like an astronaut!", pt: 'Vamos nos vestir de astronauta!' },
          fire: { id: 'dress.fire', en: "Let's dress up like a firefighter!", pt: 'Vamos nos vestir de bombeiro!' },
          doctor: { id: 'dress.doctor', en: "Let's dress up like a doctor!", pt: 'Vamos nos vestir de médico!' },
          chef: { id: 'dress.chef', en: "Let's dress up like a chef!", pt: 'Vamos nos vestir de cozinheiro!' },
          ballet: { id: 'dress.ballet', en: "Let's dress up for the ballet!", pt: 'Vamos nos vestir para o balé!' },
          dino: { id: 'dress.dino', en: "Let's dress up like a dinosaur!", pt: 'Vamos nos vestir de dinossauro!' },
          butterfly: { id: 'dress.butterfly', en: "Let's dress up like a butterfly!", pt: 'Vamos nos vestir de borboleta!' },
          soccer: { id: 'dress.soccer', en: "Let's get dressed for soccer!", pt: 'Vamos nos vestir para o futebol!' },
        },
        pieces: {
          rainhat: ['Rain hat', 'Chapéu de chuva'], raincoat: ['Raincoat', 'Capa de chuva'], rainboots: ['Rain boots', 'Botas de chuva'], umbrella: ['Umbrella', 'Guarda-chuva'],
          beanie: ['Warm hat', 'Gorro quentinho'], coat: ['Warm coat', 'Casaco quentinho'], snowboots: ['Snow boots', 'Botas de neve'], scarf: ['Scarf', 'Cachecol'],
          sunhat: ['Sun hat', 'Chapéu de sol'], swimshirt: ['Swim shirt', 'Camiseta de praia'], sandals: ['Sandals', 'Sandálias'], sunglasses: ['Sunglasses', 'Óculos de sol'],
          crown: ['Crown', 'Coroa'], gown: ['Royal clothes', 'Roupa do castelo'], slippers: ['Sparkly shoes', 'Sapatos brilhantes'], wand: ['Magic wand', 'Varinha mágica'],
          piratehat: ['Pirate hat', 'Chapéu de pirata'], piratevest: ['Pirate shirt', 'Camisa de pirata'], pirateboots: ['Pirate boots', 'Botas de pirata'], eyepatch: ['Eye patch', 'Tapa-olho'],
          helmet: ['Space helmet', 'Capacete espacial'], spacesuit: ['Space suit', 'Roupa espacial'], spaceboots: ['Space boots', 'Botas espaciais'], jetpack: ['Jet pack', 'Mochila a jato'],
          firehat: ['Fire helmet', 'Capacete de bombeiro'], firecoat: ['Firefighter coat', 'Casaco de bombeiro'], fireboots: ['Fire boots', 'Botas de bombeiro'], hose: ['Water hose', 'Mangueira de água'],
          bunnyears: ['Bunny ears', 'Orelhas de coelho'], partyhat: ['Party hat', 'Chapéu de festa'], heroshirt: ['Superhero shirt', 'Camisa de super-herói'], cape: ['Superhero cape', 'Capa de super-herói'],
          doctorcap: ['Doctor hat', 'Touca de médico'], doctorcoat: ['Doctor coat', 'Jaleco de médico'], clogs: ['White shoes', 'Sapatos brancos'], stethoscope: ['Stethoscope', 'Estetoscópio'],
          chefhat: ['Chef hat', 'Chapéu de cozinheiro'], chefjacket: ['Chef jacket', 'Roupa de cozinheiro'], kitchenshoes: ['Kitchen shoes', 'Sapatos de cozinha'], woodspoon: ['Wooden spoon', 'Colher de pau'],
          tiara: ['Tiara', 'Tiara'], tutu: ['Tutu', 'Tutu'], balletshoes: ['Ballet shoes', 'Sapatilhas de balé'], ribbon: ['Ribbon', 'Fita'],
          dinohood: ['Dinosaur hat', 'Chapéu de dinossauro'], dinosuit: ['Dinosaur suit', 'Roupa de dinossauro'], dinofeet: ['Dinosaur feet', 'Pés de dinossauro'], dinotail: ['Dinosaur tail', 'Rabo de dinossauro'],
          antennae: ['Butterfly antennae', 'Antenas de borboleta'], flowerdress: ['Flower dress', 'Vestido de flores'], petalshoes: ['Flower shoes', 'Sapatos de flor'], wings: ['Butterfly wings', 'Asas de borboleta'],
          sweatband: ['Headband', 'Faixa de cabelo'], jersey: ['Soccer shirt', 'Camisa de futebol'], soccershoes: ['Soccer shoes', 'Chuteiras'], ball: ['Ball', 'Bola'],
          flowercrown: ['Flower crown', 'Coroa de flores'], starglasses: ['Star glasses', 'Óculos de estrela'], beads: ['Necklace', 'Colar'], bowtie: ['Bow tie', 'Gravata borboleta'],
          backpack: ['Backpack', 'Mochila'], teddy: ['Teddy bear', 'Ursinho'], balloon: ['Balloon', 'Balão'], bouquet: ['Flowers', 'Flores'],
        },
        piece: (k, p) => ({ id: `dress.piece.${k}`, en: p[0] + '!', pt: p[1] + '!' }),
        /* the places to stand in, in the big closet */
        places: {
          rain: ['A rainy day', 'Um dia de chuva'], snow: ['The snow', 'A neve'], beach: ['The beach', 'A praia'], royal: ['The castle', 'O castelo'], pirate: ['The pirate ship', 'O navio pirata'],
          space: ['Outer space', 'O espaço'], fire: ['The fire station', 'Os bombeiros'], doctor: ["The doctor's office", 'O consultório'], chef: ['The kitchen', 'A cozinha'], ballet: ['The stage', 'O palco'],
          dino: ['Dinosaur land', 'A terra dos dinossauros'], butterfly: ['The flower field', 'O campo de flores'], soccer: ['The soccer field', 'O campo de futebol'],
          house: ["Mari's House", 'A casa da Mari'], farm: ['The farm', 'A fazenda'], park: ['The park', 'O parque'], lake: ['The fishing dock', 'O píer de pesca'], garden: ['The garden', 'O jardim'],
        },
        place: (k, p) => ({ id: `dress.place.${k}`, en: p[0] + '!', pt: p[1] + '!' }),
        silly: { id: 'dress.silly', en: "That's silly! Let's try another one.", pt: 'Que engraçado! Vamos tentar outro.' },
        free: { id: 'dress.free', en: 'Now you choose! Put on anything you like!', pt: 'Agora você escolhe! Pode vestir o que quiser!' },
        photo: { id: 'dress.photo', en: 'Say cheese!', pt: 'Digam xis!' },
        end: { id: 'dress.end', en: 'What a beautiful picture!', pt: 'Que foto linda!' },
      },
      letters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),
      nameIntro: { id: 'library.name.intro', en: "Let's find the letters in your name. M, A, R, I!", pt: 'Vamos achar as letras do seu nome. M, A, R, I!' },
      nameDone: { id: 'library.name.done', en: 'M, A, R, I. That spells Mari!', pt: 'M, A, R, I. Isso é Mari!' },
      letterName: L => ({ en: `letter ${L}`, pt: `letra ${L}`, g: 'f' }),
      prompts: {
        find: L => ({ id: `library.find.${L}`, en: `Find the letter ${L}!`, pt: `Encontre a letra ${L}!` }),
        and: L => ({ id: `library.and.${L}`, en: `And the letter ${L}!`, pt: `E a letra ${L}!` }),
        name: L => ({ id: `library.name.${L}`, en: `Find the ${L} for Mari!`, pt: `Ache o ${L} de Mari!` }),
      },
    },

    park: {
      id: 'park', name: { en: 'Balloon Park', pt: 'Parque dos Balões' }, to: { en: "Let's go to the park!", pt: 'Vamos para o parque!' },
      guides: ['maxi'], sticker: { art: 'balloon' }, menu: true, things: { en: 'Catch balloons', pt: 'Pegar balões' }, hide: hideWith('maxi'),
      greet: [{ id: 'park.greet', en: "Hi Mari! It's Maxi!", pt: 'Oi Mari! Sou eu, o Maxi!' }],
      setup: [{ id: 'park.setup', en: "The balloons are flying away. Let's catch them!", pt: 'Os balões estão voando. Vamos pegar eles!' }],
      end: [{ id: 'park.end', en: 'We caught all the balloons! Hooray!', pt: 'Pegamos todos os balões! Viva!' }],
      colors: ['red', 'blue', 'yellow', 'green', 'orange', 'purple', 'pink'],
      balloon: { id: 'balloon', en: 'balloon', pt: 'balão', g: 'm' },
      ball: { id: 'ball', en: 'ball', pt: 'bola', g: 'f' },
      sizes: {
        big: { en: 'big ball', pt: 'bola grande', g: 'f' },
        little: { en: 'little ball', pt: 'bola pequena', g: 'f' },
      },
      prompts: {
        color: c => ({ id: `park.color.${c}`, en: `Pop the ${COLORS[c].en} balloon!`, pt: `Estoure o balão ${COLORS[c].pt.m}!` }),
        and: c => ({ id: `park.and.${c}`, en: `And the ${COLORS[c].en} one!`, pt: `E o ${COLORS[c].pt.m}!` }),
        size: s => ({ id: `park.size.${s}`, en: `Find the ${s} ball!`, pt: s === 'big' ? 'Ache a bola grande!' : 'Ache a bola pequena!' }),
      },
    },

    lake: {
      id: 'lake', name: { en: "Grandpa's Fishing Dock", pt: 'Cais do Vovô' }, to: { en: "Let's go fishing with Grandpa!", pt: 'Vamos pescar com o vovô!' },
      guides: ['grandpa', 'mimi'], sticker: { art: 'fish' },
      greet: [
        { id: 'lake.greet.grandpa', who: 'grandpa', en: "Hi Mari! It's Grandpa! Want to go fishing?", pt: 'Oi Mari! É o vovô! Vamos pescar?' },
        { id: 'lake.greet.mimi', who: 'mimi', en: 'And Mimi! Welcome to the dock!', pt: 'E a Mimi! Bem-vinda ao cais!' },
      ],
      setup: [{ id: 'lake.setup', who: 'grandpa', en: "I'll hold the fishing rod. You pick the fish!", pt: 'Eu seguro a vara de pescar. Você escolhe o peixe!' }],
      end: [{ id: 'lake.end', who: 'mimi', en: 'What a great catch! Now the fish swim back home. Bye bye, fish!', pt: 'Que pescaria boa! Agora os peixinhos voltam para casa. Tchau, peixinhos!' }],
      colors: ['red', 'blue', 'yellow', 'green', 'orange', 'purple', 'pink'],
      fish: { id: 'fish', en: 'fish', enPl: 'fish', pt: 'peixe', ptPl: 'peixes', g: 'm', swim: true },
      sizes: {
        big: { en: 'big fish', pt: 'peixe grande', g: 'm' },
        little: { en: 'little fish', pt: 'peixe pequeno', g: 'm' },
      },
      prompts: {
        color: c => ({ id: `lake.color.${c}`, en: `Catch the ${COLORS[c].en} fish!`, pt: `Pegue o peixe ${COLORS[c].pt.m}!` }),
        and: c => ({ id: `lake.and.${c}`, en: `And the ${COLORS[c].en} one!`, pt: `E o ${COLORS[c].pt.m}!` }),
        size: s => ({ id: `lake.size.${s}`, en: `Catch the ${s} fish!`, pt: s === 'big' ? 'Pegue o peixe grande!' : 'Pegue o peixe pequeno!' }),
        count: (it, n) => ({ id: `lake.count.${n}`, en: `Which bucket has ${NUM.en[n]} fish?`, pt: `Qual baldinho tem ${NUM.m[n]} ${n === 1 ? 'peixe' : 'peixes'}?` }),
        countHint: (it, n) => ({ id: `lake.has.${n}`, en: `That one has ${NUM.en[n]}!`, pt: `Esse tem ${NUM.m[n]}!` }),
        along: () => ({ id: 'lake.along', en: "Let's count the fish! Tap each one.", pt: 'Vamos contar os peixes! Toque em cada um.' }),
        alongDone: (it, n) => ({ id: `lake.counted.${n}`, en: `${cap(NUM.en[n])} fish! Great counting!`, pt: `${cap(NUM.m[n])} peixes! Muito bem contado!` }),
      },
    },

    beach: {
      id: 'beach', name: { en: 'Sunny Beach', pt: 'Praia do Sol' }, to: { en: "Let's go to the beach!", pt: 'Vamos para a praia!' },
      guides: ['paulo', 'aimee'], sticker: { art: 'starfish' }, menu: true, things: { en: 'Find toys', pt: 'Achar brinquedos' }, hide: hideWith('aimee'),
      greet: [
        { id: 'beach.greet.paulo', who: 'paulo', en: "Hi Mari! It's Uncle Paulo!", pt: 'Oi Mari! É o tio Paulo!' },
        { id: 'beach.greet.aimee', who: 'aimee', en: 'And Aunt Aimee! Welcome to the beach!', pt: 'E a tia Aimee! Bem-vinda à praia!' },
      ],
      setup: [{ id: 'beach.setup', who: 'paulo', en: "The waves mixed up our beach toys. Let's find the ones that match!", pt: 'As ondas misturaram nossos brinquedos de praia. Vamos achar os iguais!' }],
      end: [{ id: 'beach.end', who: 'aimee', en: 'We found them all! What a sunny beach day. Thank you, Mari!', pt: 'Achamos todos! Que dia de praia lindo. Obrigada, Mari!' }],
      items: [
        { id: 'starfish', en: 'starfish', pt: 'estrela-do-mar', g: 'f' },
        { id: 'shell', en: 'shell', pt: 'concha', g: 'f' },
        { id: 'crab', en: 'crab', pt: 'caranguejo', g: 'm' },
        { id: 'pail', en: 'pail', pt: 'baldinho', g: 'm' },
        { id: 'sandcastle', en: 'sandcastle', pt: 'castelo de areia', g: 'm' },
        { id: 'beachball', en: 'beach ball', pt: 'bola de praia', g: 'f' },
      ],
      opposites: {
        full: { art: 'pailFull', other: 'empty', en: 'full pail', pt: 'baldinho cheio', g: 'm' },
        empty: { art: 'pailEmpty', other: 'full', en: 'empty pail', pt: 'baldinho vazio', g: 'm' },
        open: { art: 'umbrellaOpen', other: 'closed', en: 'open umbrella', pt: 'guarda-sol aberto', g: 'm' },
        closed: { art: 'umbrellaClosed', other: 'open', en: 'closed umbrella', pt: 'guarda-sol fechado', g: 'm' },
      },
      prompts: {
        match: it => ({ id: `beach.match.${it.id}`, en: `Find the ${it.en} that matches!`, pt: `Ache ${art(it.g)} ${it.pt} igual!` }),
        opp: k => ({ id: `beach.opp.${k}`, en: { full: 'Which pail is full?', empty: 'Which pail is empty?', open: 'Which umbrella is open?', closed: 'Which umbrella is closed?' }[k], pt: { full: 'Qual baldinho está cheio?', empty: 'Qual baldinho está vazio?', open: 'Qual guarda-sol está aberto?', closed: 'Qual guarda-sol está fechado?' }[k] }),
      },
    },

    garden: {
      id: 'garden', name: { en: "Nana Spera's Garden", pt: 'Jardim da Nana Spera' }, to: { en: "Let's go to Nana Spera's garden!", pt: 'Vamos para o jardim da Nana Spera!' },
      guides: ['spera'], sticker: { art: 'butterfly' },
      greet: [{ id: 'garden.greet', en: "Hi Mari! It's Nana Spera! Welcome to my garden.", pt: 'Oi Mari! É a Nana Spera! Bem-vinda ao meu jardim.' }],
      setup: [{ id: 'garden.setup', en: "Let's look for shapes and little bugs!", pt: 'Vamos procurar formas e bichinhos!' }],
      end: [{ id: 'garden.end', en: 'What a beautiful garden! Thank you, Mari!', pt: 'Que jardim lindo! Obrigada, Mari!' }],
      shapes: [
        { id: 'circle', en: 'circle', pt: 'círculo', g: 'm' },
        { id: 'square', en: 'square', pt: 'quadrado', g: 'm' },
        { id: 'triangle', en: 'triangle', pt: 'triângulo', g: 'm' },
        { id: 'star', en: 'star', pt: 'estrela', g: 'f' },
        { id: 'heart', en: 'heart', pt: 'coração', g: 'm' },
      ],
      bugs: [
        { id: 'butterfly', en: 'butterfly', pt: 'borboleta', g: 'f' },
        { id: 'ladybug', en: 'ladybug', pt: 'joaninha', g: 'f' },
        { id: 'bee', en: 'bee', pt: 'abelha', g: 'f' },
        { id: 'snail', en: 'snail', pt: 'caracol', g: 'm' },
      ],
      prompts: {
        shape: it => ({ id: `garden.shape.${it.id}`, en: `Find the ${it.en}!`, pt: `Ache ${art(it.g)} ${it.pt}!` }),
        and: it => ({ id: `garden.and.${it.id}`, en: `And the ${it.en}!`, pt: `E ${art(it.g)} ${it.pt}!` }),
        bug: it => ({ id: `garden.bug.${it.id}`, en: `Where is the ${it.en}?`, pt: `Cadê ${art(it.g)} ${it.pt}?` }),
      },
    },

    /* picture puzzles: nothing here needs sound or reading (see puzzles.js) */
    tent: {
      id: 'tent', puzzles: true, name: { en: "Maxi's Puzzle Tent", pt: 'Tenda do Maxi' }, to: { en: "Let's play puzzles with Maxi!", pt: 'Vamos brincar de quebra-cabeça com o Maxi!' },
      guides: ['maxi'], sticker: { art: 'star' },
      greet: [{ id: 'tent.greet', en: 'Hi Mari! Pick a puzzle!', pt: 'Oi Mari! Escolha um jogo!' }],
      setup: [], end: [{ id: 'tent.end', en: 'You solved it! High five!', pt: 'Você conseguiu! Toca aqui!' }], prompts: {},
    },
  };

  G.MW_DATA = { COLORS, GUIDES, GENERIC, SHARED, LOCATIONS, NUM, cap };
})(typeof window !== 'undefined' ? window : globalThis);
