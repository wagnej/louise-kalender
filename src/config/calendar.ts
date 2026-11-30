/**
 * ============================================================
 *  CENTRAL CONFIG — edit almost everything here!
 * ============================================================
 *
 * How to customise:
 * 1. Change recipientName / senderName / year
 * 2. Set previewMode to false when you're ready to share
 * 3. Change lock.password and add your music file under public/audio/
 * 4. Edit each day's game + gift below
 * 5. Put images in public/gifts/ and reference them as "/gifts/my-photo.jpg"
 *
 * Game types available:
 *   wordGuess | emojiRiddle | memory | quiz | connections
 *   photoGuess | musicQuiz | songClip | crossword | picturePuzzle | whenTaken | sudoku
 *   spotDifferences | anagram
 */

import type { CalendarConfig } from '../types'

export const calendarConfig: CalendarConfig = {
  recipientName: 'Louise',
  senderName: 'Johanna',
  year: 2026,

  // IMPORTANT: false = real unlock schedule (midnight Stockholm each day)
  previewMode: false,

  lock: {
    // Change this to whatever password Louise should type
    password: 'lollojojjo',
    // Audio file lives in public/audio/
    musicSrc: '/audio/fairytale-of-new-york.m4a',
    musicVolume: 0.45,
  },

  days: [
    // —— Day 1 ———————————————————————————————————————————————
    {
      day: 1,
      doorTheme: 'snowflake',
      teaser: 'A little word',
      game: {
        type: 'wordGuess',
        title: 'Guess the Word',
        instructions:
          'Guess the 5-letter English word. Only real dictionary words count. Green = correct spot, yellow = wrong spot, grey = not in the word.',
        word: 'NORTH',
        maxAttempts: 6,
        requireEnglishWord: true,
      },
      gift: {
        title: 'The North Wind',
        message:
          'Din första gåva är en bok: The North Wind av Alexandria Warwick.\n\nA mortal woman. An ageless god. Wren of Edgewood is chosen as a sacrifice to the North Wind — a cold, immortal force of winter. Instead of death, she finds herself bound to him in a dangerous bargain. Between icy magic, old gods and a love that could save the world or destroy it, Wren must decide how much of herself she is willing to give to the storm.',
        image: '/gifts/north-wind.jpg',
        physicalGift: 'The North Wind — Alexandria Warwick (väntar på dig).',
      },
    },

    // —— Day 2 ———————————————————————————————————————————————
    {
      day: 2,
      doorTheme: 'pine',
      teaser: 'När togs fotot?',
      game: {
        type: 'whenTaken',
        title: 'When Taken',
        instructions:
          'Titta på fotot. Gissa år och månad med reglagen, zooma in på kartan och placera nålen så exakt du kan. Poängen styr vilken present du får!',
        image: '/gifts/when-taken-day2.jpg',
        year: 2020,
        month: 7,
        day: 23,
        lat: 58.35364,
        lng: 11.22414,
        placeLabel: 'Bohuslän (Smögen / Kungshamn)',
        yearMin: 2015,
        yearMax: 2025,
      },
      gift: {
        title: 'Chanel Paris — St Moritz',
        message:
          'En parfymtestare: Chanel Paris — St Moritz. Dofta dig fram till vintern.',
        physicalGift: 'Chanel Paris — St Moritz (parfymtestare).',
        rewardItems: [
          { image: '/gifts/perfume-tester.png', label: 'Chanel St Moritz' },
        ],
      },
      giftTiers: [
        {
          minScore: 9000,
          levelLabel: 'Nivå 4',
          title: 'Chanel Paris — St Moritz',
          message:
            'Så nära — både i tid och på kartan! Du får Chanel-testaren och tre Geisha.',
          physicalGift: 'Chanel Paris — St Moritz + 3 Geisha.',
          rewardItems: [
            { image: '/gifts/perfume-tester.png', label: 'Chanel St Moritz' },
            { image: '/gifts/geisha.png', label: 'Geisha', count: 3 },
          ],
        },
        {
          minScore: 6500,
          levelLabel: 'Nivå 3',
          title: 'Chanel Paris — St Moritz',
          message:
            'Riktigt fin gissning! Du får Chanel-testaren och två Geisha.',
          physicalGift: 'Chanel Paris — St Moritz + 2 Geisha.',
          rewardItems: [
            { image: '/gifts/perfume-tester.png', label: 'Chanel St Moritz' },
            { image: '/gifts/geisha.png', label: 'Geisha', count: 2 },
          ],
        },
        {
          minScore: 3500,
          levelLabel: 'Nivå 2',
          title: 'Chanel Paris — St Moritz',
          message: 'Bra känsel! Du får Chanel-testaren och en Geisha.',
          physicalGift: 'Chanel Paris — St Moritz + 1 Geisha.',
          rewardItems: [
            { image: '/gifts/perfume-tester.png', label: 'Chanel St Moritz' },
            { image: '/gifts/geisha.png', label: 'Geisha', count: 1 },
          ],
        },
        {
          minScore: 0,
          levelLabel: 'Nivå 1',
          title: 'Chanel Paris — St Moritz',
          message:
            'Du klarade dagen! Här är en parfymtestare: Chanel Paris — St Moritz.',
          physicalGift: 'Chanel Paris — St Moritz (parfymtestare).',
          rewardItems: [
            { image: '/gifts/perfume-tester.png', label: 'Chanel St Moritz' },
          ],
        },
      ],
    },

    // —— Day 3 ———————————————————————————————————————————————
    {
      day: 3,
      doorTheme: 'star',
      teaser: 'En ton…',
      game: {
        type: 'songClip',
        title: 'Gissa låten',
        instructions:
          'Spela den första tonen och gissa låten. Ju mer du behöver höra, desto färre poäng.',
        audio: '/audio/whistle.m4a',
        clipSeconds: [0.3, 0.5, 0.7, 0.9, 1.1, 1.3, 1.5, 1.7, 1.9, 2.1],
        maxScore: 5000,
        answers: [
          'whistle',
          'flo rida',
          'florida',
          'flo rida whistle',
          'florida whistle',
          'whistle flo rida',
        ],
      },
      gift: {
        title: 'En lista till Lojsan',
        message:
          'Jag har gjort en Spotify-lista till dig — hoppas du hittar ny musik.',
        link: {
          url: 'https://open.spotify.com/playlist/2NjY3gZH29WnVTfz7k5eKU?si=dFAGWqQKRGmO9J2Ry5J89g',
          label: 'Öppna spellistan',
        },
      },
    },

    // —— Day 4 ———————————————————————————————————————————————
    {
      day: 4,
      doorTheme: 'candle',
      teaser: 'Sudoku',
      game: {
        type: 'sudoku',
        title: 'Sudoku',
        instructions:
          'Fyll i brädet så att varje rad, kolumn och 3×3-ruta innehåller siffrorna 1–9. Tryck Kontrollera när du är klar.',
        // Medium (~28 clues, unique solution)
        puzzle: [
          '080000060',
          '015002740',
          '200180000',
          '008070600',
          '000803000',
          '004020500',
          '000046007',
          '046700320',
          '020000010',
        ],
        solution: [
          '483957261',
          '915362748',
          '267184953',
          '198475632',
          '652893174',
          '374621589',
          '531246897',
          '846719325',
          '729538416',
        ],
      },
      gift: {
        title: 'Pom Pom Christmas Cider',
        message:
          'Snyggt räknat. En julförpackad cider: saffran & apelsin. Skål!',
        image: '/gifts/pom-pom-cider.webp',
        physicalGift: 'Pom Pom Cider — Saffran & Apelsin (Christmas Edition).',
      },
    },

    // —— Day 5 ———————————————————————————————————————————————
    {
      day: 5,
      doorTheme: 'gift',
      teaser: 'Hitta grupperna',
      game: {
        type: 'connections',
        title: 'Connections',
        instructions:
          'Välj 4 saker som hör ihop och skicka. Hitta alla 4 grupper — vissa är luriga!',
        groups: [
          {
            // Easiest
            label: 'Symboler för jul',
            items: ['Bock', 'Jultomte', 'Gran', 'Rudolf'],
            colour: 'yellow',
          },
          {
            label: 'Julbordet',
            // 4:e ordet: skinka (du hade tre)
            items: ['Janssons', 'Julmust', 'Ägg', 'Skinka'],
            colour: 'green',
          },
          {
            label: 'Ord med 5 bokstäver',
            items: ['Paket', 'Dumle', 'Lucia', 'Fudge'],
            colour: 'blue',
          },
          {
            // Hardest — Kalle Ankas jul-inslag
            label: 'Kalle Ankas jul',
            items: ['Hackspett', 'Schackbräde', 'Lady & Lufsen', 'Husvagn'],
            colour: 'red',
          },
        ],
      },
      gift: {
        title: 'Toffifee',
        message:
          'Alla grupper hittade. Här får du en ask Toffifee — nötter, kola och choklad.',
        image: '/gifts/toffifee.png',
        physicalGift: 'Toffifee (48 st).',
      },
    },

    // —— Day 6 ———————————————————————————————————————————————
    {
      day: 6,
      doorTheme: 'bell',
      teaser: 'Vilken låt?',
      game: {
        type: 'musicQuiz',
        title: 'Gissa låten',
        instructions: 'Läs textraden och gissa vilken låt det är.',
        clue: 'Jag är en lugn person, med takt och ton…',
        answers: [
          'mer jul',
          'mer jul!',
          'mer x-mas',
          'mer christmas',
        ],
      },
      gift: {
        title: 'Ansiktsmask',
        message:
          'Rätt — Mer jul! Dagens present: en ansiktsmask. Spa-kväll för dig.',
        physicalGift: 'En ansiktsmask.',
      },
    },

    // —— Day 7 ———————————————————————————————————————————————
    {
      day: 7,
      doorTheme: 'holly',
      teaser: 'Vilken adress?',
      game: {
        type: 'photoGuess',
        title: 'Hitta adressen',
        instructions:
          'Vi söker efter en adress. Fotot börjar suddigt — fel gissningar gör det tydligare. Skriv adressen när du tror dig veta!',
        image: '/gifts/photo-guess-day7.png',
        answers: [
          'lagmansvägen 37',
          'lagmansvagen 37',
          'lagmansvägen37',
          'lagmansvagen37',
          'lagmansvägen 37a',
          'lagmansvagen 37a',
        ],
        hint: 'En väg med ett husnummer…',
        inputPlaceholder: 'Adress…',
        startBlur: 28,
      },
      gift: {
        title: 'Reflex',
        message:
          'Du hittade adressen! Här är en reflex — så du inte blir påkörd i mörkret.',
        physicalGift: 'En reflex.',
      },
    },

    // —— Day 8 ———————————————————————————————————————————————
    {
      day: 8,
      doorTheme: 'ornament',
      teaser: 'Korsord',
      game: {
        type: 'crossword',
        title: 'Juligt korsord',
        instructions:
          'Fyll i rutorna utifrån ledtrådarna. Orden korsar varandra. Tryck på en ruta och skriv en bokstav (å/ä/ö funkar).',
        /*
          # # # # # # B
          # # # # # # O
          G # # # # # C
          L U T F I S K
          Ö # # # # K #
          G # # # # I #
          G R Ö T # N #
          # # # # # K #
          # M Y R R A #
          BOCK↕ GLÖGG↕ LUTFISK↔ SKINKA↕ GRÖT↔ MYRRA↔
        */
        solution: [
          '######B',
          '######O',
          'G#####C',
          'LUTFISK',
          'Ö####K#',
          'G####I#',
          'GRÖT#N#',
          '#####K#',
          '#MYRRA#',
        ],
        numbers: {
          '0-6': 1,
          '2-0': 2,
          '3-0': 3,
          '3-5': 4,
          '6-0': 5,
          '8-1': 6,
        },
        clues: {
          across: [
            {
              number: 3,
              clue: 'Torsk behandlad i lut — måste blötläggas i flera dygn (7)',
            },
            {
              number: 5,
              clue: 'Här göms en mandel; hittaren får (enligt skrock) gifta sig (4)',
            },
            {
              number: 6,
              clue: 'Bitter kåda från arabiska halvön; en av tre gåvor i Matteusevangeliet (5)',
            },
          ],
          down: [
            {
              number: 1,
              clue: 'Stråfigur med horn — står ofta vid grinden, sällan i krubban (4)',
            },
            {
              number: 2,
              clue: 'Kryddad, ångande och röd; serveras med mandel och russin (5)',
            },
            {
              number: 4,
              clue: 'Får senapsskorpa och ugn; skärs tunt och kronar buffén (6)',
            },
          ],
        },
      },
      gift: {
        title: "L'Eau Papier — Diptyque",
        message:
          'Imponerande korsord! Parfymtestare nummer två: L\'Eau Papier från Diptyque.',
        physicalGift: "Diptyque L'Eau Papier (parfymtestare).",
        rewardItems: [
          { image: '/gifts/perfume-tester.png', label: "L'Eau Papier" },
        ],
      },
    },

    // —— Day 9 ———————————————————————————————————————————————
    {
      day: 9,
      doorTheme: 'mitten',
      teaser: 'Skjut ihop',
      game: {
        type: 'picturePuzzle',
        title: 'Bildpussel',
        instructions:
          'Skjut brickorna så att bilden blir hel igen. Tryck på en bricka bredvid det tomma fältet.',
        image: '/gifts/picture-puzzle-day9.jpg',
        size: 4,
        aspectRatio: '1024 / 691',
      },
      gift: {
        title: 'Ett plagg till dig',
        message:
          'Du fick ihop gänget! Dagens present: ett klädesplagg som jag tror du får mer användning av än mig.',
        physicalGift: 'Ett klädesplagg.',
      },
    },

    // —— Days 10–24: more variety (edit freely!) ———————————————
    {
      day: 10,
      doorTheme: 'cookie',
      teaser: 'Vilken film?',
      game: {
        type: 'photoGuess',
        title: 'Gissa filmen',
        instructions:
          'Bilden börjar extremt inzoomad. Fel gissning zooma ut lite. Vilken film är det?',
        image: '/gifts/movie-guess-day10.jpg',
        aspectRatio: '960 / 600',
        startZoom: 7.5,
        zoomStep: 0.9,
        // Hermione’s newspaper / Harry’s glasses area
        zoomOrigin: '42% 55%',
        inputPlaceholder: 'Filmtitel…',
        answers: [
          'harry potter',
          'harry potter and the half-blood prince',
          'harry potter och halvblodsprinsen',
          'halvblodsprinsen',
          'the half-blood prince',
          'half-blood prince',
          'half blood prince',
          'hp 6',
          'harry potter 6',
        ],
        hint: 'En trio på internat… och en prins utan kungakrona.',
      },
      gift: {
        title: 'Cherry Sour',
        message:
          'Rätt film! Dagens present: en Cherry Sour från Stockholms Bränneri. Skål!',
        image: '/gifts/cherry-sour.webp',
        physicalGift: 'Stockholms Bränneri — Cherry Sour.',
      },
    },
    {
      day: 11,
      doorTheme: 'lantern',
      teaser: 'Emoji-gåta',
      game: {
        type: 'emojiRiddle',
        title: 'Emoji-gåta',
        instructions: 'Vad beskriver emojisarna? En svensk jultradition.',
        emojis: '🦆📺🕒',
        answers: [
          'kalle anka',
          'kalle ankas jul',
          'kalle anka och hans vanner',
          'kalle anka och hans vänner',
          'donald duck',
          'kalle',
        ],
        hint: 'Varje julafton, samma tid…',
      },
      gift: {
        title: 'Biobiljett',
        message:
          'Självklart — Kalle Ankas jul! Här är en biobiljett. Värdekod: NBY2ZYD5YKY7 (giltig till 5 maj 2027).',
        image: '/gifts/bio-biljett.png',
        physicalGift: 'Biobiljett — värdekod NBY2ZYD5YKY7.',
      },
    },
    {
      day: 12,
      doorTheme: 'deer',
      teaser: 'Memory',
      game: {
        type: 'memory',
        title: 'Julmemory',
        instructions: 'Hitta alla par. Halvvägs genom kalendern — kör hårt!',
        cards: ['🎅', '🎄', '🦌', '⭐', '🍪', '🕯️', '🎁', '❄️'],
      },
      gift: {
        title: 'Threshing Day',
        message:
          'Tolv luckor avklarade! Dagens present: Rebecca Yarros — Threshing Day.',
        physicalGift: 'Rebecca Yarros — Threshing Day.',
      },
    },
    {
      day: 13,
      doorTheme: 'snowflake',
      teaser: 'Julquiz',
      game: {
        type: 'quiz',
        title: 'Svensk julquiz',
        instructions: 'Alla svar måste vara rätt. Inga genvägar.',
        questions: [
          {
            question: 'När firar vi egentligen jul i Sverige?',
            options: ['23 december', '24 december', '25 december', '26 december'],
            correctIndex: 1,
          },
          {
            question: 'Vad tittar massa svenskar på kl. 15.00 på julafton?',
            options: ['Sagan om ringen', 'Kalle Anka', 'Fanny och Alexander', 'Home Alone'],
            correctIndex: 1,
          },
          {
            question: 'Vad heter drycken som slår läskförsäljningen i december?',
            options: ['Julmust', 'Glögg', 'Påskmust', 'Sockerdricka'],
            correctIndex: 0,
          },
          {
            question: 'Vilken dag går Lucia-tåget traditionellt?',
            options: ['1 december', '6 december', '13 december', '24 december'],
            correctIndex: 2,
          },
        ],
      },
      gift: {
        title: 'Proteinbar',
        message:
          'Du kan din svenska jul. Dagens present: en proteinbar — bränsle till december.',
        physicalGift: 'En proteinbar.',
      },
    },
    {
      day: 14,
      doorTheme: 'pine',
      teaser: 'Fem bokstäver',
      game: {
        type: 'wordGuess',
        title: 'Gissa ordet',
        instructions: 'Fem bokstäver.',
        word: 'GLÖGG',
        maxAttempts: 6,
      },
      gift: {
        title: 'Energidryck',
        message:
          'Skål — rätt ord! Här är en liten energidryck så du håller dig pigg.',
        physicalGift: 'En energidryck.',
      },
    },
    {
      day: 15,
      doorTheme: 'star',
      teaser: 'Emoji-gåta',
      game: {
        type: 'emojiRiddle',
        title: 'Emoji-gåta',
        instructions: 'Vilken svensk julklassiker beskriver emojisarna?',
        emojis: '🥤🇸🇪🎄',
        answers: [
          'julmust',
          'jul must',
          'must',
        ],
        hint: 'Slår läsken i december…',
      },
      gift: {
        title: 'Pandy',
        message: 'Rätt — julmust! Dagens present: Pandy-godis.',
        physicalGift: 'Pandy-godis.',
      },
    },
    {
      day: 16,
      doorTheme: 'candle',
      teaser: 'Vem är det?',
      game: {
        type: 'photoGuess',
        title: 'Vem är det?',
        instructions:
          'Vi letar efter en person. Bilden börjar suddig — fel gissningar gör den tydligare. Vem ser du?',
        image: '/gifts/photo-guess-day16.jpg',
        aspectRatio: '748 / 1024',
        startBlur: 28,
        inputPlaceholder: 'Namn…',
        answers: [
          'arne weise',
          'arne',
          'weise',
          'arne weise julvard',
          'arne weise julvärd',
        ],
        hint: 'Klassisk svensk julvärd i fåtöljen…',
      },
      gift: {
        title: 'Läppbalsam',
        message:
          'Rätt — Arne Weise! Dagens present: läppbalsam till kalla läppar.',
        physicalGift: 'Läppbalsam.',
      },
    },
    {
      day: 17,
      doorTheme: 'gift',
      teaser: 'Fem bokstäver',
      game: {
        type: 'wordGuess',
        title: 'Gissa ordet',
        instructions: 'Fem bokstäver.',
        word: 'KNÄCK',
        maxAttempts: 6,
      },
      gift: {
        title: 'Keramiköverraskning',
        message:
          'Sött och rätt! Dagens present: en liten överraskning i keramik.',
        physicalGift: 'En liten keramiköverraskning.',
      },
    },
    {
      day: 18,
      doorTheme: 'bell',
      teaser: 'Connections',
      game: {
        type: 'connections',
        title: 'Busiga Connections',
        instructions:
          'Hitta 4 grupper à 4. En grupp är riktigt lömsk — lycka till!',
        groups: [
          {
            label: 'Julgodis',
            items: ['Knäck', 'Polkagris', 'Dumle', 'Geisha'],
            colour: 'yellow',
          },
          {
            label: 'Tomtens attribut',
            items: ['Luva', 'Skägg', 'Säck', 'Renar'],
            colour: 'green',
          },
          {
            label: 'Filmer man “måste” se i december',
            items: ['Home Alone', 'Frost', 'Die Hard', 'Love Actually'],
            colour: 'blue',
          },
          {
            label: 'Ord som börjar på JUL-',
            items: ['Julmust', 'Julgran', 'Julbord', 'Jultomte'],
            colour: 'red',
          },
        ],
      },
      gift: {
        title: 'Biosnacks',
        message:
          'Busigt bra! Presentkort på biosnacks. Värdekod: KKAQ0WHX3ABB.',
        physicalGift: 'Biosnacks — värdekod KKAQ0WHX3ABB.',
      },
    },
    {
      day: 19,
      doorTheme: 'holly',
      teaser: 'Filmquiz',
      game: {
        type: 'quiz',
        title: 'Julfilm & magi',
        instructions: 'Fyra frågor — alla måste sitta.',
        questions: [
          {
            question:
              'Vad heter den halvt blodiga prinsen egentligen — alltså med både för- och efternamn?',
            options: [
              'Tom Dolder',
              'Severus Snape',
              'Sirius Black',
              'Albus Dumbledore',
            ],
            correctIndex: 1,
          },
          {
            question: 'I Home Alone — vart åker familjen?',
            options: ['London', 'Paris', 'New York', 'Rom'],
            correctIndex: 1,
          },
          {
            question: 'Vad är namnet på Elsas och Annas rike i Frost?',
            options: ['Corona', 'Arendelle', 'DunBroch', 'Atlantica'],
            correctIndex: 1,
          },
          {
            question: 'Vilken färg har Elsas klänning när hon sjunger Let It Go?',
            options: ['Röd', 'Grön', 'Blå / isblå', 'Lila'],
            correctIndex: 2,
          },
        ],
      },
      gift: {
        title: 'Proteinbar',
        message: 'Du kan dina julfilmer. Dagens present: en proteinbar.',
        physicalGift: 'En proteinbar.',
      },
    },
    {
      day: 20,
      doorTheme: 'ornament',
      teaser: 'Hitta skillnaderna',
      game: {
        type: 'spotDifferences',
        title: 'Hitta skillnaderna',
        instructions:
          'Samma julrum — men med små, små skillnader (t.ex. annat band på ett paket). Tryck där du ser skillnad. Hitta alla fem!',
        imageA: '/gifts/spot-diff-day20-a.jpg',
        imageB: '/gifts/spot-diff-day20-b.jpg',
        differences: [
          { id: 'ribbon', x: 24, y: 79.3, r: 8, label: 'Bandet på paketet' },
          { id: 'stocking', x: 80.1, y: 45.1, r: 7, label: 'Julstrumpan' },
          { id: 'bauble', x: 22.5, y: 30.8, r: 6, label: 'En julgranskula' },
          { id: 'candle', x: 65.9, y: 73.7, r: 7, label: 'Ljuset på bordet' },
          { id: 'star', x: 18.5, y: 6.2, r: 7, label: 'Stjärnan' },
        ],
      },
      gift: {
        title: 'Julmust',
        message:
          'Alla skillnader hittade! Dagens present: julmust — med alkohol.',
        physicalGift: 'Julmust (alkohol).',
      },
    },
    {
      day: 21,
      doorTheme: 'mitten',
      teaser: 'Blanda bokstäver',
      game: {
        type: 'anagram',
        title: 'Bokstavsmix',
        instructions:
          'Bokstäverna är huller om buller. Tryck i rätt ordning så det blir ett juligt ord.',
        word: 'MISTEL',
        hint: 'Hänger i dörren — och ber om en kyss…',
      },
      gift: {
        title: 'Pandy',
        message: 'Bokstäverna landade rätt! Dagens present: mer Pandy!',
        physicalGift: 'Pandy-godis.',
      },
    },
    {
      day: 22,
      doorTheme: 'cookie',
      teaser: 'Gissa ordet',
      game: {
        type: 'wordGuess',
        title: 'Gissa ordet',
        instructions: 'Fem bokstäver. Den som delar ut paketen på julafton.',
        word: 'TOMTE',
        maxAttempts: 6,
      },
      gift: {
        title: 'Proteinbar',
        message: 'Ho-ho-rätt! Dagens present: ännu en proteinbar.',
        physicalGift: 'En proteinbar.',
      },
    },
    {
      day: 23,
      doorTheme: 'lantern',
      teaser: 'Connections',
      game: {
        type: 'connections',
        title: 'Sista Connections',
        instructions: 'Sista grupperingen innan julafton. En är riktigt lurig.',
        groups: [
          {
            label: 'Julaftonsritualer',
            items: ['Kalle Anka', 'Skinka', 'Paket', 'Glögg'],
            colour: 'yellow',
          },
          {
            label: 'Vinterkläder',
            items: ['Mössa', 'Vantar', 'Halsduk', 'Dunjacka'],
            colour: 'green',
          },
          {
            label: 'Saker i adventsstaken',
            items: ['Ljus', 'Mossa', 'Kanelstång', 'Äpple'],
            colour: 'blue',
          },
          {
            label: 'Ord med “jul” inuti',
            items: ['Julgran', 'Jultomte', 'Julbord', 'Julsång'],
            colour: 'red',
          },
        ],
      },
      gift: {
        title: 'Julpyjamas',
        message:
          'Imorgon är sista luckan. Dagens present: julpyjamas — mysgaranti.',
        physicalGift: 'Julpyjamas.',
      },
    },
    {
      day: 24,
      doorTheme: 'deer',
      teaser: 'Julafton',
      game: {
        type: 'emojiRiddle',
        title: 'Sista gåtan',
        instructions: 'En sista emoji-gåta för julafton. Vad säger vi egentligen?',
        emojis: '🎄🎁❤️',
        answers: [
          'god jul',
          'god jul louise',
          'merry christmas',
          'glad jul',
        ],
        hint: 'Tre bokstäver + tre bokstäver…',
      },
      gift: {
        title: 'God Jul, Louise',
        message:
          'Du klarade hela kalendern. Sista presenten: ett minispel — öppna och se. God jul, och tack för att du är du.',
        physicalGift: 'Ett minispel — öppna och se.',
      },
    },
  ],
}

/** Helper: get one day's config by number */
export function getDayConfig(day: number) {
  return calendarConfig.days.find((d) => d.day === day)
}
