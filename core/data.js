// BombaOS v5.0 — Curated Media, TV, Party Decks & Quizzes

export const GENRES = [
  {
    id: "balkan",
    name: "Balkan & Party",
    sub: "Sandu Ciorba, SMiLE.dk, Ylvis, Sigrid",
    color: "#f59e0b",
    cover: "./assets/card-balkan.webp",
    thumbId: "H1wfARfDY4s"
  },
  {
    id: "rock",
    name: "Grunge, Rock & Metal",
    sub: "Alice In Chains, Pearl Jam, Metallica, Disturbed",
    color: "#ef4444",
    cover: "./assets/card-rock.webp",
    thumbId: "Nco_kh8xJDs"
  },
  {
    id: "hiphop",
    name: "Svensk Hip Hop",
    sub: "Fronda, QBN Flow, Promoe & Timbuktu, Snook, 2Pac",
    color: "#10b981",
    cover: "./assets/card-hiphop.webp",
    thumbId: "ZX-e39HuTUw"
  },
  {
    id: "gaming",
    name: "Gaming & Kult",
    sub: "Cranius, Kraftwerk, WoW-klassiker",
    color: "#8b5cf6",
    cover: "./assets/card-gaming.webp",
    thumbId: "TR7FC-h0Fb8"
  }
];

export const LIBRARY = [
  { id: "H1wfARfDY4s", alts: ["Fj3C_mt7o0U"], title: "Dalibomba", artist: "Sandu Ciorba", genre: "balkan" },
  { id: "3KmNKZJ-dOI", alts: ["l6j8JSYpr_k"], title: "Pe Cimpoi", artist: "Sandu Ciorba", genre: "balkan" },
  { id: "VB4NExi5uXs", alts: ["NGDSWOhPRQI"], title: "Papu", artist: "Sandu Ciorba", genre: "balkan" },
  { id: "A3g-lPWvXDI", alts: [], title: "Ia d-aici ca n-ai servici", artist: "Sandu Ciorba", genre: "balkan" },
  { id: "QzcvRDWgRIE", alts: ["cb9t_MJdK9Q"], title: "Butterfly", artist: "SMiLE.dk", genre: "balkan" },
  { id: "Yn-oemgzlEU", alts: ["C_ZV6ZRmReU"], title: "Jan Egeland", artist: "Ylvis", genre: "balkan" },
  { id: "klJhWr_FTaE", alts: ["SwtmahfsqPA"], title: "Stonehenge", artist: "Ylvis", genre: "balkan" },
  { id: "z6A2LHGx8_A", alts: ["ATh2tjFAHmg"], title: "High Five", artist: "Sigrid", genre: "balkan" },
  { id: "xzonQoON9eo", alts: [], title: "Don't Kill My Vibe", artist: "Sigrid", genre: "balkan" },

  { id: "Nco_kh8xJDs", alts: ["mOJEcEkR1a8"], title: "Would?", artist: "Alice In Chains", genre: "rock" },
  { id: "TAqZb52sgpU", alts: [], title: "Man in the Box", artist: "Alice In Chains", genre: "rock" },
  { id: "zTuD8k3JvxQ", alts: [], title: "Them Bones", artist: "Alice In Chains", genre: "rock" },
  { id: "CxKWTzr-k6s", alts: ["tkbgtVFlyCQ"], title: "Even Flow", artist: "Pearl Jam", genre: "rock" },
  { id: "lm8oxC24QZc", alts: ["cl4cLEToPfc"], title: "Society", artist: "Eddie Vedder", genre: "rock" },
  { id: "CD-E-LDc384", alts: ["87by1DjfxLw"], title: "Enter Sandman", artist: "Metallica", genre: "rock" },
  { id: "Aiay8I5IPB8", alts: ["3UVFLXSkte0"], title: "How You Remind Me", artist: "Nickelback", genre: "rock" },
  { id: "09LTT0xwdfw", alts: ["Ea6JCPUfito"], title: "Down With The Sickness", artist: "Disturbed", genre: "rock" },
  { id: "3mbBbFH9fAg", alts: ["efc7njKAfgo"], title: "Black Hole Sun", artist: "Soundgarden", genre: "rock" },
  { id: "7QU1nvuxaMA", alts: ["iO35Uv8DsJ0"], title: "Like a Stone", artist: "Audioslave", genre: "rock" },

  { id: "ZX-e39HuTUw", alts: ["4Am_yWgWllM"], title: "Rullar Fram", artist: "Fronda", genre: "hiphop" },
  { id: "eKQxYnWwIGc", alts: ["SIdq2QkOYzk"], title: "Dagboken", artist: "QBN Flow", genre: "hiphop" },
  { id: "ciUA2GHN6BA", alts: ["ifpJE71_mkQ"], title: "Mammas Gata", artist: "Promoe ft. Timbuktu", genre: "hiphop" },
  { id: "W_eepOSos88", alts: [], title: "Mister Cool", artist: "Snook", genre: "hiphop" },
  { id: "eXvBjCO19QY", alts: ["M8Wj6-gPY0g"], title: "Changes", artist: "2Pac", genre: "hiphop" },

  { id: "TR7FC-h0Fb8", alts: ["XIgj5HRR87g"], title: "Don't Make Me Get My Main", artist: "Cranius", genre: "gaming" },
  { id: "xcPW4qVMVrc", alts: ["jidHPDAEHCQ"], title: "Big Blue Dress", artist: "Cranius", genre: "gaming" },
  { id: "u_DZmgArjqU", alts: ["-wop47G2qeY"], title: "The Robots", artist: "Kraftwerk", genre: "gaming" },
  { id: "6Rid4pS131M", alts: [], title: "Ulduar", artist: "Cranius", genre: "gaming" }
];

export const DEFAULT_CHANNELS = [
  { id: "nymo", name: "Nyhetsmorgon", sub: "TV4 • Morgon & intervjuer", query: "Nyhetsmorgon TV4", hours: [6, 12], fallbackId: "74dKZdGK-jQ" },
  { id: "efterfem", name: "Efter fem", sub: "TV4 • Aktuellt & gäster", query: "Efter fem TV4", hours: [16, 19], fallbackId: "u2zpX7iVlVc" },
  { id: "tv4nyh", name: "TV4 Nyheterna", sub: "TV4 • Nyheter & Story", query: "TV4 Nyheterna", hours: [12, 23], fallbackId: "Uyu-NAf36N0" },
  { id: "svt", name: "SVT", sub: "SVT • Nyheter & satir", query: "SVT Nyheter", hours: [7, 23], fallbackId: "C3qDiLqnGNw" }
];

export const DEFAULT_WHEEL_PRESETS = [
  {
    id: "dj",
    name: "DJ & Festkaos",
    items: [
      "Välj nästa banger!",
      "Alla skålar!",
      "Spela Sandu Ciorba!",
      "Ge bort 2 poäng",
      "Berätta en sjuk story",
      "Sjung en refräng",
      "Byt plats med någon",
      "Snurra en gång till!"
    ]
  },
  {
    id: "utmaning",
    name: "Snabba Utmaningar",
    items: [
      "Imitera någon i rummet",
      "Håll tal i 15 sek",
      "Visa sista bilden i mobilen",
      "Gissa nästa låt",
      "20 sekunder helt tyst",
      "Välj lagets nya namn"
    ]
  },
  {
    id: "lag",
    name: "Vem börjar?",
    items: [
      "Personen till vänster",
      "Personen till höger",
      "Äldst i rummet",
      "Yngst i rummet",
      "Senast in genom dörren",
      "Värden bestämmer!"
    ]
  }
];

export const DEFAULT_PARTY_DECKS = [
  {
    id: "aldrig",
    name: "Jag har aldrig",
    color: "#f43f5e",
    cards: [
      "Jag har aldrig sjungit karaoke inför okända människor.",
      "Jag har aldrig råkat skicka ett meddelande till fel person som var menat om den personen.",
      "Jag har aldrig stannat uppe hela natten för att spela klart ett spel.",
      "Jag har aldrig låtsats kunna en låttext och bara mumlat i refrängen.",
      "Jag har aldrig somnat på en fest eller hos en kompis i fullt ljus.",
      "Jag har aldrig beställt mat mitt i natten och somnat innan den kom.",
      "Jag har aldrig sagt 'jag är på väg' när jag inte ens lämnat soffan.",
      "Jag har aldrig köpt något helt onödigt på impuls klockan 02 på natten."
    ]
  },
  {
    id: "sannolikt",
    name: "Mest sannolikt",
    color: "#f59e0b",
    cards: [
      "Vem i rummet är mest sannolik att ta över aux-kabeln och köra Balkan-musik kl 03?",
      "Vem i rummet skulle överleva längst i en zombie-apokalyps?",
      "Vem i rummet är mest sannolik att råka boka fel datum på en resa?",
      "Vem i rummet vinner alltid diskussioner — även när de har helt fel?",
      "Vem i rummet skulle klara sig sämst utan Wi-Fi i en helg?",
      "Vem i rummet är mest sannolik att bli viral av misstag?",
      "Vem i rummet kommer alltid 15 minuter sent men har bäst ursäkt?",
      "Vem i rummet har hemligast musiksmak på sin egen spellista?"
    ]
  },
  {
    id: "sanning",
    name: "Sanning & Konsekvens",
    color: "#8b5cf6",
    cards: [
      "SANNING: Vilken är din mest skämmiga guilty pleasure-låt?",
      "KONSEKVENS: Låt gruppen välja nästa låt i BombaOS och spela den på hög volym.",
      "SANNING: Vad är det dyraste du köpt som du knappt använt?",
      "KONSEKVENS: Håll ett 15-sekunders hyllningstal till personen till vänster.",
      "SANNING: Vilken fiktiv värld hade du flyttat till direkt om du fick chansen?",
      "KONSEKVENS: Lägg upp en valfri emoji i närmaste chattgrupp utan förklaring."
    ]
  },
  {
    id: "musik",
    name: "Musik-utmaningen",
    color: "#10b981",
    cards: [
      "Nynna en 90-talsklassiker i 10 sekunder — rummet måste gissa rätt!",
      "Nämn 3 svenska hiphop-artister på 5 sekunder!",
      "Välj en låt som ALLA i rummet kan sjunga med i och köa den i MediaDeck.",
      "Nämn ett rockband från Seattle på 3 sekunder!",
      "Om kvällen vore en film — vilken låt är introt?",
      "Ge 2 poäng till den som kan flest låtar av artisten som spelas just nu."
    ]
  }
];

export const DEFAULT_QUIZZES = [
  {
    id: "bomba_classic",
    title: "BombaOS Stora Kvällsquiz",
    desc: "Blandat med musik, svensk popkultur, gaming och sköna oväntade frågor.",
    questions: [
      {
        q: "Från vilken stad kom grungebands-vågen med Alice In Chains, Pearl Jam och Soundgarden?",
        options: ["Chicago", "Seattle", "Austin", "Boston"],
        answer: 1,
        seconds: 20
      },
      {
        q: "Vilken norsk humor-duo ligger bakom kultlåtarna 'Stonehenge' och 'Jan Egeland'?",
        options: ["Röyksopp", "Ylvis", "A-ha", "Madcon"],
        answer: 1,
        seconds: 20
      },
      {
        q: "Vilken klassisk räddningsinstans i World of Warcraft gav namn åt Cranius låt 'Ulduar'?",
        options: ["Wrath of the Lich King", "Burning Crusade", "Cataclysm", "Classic Vanilla"],
        answer: 0,
        seconds: 20
      },
      {
        q: "Vilken tysk pionjärgrupp släppte klassikern 'The Robots' (Die Roboter) 1978?",
        options: ["Rammstein", "Scorpions", "Kraftwerk", "Scooter"],
        answer: 2,
        seconds: 20
      },
      {
        q: "Vilken svensk hiphop-duo gjorde superhiten 'Mister Cool' 2004?",
        options: ["Looptroop", "Snook", "Petter & Eye N' I", "Ison & Fille"],
        answer: 1,
        seconds: 20
      },
      {
        q: "Vilket år började TV4 sända Nyhetsmorgon för första gången?",
        options: ["1988", "1992", "1996", "2001"],
        answer: 1,
        seconds: 20
      }
    ]
  }
];
