// BombaOS v5.2 — Modular Curated Library (440+ Songs, 10 Genres), 8 Party Decks (250+ Cards), 7 Wheels & 9 Quizzes (260 Questions)

import { EXTRA_LIBRARY } from "./data/music-extra.js";
import { EXTRA_PARTY_CARDS } from "./data/party-extra.js";
import { EXTRA_QUIZ_QUESTIONS, EXTRA_QUIZZES } from "./data/quizzes-extra.js";

export const MOODS = [
  {
    "id": "all",
    "label": "Alla (10 genrer)"
  },
  {
    "id": "party",
    "label": "Fest & Tempo"
  },
  {
    "id": "rock",
    "label": "Rock & Metal"
  },
  {
    "id": "hiphop",
    "label": "Hip Hop"
  },
  {
    "id": "chill",
    "label": "Chill, Svenskt & Kult"
  }
];

export const GENRES = [
  {
    "id": "balkan",
    "name": "Balkan & Party",
    "mood": "party",
    "sub": "Sandu Ciorba, Shantel, Goran Bregovic, Florin Salam, Ylvis, Little Big",
    "color": "#f59e0b",
    "cover": "./assets/card-balkan.webp",
    "thumbId": "H1wfARfDY4s"
  },
  {
    "id": "rock",
    "name": "Grunge & Alt-Rock",
    "mood": "rock",
    "sub": "Alice In Chains, Pearl Jam, Soundgarden, Nirvana, Tool, Deftones, SOAD",
    "color": "#ef4444",
    "cover": "./assets/card-rock.webp",
    "thumbId": "Nco_kh8xJDs"
  },
  {
    "id": "metal",
    "name": "Metal & Hard Rock",
    "mood": "rock",
    "sub": "Metallica, Disturbed, Black Sabbath, Iron Maiden, Rammstein, Sabaton, In Flames",
    "color": "#dc2626",
    "cover": "./assets/card-rock.webp",
    "thumbId": "CD-E-LDc384"
  },
  {
    "id": "eurodance",
    "name": "Eurodance & Club",
    "mood": "party",
    "sub": "Basshunter, E-Type, Dr. Alban, Scooter, Cascada, Gigi D'Agostino, Prodigy",
    "color": "#ec4899",
    "cover": "./assets/card-party.webp",
    "thumbId": "QzcvRDWgRIE"
  },
  {
    "id": "hiphop",
    "name": "Svensk Hip Hop",
    "mood": "hiphop",
    "sub": "Fronda, QBN Flow, Promoe, Timbuktu, Snook, Looptroop, Latin Kings, Movits!",
    "color": "#10b981",
    "cover": "./assets/card-hiphop.webp",
    "thumbId": "ZX-e39HuTUw"
  },
  {
    "id": "rap",
    "name": "Hip Hop Classics",
    "mood": "hiphop",
    "sub": "2Pac, Dr. Dre, Nas, Biggie, Wu-Tang Clan, Mobb Deep, Eminem, Outkast, MF DOOM",
    "color": "#14b8a6",
    "cover": "./assets/card-hiphop.webp",
    "thumbId": "eXvBjCO19QY"
  },
  {
    "id": "electronic",
    "name": "Electronic & Synth",
    "mood": "party",
    "sub": "Kraftwerk, Daft Punk, Justice, Kavinsky, Carpenter Brut, Eric Prydz, Avicii",
    "color": "#06b6d4",
    "cover": "./assets/card-gaming.webp",
    "thumbId": "u_DZmgArjqU"
  },
  {
    "id": "svenskt",
    "name": "Svenska Klassiker",
    "mood": "chill",
    "sub": "Kent, Håkan Hellström, Ebba Grön, Cornelis, Veronica Maggio, Robyn, The Hives",
    "color": "#38bdf8",
    "cover": "./assets/card-tv.webp",
    "thumbId": ""
  },
  {
    "id": "chill",
    "name": "Chill, Blues & Focus",
    "mood": "chill",
    "sub": "Pink Floyd, Dire Straits, Fleetwood Mac, Johnny Cash, Radiohead, Khruangbin",
    "color": "#eab308",
    "cover": "./assets/wallpaper-obsidian.webp",
    "thumbId": ""
  },
  {
    "id": "gaming",
    "name": "Gaming & Soundtracks",
    "mood": "chill",
    "sub": "Cranius, WoW OST, Diablo II, DOOM, Skyrim, Witcher 3, Cyberpunk, Hans Zimmer",
    "color": "#8b5cf6",
    "cover": "./assets/card-gaming.webp",
    "thumbId": "TR7FC-h0Fb8"
  }
];

const BASE_LIBRARY = [
  {
    "id": "H1wfARfDY4s",
    "alts": [
      "Fj3C_mt7o0U"
    ],
    "title": "Dalibomba",
    "artist": "Sandu Ciorba",
    "genre": "balkan"
  },
  {
    "id": "3KmNKZJ-dOI",
    "alts": [
      "l6j8JSYpr_k"
    ],
    "title": "Pe Cimpoi",
    "artist": "Sandu Ciorba",
    "genre": "balkan"
  },
  {
    "id": "VB4NExi5uXs",
    "alts": [
      "NGDSWOhPRQI"
    ],
    "title": "Papu",
    "artist": "Sandu Ciorba",
    "genre": "balkan"
  },
  {
    "id": "A3g-lPWvXDI",
    "alts": [],
    "title": "Ia d-aici ca n-ai servici",
    "artist": "Sandu Ciorba",
    "genre": "balkan"
  },
  {
    "id": "QzcvRDWgRIE",
    "alts": [
      "cb9t_MJdK9Q"
    ],
    "title": "Butterfly",
    "artist": "SMiLE.dk",
    "genre": "balkan"
  },
  {
    "id": "Yn-oemgzlEU",
    "alts": [
      "C_ZV6ZRmReU"
    ],
    "title": "Jan Egeland",
    "artist": "Ylvis",
    "genre": "balkan"
  },
  {
    "id": "klJhWr_FTaE",
    "alts": [
      "SwtmahfsqPA"
    ],
    "title": "Stonehenge",
    "artist": "Ylvis",
    "genre": "balkan"
  },
  {
    "id": "z6A2LHGx8_A",
    "alts": [
      "ATh2tjFAHmg"
    ],
    "title": "High Five",
    "artist": "Sigrid",
    "genre": "balkan"
  },
  {
    "id": "xzonQoON9eo",
    "alts": [],
    "title": "Don't Kill My Vibe",
    "artist": "Sigrid",
    "genre": "balkan"
  },
  {
    "id": "Nco_kh8xJDs",
    "alts": [
      "mOJEcEkR1a8"
    ],
    "title": "Would?",
    "artist": "Alice In Chains",
    "genre": "rock"
  },
  {
    "id": "TAqZb52sgpU",
    "alts": [],
    "title": "Man in the Box",
    "artist": "Alice In Chains",
    "genre": "rock"
  },
  {
    "id": "zTuD8k3JvxQ",
    "alts": [],
    "title": "Them Bones",
    "artist": "Alice In Chains",
    "genre": "rock"
  },
  {
    "id": "CxKWTzr-k6s",
    "alts": [
      "tkbgtVFlyCQ"
    ],
    "title": "Even Flow",
    "artist": "Pearl Jam",
    "genre": "rock"
  },
  {
    "id": "lm8oxC24QZc",
    "alts": [
      "cl4cLEToPfc"
    ],
    "title": "Society",
    "artist": "Eddie Vedder",
    "genre": "rock"
  },
  {
    "id": "CD-E-LDc384",
    "alts": [
      "87by1DjfxLw"
    ],
    "title": "Enter Sandman",
    "artist": "Metallica",
    "genre": "metal"
  },
  {
    "id": "Aiay8I5IPB8",
    "alts": [
      "3UVFLXSkte0"
    ],
    "title": "How You Remind Me",
    "artist": "Nickelback",
    "genre": "rock"
  },
  {
    "id": "09LTT0xwdfw",
    "alts": [
      "Ea6JCPUfito"
    ],
    "title": "Down With The Sickness",
    "artist": "Disturbed",
    "genre": "metal"
  },
  {
    "id": "3mbBbFH9fAg",
    "alts": [
      "efc7njKAfgo"
    ],
    "title": "Black Hole Sun",
    "artist": "Soundgarden",
    "genre": "rock"
  },
  {
    "id": "7QU1nvuxaMA",
    "alts": [
      "iO35Uv8DsJ0"
    ],
    "title": "Like a Stone",
    "artist": "Audioslave",
    "genre": "rock"
  },
  {
    "id": "ZX-e39HuTUw",
    "alts": [
      "4Am_yWgWllM"
    ],
    "title": "Rullar Fram",
    "artist": "Fronda",
    "genre": "hiphop"
  },
  {
    "id": "eKQxYnWwIGc",
    "alts": [
      "SIdq2QkOYzk"
    ],
    "title": "Dagboken",
    "artist": "QBN Flow",
    "genre": "hiphop"
  },
  {
    "id": "ciUA2GHN6BA",
    "alts": [
      "ifpJE71_mkQ"
    ],
    "title": "Mammas Gata",
    "artist": "Promoe ft. Timbuktu",
    "genre": "hiphop"
  },
  {
    "id": "W_eepOSos88",
    "alts": [],
    "title": "Mister Cool",
    "artist": "Snook",
    "genre": "hiphop"
  },
  {
    "id": "eXvBjCO19QY",
    "alts": [
      "M8Wj6-gPY0g"
    ],
    "title": "Changes",
    "artist": "2Pac",
    "genre": "hiphop"
  },
  {
    "id": "TR7FC-h0Fb8",
    "alts": [
      "XIgj5HRR87g"
    ],
    "title": "Don't Make Me Get My Main",
    "artist": "Cranius",
    "genre": "gaming"
  },
  {
    "id": "xcPW4qVMVrc",
    "alts": [
      "jidHPDAEHCQ"
    ],
    "title": "Big Blue Dress",
    "artist": "Cranius",
    "genre": "gaming"
  },
  {
    "id": "u_DZmgArjqU",
    "alts": [
      "-wop47G2qeY"
    ],
    "title": "The Robots",
    "artist": "Kraftwerk",
    "genre": "electronic"
  },
  {
    "id": "6Rid4pS131M",
    "alts": [],
    "title": "Ulduar",
    "artist": "Cranius",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Nutshell",
    "artist": "Alice In Chains",
    "album": "Jar of Flies",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Rooster",
    "artist": "Alice In Chains",
    "album": "Dirt",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Down in a Hole",
    "artist": "Alice In Chains",
    "album": "Dirt",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Black",
    "artist": "Pearl Jam",
    "album": "Ten",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Alive",
    "artist": "Pearl Jam",
    "album": "Ten",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Jeremy",
    "artist": "Pearl Jam",
    "album": "Ten",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Spoonman",
    "artist": "Soundgarden",
    "album": "Superunknown",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Fell On Black Days",
    "artist": "Soundgarden",
    "album": "Superunknown",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Show Me How to Live",
    "artist": "Audioslave",
    "album": "Audioslave",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Cochise",
    "artist": "Audioslave",
    "album": "Audioslave",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Hunger Strike",
    "artist": "Temple of the Dog",
    "album": "Temple of the Dog",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Plush",
    "artist": "Stone Temple Pilots",
    "album": "Core",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Interstate Love Song",
    "artist": "Stone Temple Pilots",
    "album": "Purple",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Master of Puppets",
    "artist": "Metallica",
    "album": "Master of Puppets",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "One",
    "artist": "Metallica",
    "album": "...And Justice for All",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Fade to Black",
    "artist": "Metallica",
    "album": "Ride the Lightning",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Stricken",
    "artist": "Disturbed",
    "album": "Ten Thousand Fists",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Stupify",
    "artist": "Disturbed",
    "album": "The Sickness",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Alla vill till himmelen men ingen vill dö",
    "artist": "Timbuktu",
    "album": "Alla vill till himmelen men ingen vill dö",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "The Botten Is Nådd",
    "artist": "Timbuktu",
    "album": "The Botten Is Nådd",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "These Walls Don't Lie",
    "artist": "Promoe",
    "album": "The Long Distance Runner",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Svennebanan",
    "artist": "Promoe",
    "album": "Kråksången",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Längst fram i taxin",
    "artist": "Snook",
    "album": "Vi vet inte vart vi ska men vi ska komma dit",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Såpbubblor",
    "artist": "Snook",
    "album": "Vi vet inte vart vi ska men vi ska komma dit",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Bomfalleralla",
    "artist": "Afasi & Filthy",
    "album": "Fläcken",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Mikrofonkåt",
    "artist": "Petter",
    "album": "Mitt sjätte sinne",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Vinden har vänt",
    "artist": "Petter",
    "album": "Mitt sjätte sinne",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Ambitionz Az a Ridah",
    "artist": "2Pac",
    "album": "All Eyez on Me",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "California Love",
    "artist": "2Pac",
    "album": "All Eyez on Me",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Keep Ya Head Up",
    "artist": "2Pac",
    "album": "Strictly 4 My N.I.G.G.A.Z.",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Still D.R.E.",
    "artist": "Dr. Dre",
    "album": "2001",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Disko Partizani",
    "artist": "Shantel",
    "album": "Disko Partizani",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Bucovina",
    "artist": "Shantel",
    "album": "Disko Partizani",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Kalashnikov",
    "artist": "Goran Bregovic",
    "album": "Underground",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Bubamara",
    "artist": "Goran Bregovic",
    "album": "Black Cat White Cat",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Gas Gas",
    "artist": "Goran Bregovic",
    "album": "Alkohol",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "No Escape (from Balkan)",
    "artist": "Dubioza Kolektiv",
    "album": "Happy Machine",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Mahalageasca",
    "artist": "Mahala Rai Banda",
    "album": "Mahala Rai Banda",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Dragostea Din Tei",
    "artist": "O-Zone",
    "album": "DiscO-Zone",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Strangers",
    "artist": "Sigrid",
    "album": "Sucker Punch",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Massachusetts",
    "artist": "Ylvis",
    "album": "Ylvis",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "The Fox (What Does the Fox Say?)",
    "artist": "Ylvis",
    "album": "Ylvis",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Autobahn",
    "artist": "Kraftwerk",
    "album": "Autobahn",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Computer Love",
    "artist": "Kraftwerk",
    "album": "Computer World",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Das Model",
    "artist": "Kraftwerk",
    "album": "The Man-Machine",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Trans-Europe Express",
    "artist": "Kraftwerk",
    "album": "Trans-Europe Express",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Blue Monday",
    "artist": "New Order",
    "album": "Substance",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Sandstorm",
    "artist": "Darude",
    "album": "Before the Storm",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Insomnia",
    "artist": "Faithless",
    "album": "Reverence",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Arthas My Son",
    "artist": "World of Warcraft",
    "album": "Wrath of the Lich King OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Invincible",
    "artist": "World of Warcraft",
    "album": "Wrath of the Lich King OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Grizzly Hills",
    "artist": "World of Warcraft",
    "album": "Wrath of the Lich King OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Tristram",
    "artist": "Diablo II",
    "album": "Diablo II OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Hard Like Heroic",
    "artist": "Nyhm",
    "album": "WoW Machinima",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Live to Win",
    "artist": "Paul Stanley",
    "album": "Live to Win",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Smells Like Teen Spirit",
    "artist": "Nirvana",
    "album": "Nevermind",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Heart-Shaped Box",
    "artist": "Nirvana",
    "album": "In Utero",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Come As You Are",
    "artist": "Nirvana",
    "album": "Nevermind",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Everlong",
    "artist": "Foo Fighters",
    "album": "The Colour and the Shape",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "The Pretender",
    "artist": "Foo Fighters",
    "album": "Echoes Silence Patience & Grace",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "1979",
    "artist": "The Smashing Pumpkins",
    "album": "Mellon Collie and the Infinite Sadness",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Bullet with Butterfly Wings",
    "artist": "The Smashing Pumpkins",
    "album": "Mellon Collie and the Infinite Sadness",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Killing in the Name",
    "artist": "Rage Against the Machine",
    "album": "Rage Against the Machine",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Bulls on Parade",
    "artist": "Rage Against the Machine",
    "album": "Evil Empire",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Schism",
    "artist": "Tool",
    "album": "Lateralus",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Sober",
    "artist": "Tool",
    "album": "Undertow",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Forty Six & 2",
    "artist": "Tool",
    "album": "AEnima",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "My Own Summer (Shove It)",
    "artist": "Deftones",
    "album": "Around the Fur",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Change (In the House of Flies)",
    "artist": "Deftones",
    "album": "White Pony",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Chop Suey!",
    "artist": "System of a Down",
    "album": "Toxicity",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Toxicity",
    "artist": "System of a Down",
    "album": "Toxicity",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Aerials",
    "artist": "System of a Down",
    "album": "Toxicity",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Freak on a Leash",
    "artist": "Korn",
    "album": "Follow the Leader",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Drive",
    "artist": "Incubus",
    "album": "Make Yourself",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Tomorrow",
    "artist": "Silverchair",
    "album": "Frogstomp",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Glycerine",
    "artist": "Bush",
    "album": "Sixteen Stone",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Epic",
    "artist": "Faith No More",
    "album": "The Real Thing",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "No One Knows",
    "artist": "Queens of the Stone Age",
    "album": "Songs for the Deaf",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Closer",
    "artist": "Nine Inch Nails",
    "album": "The Downward Spiral",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Hurt",
    "artist": "Nine Inch Nails",
    "album": "The Downward Spiral",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "In the End",
    "artist": "Linkin Park",
    "album": "Hybrid Theory",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Numb",
    "artist": "Linkin Park",
    "album": "Meteora",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Duality",
    "artist": "Slipknot",
    "album": "Vol. 3: (The Subliminal Verses)",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Outshined",
    "artist": "Soundgarden",
    "album": "Badmotorfinger",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "River of Deceit",
    "artist": "Mad Season",
    "album": "Above",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Paranoid",
    "artist": "Black Sabbath",
    "album": "Paranoid",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "War Pigs",
    "artist": "Black Sabbath",
    "album": "Paranoid",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "The Trooper",
    "artist": "Iron Maiden",
    "album": "Piece of Mind",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Fear of the Dark",
    "artist": "Iron Maiden",
    "album": "Fear of the Dark",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Painkiller",
    "artist": "Judas Priest",
    "album": "Painkiller",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Symphony of Destruction",
    "artist": "Megadeth",
    "album": "Countdown to Extinction",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Walk",
    "artist": "Pantera",
    "album": "Vulgar Display of Power",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Cowboys from Hell",
    "artist": "Pantera",
    "album": "Cowboys from Hell",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Raining Blood",
    "artist": "Slayer",
    "album": "Reign in Blood",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Thunderstruck",
    "artist": "AC/DC",
    "album": "The Razors Edge",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Back in Black",
    "artist": "AC/DC",
    "album": "Back in Black",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Welcome to the Jungle",
    "artist": "Guns N' Roses",
    "album": "Appetite for Destruction",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Kashmir",
    "artist": "Led Zeppelin",
    "album": "Physical Graffiti",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Smoke on the Water",
    "artist": "Deep Purple",
    "album": "Machine Head",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Ace of Spades",
    "artist": "Motörhead",
    "album": "Ace of Spades",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Crazy Train",
    "artist": "Ozzy Osbourne",
    "album": "Blizzard of Ozz",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Du Hast",
    "artist": "Rammstein",
    "album": "Sehnsucht",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Sonne",
    "artist": "Rammstein",
    "album": "Mutter",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Deutschland",
    "artist": "Rammstein",
    "album": "Rammstein",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Primo Victoria",
    "artist": "Sabaton",
    "album": "Primo Victoria",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Carolus Rex",
    "artist": "Sabaton",
    "album": "Carolus Rex",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Only for the Weak",
    "artist": "In Flames",
    "album": "Clayman",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Cloud Connected",
    "artist": "In Flames",
    "album": "Reroute to Remain",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Square Hammer",
    "artist": "Ghost",
    "album": "Popestar",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Twilight of the Thunder God",
    "artist": "Amon Amarth",
    "album": "Twilight of the Thunder God",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Zilele Mele",
    "artist": "Sandu Ciorba",
    "album": "Manele Classics",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Lume Lume",
    "artist": "Sandu Ciorba",
    "album": "Manele Classics",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Bomba Bombelor",
    "artist": "Sandu Ciorba",
    "album": "Manele Classics",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Saint Tropez",
    "artist": "Florin Salam",
    "album": "Saint Tropez",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Zana Zanelor",
    "artist": "Florin Salam",
    "album": "Hits",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Gigolo",
    "artist": "Nicolae Guta",
    "album": "Hits",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Disko Dzumbus",
    "artist": "Boban Markovic Orkestar",
    "album": "Disko Dzumbus",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Asfalt Tango",
    "artist": "Fanfare Ciocarlia",
    "album": "Baro Biao",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Iag Bari",
    "artist": "Fanfare Ciocarlia",
    "album": "Iag Bari",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Hermetico",
    "artist": "Balkan Beat Box",
    "album": "Nu Med",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Bulgarian Chicks",
    "artist": "Balkan Beat Box",
    "album": "Balkan Beat Box",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Unza Unza Time",
    "artist": "Emir Kusturica & The No Smoking Orchestra",
    "album": "Unza Unza Time",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Pit Bull Terrier",
    "artist": "Emir Kusturica & The No Smoking Orchestra",
    "album": "Black Cat White Cat",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Italiana",
    "artist": "Severina",
    "album": "Dobrodosao u klub",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Brad Pitt",
    "artist": "Severina",
    "album": "Dobrodosao u klub",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Mile Voli Disko",
    "artist": "Lepa Brena",
    "album": "Mile Voli Disko",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Perspektiva",
    "artist": "S.A.R.S.",
    "album": "Perspektiva",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Lutka",
    "artist": "S.A.R.S.",
    "album": "Kuca casti",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Hir Aj Kam Hir Aj Go",
    "artist": "Magnifico",
    "album": "Export Import",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Start Wearing Purple",
    "artist": "Gogol Bordello",
    "album": "Gypsy Punks",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Wonderlust King",
    "artist": "Gogol Bordello",
    "album": "Super Taranta!",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Energia",
    "artist": "Russkaja",
    "album": "Energia!",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Skibidi",
    "artist": "Little Big",
    "album": "Antipositive Pt. 2",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Uno",
    "artist": "Little Big",
    "album": "Uno",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Espresso Macchiato",
    "artist": "Tommy Cash",
    "album": "Espresso Macchiato",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Boten Anna",
    "artist": "Basshunter",
    "album": "LOL",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Vi sitter i Ventrilo och spelar DotA",
    "artist": "Basshunter",
    "album": "LOL",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "This Is the Way",
    "artist": "E-Type",
    "album": "Made in Sweden",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Set the World on Fire",
    "artist": "E-Type",
    "album": "Made in Sweden",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Angels Crying",
    "artist": "E-Type",
    "album": "Last Man Standing",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "It's My Life",
    "artist": "Dr. Alban",
    "album": "One Love",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Sing Hallelujah!",
    "artist": "Dr. Alban",
    "album": "One Love",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "All That She Wants",
    "artist": "Ace of Base",
    "album": "Happy Nation",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Ding Dong Song",
    "artist": "Günther",
    "album": "Pleasureman",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Everytime We Touch",
    "artist": "Cascada",
    "album": "Everytime We Touch",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Hyper Hyper",
    "artist": "Scooter",
    "album": "...and the Beat Goes On!",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "How Much Is the Fish?",
    "artist": "Scooter",
    "album": "No Time to Chill",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Maria (I Like It Loud)",
    "artist": "Scooter",
    "album": "The Stadium Techno Experience",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Boom Boom Boom Boom!!",
    "artist": "Vengaboys",
    "album": "The Party Album",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "What Is Love",
    "artist": "Haddaway",
    "album": "The Album",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Rhythm Is a Dancer",
    "artist": "Snap!",
    "album": "The Madman's Return",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Mr. Vain",
    "artist": "Culture Beat",
    "album": "Serenity",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Blue (Da Ba Dee)",
    "artist": "Eiffel 65",
    "album": "Europop",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "L'Amour Toujours",
    "artist": "Gigi D'Agostino",
    "album": "L'Amour Toujours",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Barbie Girl",
    "artist": "Aqua",
    "album": "Aquarium",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "9 PM (Till I Come)",
    "artist": "ATB",
    "album": "Movin' Melodies",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Better Off Alone",
    "artist": "Alice Deejay",
    "album": "Who Needs Guitars Anyway?",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Ecuador",
    "artist": "Sash!",
    "album": "It's My Life",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Children",
    "artist": "Robert Miles",
    "album": "Dreamland",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Firestarter",
    "artist": "The Prodigy",
    "album": "The Fat of the Land",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Long Arm of the Law",
    "artist": "Looptroop",
    "album": "Modern Day City Symphony",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Don't Hate the Player",
    "artist": "Looptroop",
    "album": "The Struggle Continues",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Snubben trodde han var cool",
    "artist": "The Latin Kings",
    "album": "Välkommen till förorten",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Svennebanan Remix",
    "artist": "The Latin Kings",
    "album": "Singel",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Mina områden",
    "artist": "Kartellen",
    "album": "Ånger & kamp",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Själen av en vän",
    "artist": "Ken Ring",
    "album": "25 år",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Mina drömmar",
    "artist": "Ken Ring",
    "album": "Vägen tillbaka",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Mina skor",
    "artist": "Fattaru",
    "album": "Jordnära",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Fel del av gården",
    "artist": "Movits!",
    "album": "Äppelknyckarjazz",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Äppelknyckarjazz",
    "artist": "Movits!",
    "album": "Äppelknyckarjazz",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Alla som inte dansar",
    "artist": "Maskinen",
    "album": "Boys II Men",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Segertåget",
    "artist": "Maskinen",
    "album": "Boys II Men",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Kärleken väntar",
    "artist": "Mange Schmidt",
    "album": "Hela mitt liv",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Giftig",
    "artist": "Mange Schmidt",
    "album": "Känslan kommer tillbaks",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Helt seriöst",
    "artist": "Kaliffa",
    "album": "Helt seriöst",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Spontanitet",
    "artist": "Kaliffa",
    "album": "Helt seriöst",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Ju mer dom spottar",
    "artist": "Kapten Röd",
    "album": "Fläcken som aldrig går bort",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "1.000.000 nollor",
    "artist": "Kapten Röd",
    "album": "Fläcken som aldrig går bort",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Kärleksbrev",
    "artist": "Ison & Fille",
    "album": "Kärleksbrev",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Stationen",
    "artist": "Ison & Fille",
    "album": "För evigt",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Katten i trakten",
    "artist": "Einár",
    "album": "Första klass",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Trakten min",
    "artist": "Yasin",
    "album": "98.01.11",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Malaika",
    "artist": "Ant Wan",
    "album": "Gåsen",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Hon dansar vidare i livet",
    "artist": "Hov1",
    "album": "Våra snyggaste minnen",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "Vem e du",
    "artist": "Petter",
    "album": "Petter",
    "genre": "hiphop"
  },
  {
    "id": "",
    "alts": [],
    "title": "N.Y. State of Mind",
    "artist": "Nas",
    "album": "Illmatic",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "The World Is Yours",
    "artist": "Nas",
    "album": "Illmatic",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Juicy",
    "artist": "The Notorious B.I.G.",
    "album": "Ready to Die",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Hypnotize",
    "artist": "The Notorious B.I.G.",
    "album": "Life After Death",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "C.R.E.A.M.",
    "artist": "Wu-Tang Clan",
    "album": "Enter the Wu-Tang (36 Chambers)",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Protect Ya Neck",
    "artist": "Wu-Tang Clan",
    "album": "Enter the Wu-Tang (36 Chambers)",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Shook Ones Pt. II",
    "artist": "Mobb Deep",
    "album": "The Infamous",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Gin and Juice",
    "artist": "Snoop Dogg",
    "album": "Doggystyle",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "It Was a Good Day",
    "artist": "Ice Cube",
    "album": "The Predator",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Straight Outta Compton",
    "artist": "N.W.A",
    "album": "Straight Outta Compton",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Lose Yourself",
    "artist": "Eminem",
    "album": "8 Mile OST",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Till I Collapse",
    "artist": "Eminem",
    "album": "The Eminem Show",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Stan",
    "artist": "Eminem",
    "album": "The Marshall Mathers LP",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "In da Club",
    "artist": "50 Cent",
    "album": "Get Rich or Die Tryin'",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Ms. Jackson",
    "artist": "Outkast",
    "album": "Stankonia",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "B.O.B. (Bombs Over Baghdad)",
    "artist": "Outkast",
    "album": "Stankonia",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Insane in the Brain",
    "artist": "Cypress Hill",
    "album": "Black Sunday",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Sabotage",
    "artist": "Beastie Boys",
    "album": "Ill Communication",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "HUMBLE.",
    "artist": "Kendrick Lamar",
    "album": "DAMN.",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "m.A.A.d city",
    "artist": "Kendrick Lamar",
    "album": "good kid m.A.A.d city",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "X Gon' Give It to Ya",
    "artist": "DMX",
    "album": "Cradle 2 the Grave",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Regulate",
    "artist": "Warren G",
    "album": "Regulate...G Funk Era",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Full Clip",
    "artist": "Gang Starr",
    "album": "Full Clip",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Rapp Snitch Knishes",
    "artist": "MF DOOM",
    "album": "MM..FOOD",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Legend Has It",
    "artist": "Run The Jewels",
    "album": "Run the Jewels 3",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Around the World",
    "artist": "Daft Punk",
    "album": "Homework",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "One More Time",
    "artist": "Daft Punk",
    "album": "Discovery",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Harder Better Faster Stronger",
    "artist": "Daft Punk",
    "album": "Discovery",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Veridis Quo",
    "artist": "Daft Punk",
    "album": "Discovery",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Genesis",
    "artist": "Justice",
    "album": "Cross",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "D.A.N.C.E.",
    "artist": "Justice",
    "album": "Cross",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Nightcall",
    "artist": "Kavinsky",
    "album": "OutRun",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Turbo Killer",
    "artist": "Carpenter Brut",
    "album": "Trilogy",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Future Club",
    "artist": "Perturbator",
    "album": "Dangerous Days",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Sunset",
    "artist": "The Midnight",
    "album": "Endless Summer",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Strobe",
    "artist": "deadmau5",
    "album": "For Lack of a Better Name",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Opus",
    "artist": "Eric Prydz",
    "album": "Opus",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Call on Me",
    "artist": "Eric Prydz",
    "album": "Call on Me",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Levels",
    "artist": "Avicii",
    "album": "Levels",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Wake Me Up",
    "artist": "Avicii",
    "album": "True",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Don't You Worry Child",
    "artist": "Swedish House Mafia",
    "album": "Until Now",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Windowlicker",
    "artist": "Aphex Twin",
    "album": "Windowlicker",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Roygbiv",
    "artist": "Boards of Canada",
    "album": "Music Has the Right to Children",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Teardrop",
    "artist": "Massive Attack",
    "album": "Mezzanine",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Angel",
    "artist": "Massive Attack",
    "album": "Mezzanine",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Glory Box",
    "artist": "Portishead",
    "album": "Dummy",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Eple",
    "artist": "Röyksopp",
    "album": "Melody A.M.",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Porcelain",
    "artist": "Moby",
    "album": "Play",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Born Slippy (Nuxx)",
    "artist": "Underworld",
    "album": "Trainspotting OST",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Tarantula",
    "artist": "Pendulum",
    "album": "Hold Your Colour",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Dom andra",
    "artist": "Kent",
    "album": "Vapen & ammunition",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Kärleken väntar",
    "artist": "Kent",
    "album": "Vapen & ammunition",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Utan dina andetag",
    "artist": "Kent",
    "album": "B-sidor 95-00",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Känn ingen sorg för mig Göteborg",
    "artist": "Håkan Hellström",
    "album": "Känn ingen sorg för mig Göteborg",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Kom igen Lena!",
    "artist": "Håkan Hellström",
    "album": "Det är så jag säger det",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "800 grader",
    "artist": "Ebba Grön",
    "album": "Kärlek & uppror",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Staten och kapitalet",
    "artist": "Ebba Grön",
    "album": "Ebba Grön",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Du ska va president",
    "artist": "Imperiet",
    "album": "Blå himlen blues",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Livet är en fest",
    "artist": "Nationalteatern",
    "album": "Livet är en fest",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Somliga går med trasiga skor",
    "artist": "Cornelis Vreeswijk",
    "album": "Tio vackra visor och Personliga Person",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Jag kommer",
    "artist": "Veronica Maggio",
    "album": "Satan i gatan",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Välkommen in",
    "artist": "Veronica Maggio",
    "album": "Satan i gatan",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Dancing on My Own",
    "artist": "Robyn",
    "album": "Body Talk",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Kom ihåg mig",
    "artist": "Lars Winnerbäck",
    "album": "Söndermarken",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Sommartider",
    "artist": "Gyllene Tider",
    "album": "Puls",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "The Look",
    "artist": "Roxette",
    "album": "Look Sharp!",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "The Final Countdown",
    "artist": "Europe",
    "album": "The Final Countdown",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "My Favourite Game",
    "artist": "The Cardigans",
    "album": "Gran Turismo",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Hate to Say I Told You So",
    "artist": "The Hives",
    "album": "Veni Vidi Vicious",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Dance with Somebody",
    "artist": "Mando Diao",
    "album": "Give Me Fire!",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "No Cigar",
    "artist": "Millencolin",
    "album": "Pennybridge Pioneers",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "New Noise",
    "artist": "Refused",
    "album": "The Shape of Punk to Come",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Cobrastyle",
    "artist": "Teddybears",
    "album": "Fresh",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "My Silver Lining",
    "artist": "First Aid Kit",
    "album": "Stay Gold",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Kung för en dag",
    "artist": "Magnus Uggla",
    "album": "Karaoke",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Wish You Were Here",
    "artist": "Pink Floyd",
    "album": "Wish You Were Here",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Comfortably Numb",
    "artist": "Pink Floyd",
    "album": "The Wall",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Time",
    "artist": "Pink Floyd",
    "album": "The Dark Side of the Moon",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Sultans of Swing",
    "artist": "Dire Straits",
    "album": "Dire Straits",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Brothers in Arms",
    "artist": "Dire Straits",
    "album": "Brothers in Arms",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Dreams",
    "artist": "Fleetwood Mac",
    "album": "Rumours",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "The Chain",
    "artist": "Fleetwood Mac",
    "album": "Rumours",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Ring of Fire",
    "artist": "Johnny Cash",
    "album": "Ring of Fire",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Tennessee Whiskey",
    "artist": "Chris Stapleton",
    "album": "Traveller",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Bright Lights",
    "artist": "Gary Clark Jr.",
    "album": "Blak and Blu",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Do It Again",
    "artist": "Steely Dan",
    "album": "Can't Buy a Thrill",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Ain't No Sunshine",
    "artist": "Bill Withers",
    "album": "Just As I Am",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Feeling Good",
    "artist": "Nina Simone",
    "album": "I Put a Spell on You",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Paranoid Android",
    "artist": "Radiohead",
    "album": "OK Computer",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Karma Police",
    "artist": "Radiohead",
    "album": "OK Computer",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Holocene",
    "artist": "Bon Iver",
    "album": "Bon Iver",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Heartbeats",
    "artist": "José González",
    "album": "Veneer",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Time (You and I)",
    "artist": "Khruangbin",
    "album": "Mordechai",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "The Less I Know the Better",
    "artist": "Tame Impala",
    "album": "Currents",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Do I Wanna Know?",
    "artist": "Arctic Monkeys",
    "album": "AM",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Scar Tissue",
    "artist": "Red Hot Chili Peppers",
    "album": "Californication",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Under the Bridge",
    "artist": "Red Hot Chili Peppers",
    "album": "Blood Sugar Sex Magik",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Fade Into You",
    "artist": "Mazzy Star",
    "album": "So Tonight That I Might See",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Hallelujah",
    "artist": "Jeff Buckley",
    "album": "Grace",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "Pink Moon",
    "artist": "Nick Drake",
    "album": "Pink Moon",
    "genre": "chill"
  },
  {
    "id": "",
    "alts": [],
    "title": "BFG Division",
    "artist": "Mick Gordon",
    "album": "DOOM OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "The Only Thing They Fear Is You",
    "artist": "Mick Gordon",
    "album": "DOOM Eternal OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Dragonborn",
    "artist": "Jeremy Soule",
    "album": "The Elder Scrolls V: Skyrim OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Secunda",
    "artist": "Jeremy Soule",
    "album": "The Elder Scrolls V: Skyrim OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Silver for Monsters",
    "artist": "Marcin Przybylowicz",
    "album": "The Witcher 3 OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Kaer Morhen",
    "artist": "Marcin Przybylowicz",
    "album": "The Witcher 3 OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Halo Theme Mjolnir Mix",
    "artist": "Martin O'Donnell",
    "album": "Halo 2 OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Ezio's Family",
    "artist": "Jesper Kyd",
    "album": "Assassin's Creed II OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Sweden",
    "artist": "C418",
    "album": "Minecraft Volume Alpha",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Megalovania",
    "artist": "Toby Fox",
    "album": "Undertale OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "One-Winged Angel",
    "artist": "Nobuo Uematsu",
    "album": "Final Fantasy VII OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Chippin' In",
    "artist": "SAMURAI",
    "album": "Cyberpunk 2077 OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Never Fade Away",
    "artist": "SAMURAI",
    "album": "Cyberpunk 2077 OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Time",
    "artist": "Hans Zimmer",
    "album": "Inception OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Cornfield Chase",
    "artist": "Hans Zimmer",
    "album": "Interstellar OST",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Tribute",
    "artist": "Tenacious D",
    "album": "Tenacious D",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Kickapoo",
    "artist": "Tenacious D",
    "album": "The Pick of Destiny",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Through the Fire and Flames",
    "artist": "DragonForce",
    "album": "Inhuman Rampage",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "I'm on a Boat",
    "artist": "The Lonely Island",
    "album": "Incredibad",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Amish Paradise",
    "artist": "Weird Al Yankovic",
    "album": "Bad Hair Day",
    "genre": "gaming"
  },
  {
    "id": "",
    "alts": [],
    "title": "Danza Kuduro",
    "artist": "Don Omar",
    "album": "Meet the Orphans",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Balkan Express",
    "artist": "Shantel",
    "album": "Balkan Beats",
    "genre": "balkan"
  },
  {
    "id": "",
    "alts": [],
    "title": "Rain When I Die",
    "artist": "Alice In Chains",
    "album": "Dirt",
    "genre": "rock"
  },
  {
    "id": "",
    "alts": [],
    "title": "Blackened",
    "artist": "Metallica",
    "album": "...And Justice for All",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Holy Wars... The Punishment Due",
    "artist": "Megadeth",
    "album": "Rust in Peace",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Hallowed Be Thy Name",
    "artist": "Iron Maiden",
    "album": "The Number of the Beast",
    "genre": "metal"
  },
  {
    "id": "",
    "alts": [],
    "title": "Freed from Desire",
    "artist": "Gala",
    "album": "Come Into My Life",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Be My Lover",
    "artist": "La Bouche",
    "album": "Sweet Dreams",
    "genre": "eurodance"
  },
  {
    "id": "",
    "alts": [],
    "title": "Måndagsbarn",
    "artist": "Veronica Maggio",
    "album": "Måndagsbarn",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Socker",
    "artist": "Kent",
    "album": "Vapen & ammunition",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Här kommer alla känslorna",
    "artist": "Per Gessle",
    "album": "Mazarin",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Gimme! Gimme! Gimme!",
    "artist": "ABBA",
    "album": "Greatest Hits Vol. 2",
    "genre": "svenskt"
  },
  {
    "id": "",
    "alts": [],
    "title": "Nuthin' But a 'G' Thang",
    "artist": "Dr. Dre",
    "album": "The Chronic",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "99 Problems",
    "artist": "Jay-Z",
    "album": "The Black Album",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Work It",
    "artist": "Missy Elliott",
    "album": "Under Construction",
    "genre": "rap"
  },
  {
    "id": "",
    "alts": [],
    "title": "Midnight City",
    "artist": "M83",
    "album": "Hurry Up We're Dreaming",
    "genre": "electronic"
  },
  {
    "id": "",
    "alts": [],
    "title": "Lament of the Highborne",
    "artist": "World of Warcraft",
    "album": "The Burning Crusade OST",
    "genre": "gaming"
  }
];

export const DEFAULT_CHANNELS = [
  {
    "id": "nymo",
    "name": "Nyhetsmorgon",
    "sub": "TV4 • Morgon & intervjuer",
    "query": "Nyhetsmorgon TV4",
    "hours": [
      6,
      12
    ],
    "fallbackId": "74dKZdGK-jQ"
  },
  {
    "id": "efterfem",
    "name": "Efter fem",
    "sub": "TV4 • Aktuellt & gäster",
    "query": "Efter fem TV4",
    "hours": [
      16,
      19
    ],
    "fallbackId": "u2zpX7iVlVc"
  },
  {
    "id": "tv4nyh",
    "name": "TV4 Nyheterna",
    "sub": "TV4 • Nyheter & Story",
    "query": "TV4 Nyheterna",
    "hours": [
      12,
      23
    ],
    "fallbackId": "Uyu-NAf36N0"
  },
  {
    "id": "svt",
    "name": "SVT",
    "sub": "SVT • Nyheter & satir",
    "query": "SVT Nyheter",
    "hours": [
      7,
      23
    ],
    "fallbackId": "C3qDiLqnGNw"
  }
];

export const DEFAULT_WHEEL_PRESETS = [
  {
    "id": "dj",
    "name": "DJ & Festkaos",
    "items": [
      "Välj nästa banger!",
      "Alla skålar!",
      "Spela Sandu Ciorba!",
      "Ge bort 2 poäng",
      "Berätta en sjuk story",
      "Sjung en refräng",
      "Byt plats med någon",
      "Snurra en gång till!",
      "Kör 1 runda Auto-Musikquiz",
      "Höj volymen ett snäpp!"
    ]
  },
  {
    "id": "utmaning",
    "name": "Snabba Utmaningar",
    "items": [
      "Imitera någon i rummet",
      "Håll tal i 15 sek",
      "Visa sista bilden i mobilen",
      "Gissa nästa låt",
      "20 sekunder helt tyst",
      "Välj lagets nya namn",
      "Nynna en 90-talsklassiker",
      "Gör 10 snabba knäböj",
      "Säg 5 länder på 5 sek",
      "Skicka en random emoji"
    ]
  },
  {
    "id": "lag",
    "name": "Vem börjar?",
    "items": [
      "Personen till vänster",
      "Personen till höger",
      "Äldst i rummet",
      "Yngst i rummet",
      "Senast in genom dörren",
      "Värden bestämmer!",
      "Minst batteri på mobilen",
      "Längst i rummet"
    ]
  },
  {
    "id": "genre_spin",
    "name": "Slumpa Musikstil",
    "items": [
      "Balkan & Party",
      "Grunge & Alt-Rock",
      "Metal & Hard Rock",
      "Eurodance & Club",
      "Svensk Hip Hop",
      "Hip Hop Classics",
      "Electronic & Synth",
      "Svenska Klassiker",
      "Chill, Blues & Focus",
      "Gaming & Soundtracks"
    ]
  },
  {
    "id": "straff",
    "name": "Snäll Fest-straff",
    "items": [
      "Fyll på någons glas",
      "Prata med dialekt i 2 min",
      "Ge en ärlig komplimang",
      "Sitt på golvet nästa runda",
      "Bara svara med frågor i 1 min",
      "Välj 1 pinsam låt",
      "Berätta ditt sämsta skämt",
      "Du slipper — peka på någon annan!"
    ]
  },
  {
    "id": "quiz_kat",
    "name": "Slumpa Quiz-kategori",
    "items": [
      "Kvällsquiz (Blandat)",
      "Grunge, Rock & Metal",
      "Svensk Popkultur & TV",
      "Gaming, WoW & E-sport",
      "Balkan & Europa",
      "Film, Serier & Citat",
      "Världen & Geografi",
      "Tech & Internet"
    ]
  },
  {
    "id": "kvall",
    "name": "Vad gör vi nu?",
    "items": [
      "1 runda Auto-Musikquiz",
      "5 kort ur Kortleken",
      "10 frågor Klassiskt Quiz",
      "5 Sekunder!-duell",
      "DJ-runda: alla köar 1 låt",
      "Med Andra Ord i 60 sek",
      "Zappa in Svensk TV",
      "Snurra DJ & Festkaos!"
    ]
  }
];

const BASE_PARTY_DECKS = [
  {
    "id": "aldrig",
    "name": "Jag har aldrig",
    "color": "#f43f5e",
    "timer": 0,
    "cards": [
      "Jag har aldrig sjungit karaoke inför okända människor.",
      "Jag har aldrig råkat skicka ett meddelande till fel person som handlade om den personen.",
      "Jag har aldrig stannat uppe hela natten för att spela klart ett spel.",
      "Jag har aldrig låtsats kunna en låttext och bara mumlat i refrängen.",
      "Jag har aldrig somnat på en fest eller hos en kompis i fullt ljus.",
      "Jag har aldrig beställt mat mitt i natten och somnat innan den kom.",
      "Jag har aldrig sagt 'jag är på väg' när jag inte ens lämnat soffan.",
      "Jag har aldrig köpt något helt onödigt på impuls klockan 02 på natten.",
      "Jag har aldrig råkat lajka en 4 år gammal bild när jag stalkat någons profil.",
      "Jag har aldrig låtsats känna igen någon jag absolut inte minns vad hen heter.",
      "Jag har aldrig gått ut genom dörren och glömt både nycklar och plånbok.",
      "Jag har aldrig missat ett tåg eller flyg med mindre än fem minuters marginal.",
      "Jag har aldrig haft en helt orimlig intern debatt med vänner klockan 03 på natten.",
      "Jag har aldrig ringt mig sjukanmäld bara för att spela ett nysläppt spel.",
      "Jag har aldrig ätit något direkt ur kastrullen för att slippa diska.",
      "Jag har aldrig gått in i fel bil eller försökt låsa upp fel ytterdörr.",
      "Jag har aldrig ljugit om att jag sett en känd film eller serie för att hänga med i snacket.",
      "Jag har aldrig tagit över musiken på en fest utan att fråga värden.",
      "Jag har aldrig skrattat så mycket i fel situation att jag fick gå ut ur rummet.",
      "Jag har aldrig tappat mobilen rakt i ansiktet när jag legat i sängen.",
      "Jag har aldrig provat att klippa mitt eget hår med tveksamt resultat.",
      "Jag har aldrig googlat mitt eget namn för att se vad som kommer upp.",
      "Jag har aldrig åkt kollektivt och somnat så djupt att jag vaknade på slutstationen.",
      "Jag har aldrig sagt 'en sista runda bara' och sen spelat i tre timmar till.",
      "Jag har aldrig råkat svara 'tack detsamma' när servitören sagt 'smaklig måltid'."
    ]
  },
  {
    "id": "sannolikt",
    "name": "Mest sannolikt",
    "color": "#f59e0b",
    "timer": 0,
    "cards": [
      "Vem i rummet är mest sannolik att ta över aux-kabeln och köra Balkan-musik kl 03?",
      "Vem i rummet skulle överleva längst i en zombie-apokalyps?",
      "Vem i rummet är mest sannolik att råka boka fel datum på en resa?",
      "Vem i rummet vinner alltid diskussioner — även när de har helt fel?",
      "Vem i rummet skulle klara sig sämst utan Wi-Fi i en helg?",
      "Vem i rummet är mest sannolik att bli viral av misstag?",
      "Vem i rummet kommer alltid 15 minuter sent men har bäst ursäkt?",
      "Vem i rummet har hemligast musiksmak på sin egen spellista?",
      "Vem i rummet är mest sannolik att starta ett spontant sidoprojekt klockan 01 på natten?",
      "Vem i rummet skulle först börja skratta i ett superallvarligt möte?",
      "Vem i rummet är mest sannolik att råka bli kompis med personalen på en restaurang utomlands?",
      "Vem i rummet skulle klara sig längst i en överlevnads-realityserie?",
      "Vem i rummet har flest öppna webbläsarflikar just nu?",
      "Vem i rummet är mest sannolik att spontanboka en resa ikväll?",
      "Vem i rummet är bäst på att hålla ett helt allvarligt pokerface när de ljuger?",
      "Vem i rummet skulle bränna upp 100 000 kr snabbast på kul grejer?",
      "Vem i rummet är mest sannolik att nörda ner sig totalt i en helt slumpmässig hobby?",
      "Vem i rummet är svårast att väcka på morgonen?",
      "Vem i rummet är mest sannolik att tappa bort sin mobil hemma i sin egen lägenhet?",
      "Vem i rummet skulle vinna ett musikquiz i blindo?",
      "Vem i rummet är mest sannolik att dra iväg på en sidouppgift mitt under en utekväll?",
      "Vem i rummet har bäst koll på helt onödig fakta?",
      "Vem i rummet är mest sannolik att bygga något själv i stället för att köpa det färdigt?",
      "Vem i rummet skulle råka spoila slutet på en serie utan att tänka sig för?",
      "Vem i rummet är kvällens riktiga festgeneral?"
    ]
  },
  {
    "id": "sanning",
    "name": "Sanning & Konsekvens",
    "color": "#8b5cf6",
    "timer": 0,
    "cards": [
      "SANNING: Vilken är din mest skämmiga guilty pleasure-låt?",
      "KONSEKVENS: Låt gruppen välja nästa låt i BombaOS och spela den på hög volym.",
      "SANNING: Vad är det dyraste du köpt som du knappt använt?",
      "KONSEKVENS: Håll ett 15-sekunders hyllningstal till personen till vänster.",
      "SANNING: Vilken fiktiv värld hade du flyttat till direkt om du fick chansen?",
      "KONSEKVENS: Lägg upp en valfri emoji i närmaste chattgrupp utan förklaring.",
      "SANNING: Vilket spel har du lagt pinsamt många timmar på?",
      "KONSEKVENS: Nynna valfri refräng tills någon i rummet gissar rätt låt.",
      "SANNING: Vad är det konstigaste du någonsin ätit?",
      "KONSEKVENS: Prata med valfri svensk dialekt fram till din nästa tur.",
      "SANNING: Vilken kändis hade du helst bjudit på middag hemma?",
      "KONSEKVENS: Visa den senaste skärmdumpen i din mobil (om den är rumsren!).",
      "SANNING: Vad är din bästa ursäkt för att ställa in planer du inte orkade med?",
      "KONSEKVENS: Gör din bästa imitation av en känd karaktär eller artist i 10 sekunder.",
      "SANNING: Vilken trend eller modefluga ångrar du mest att du hakade på?",
      "KONSEKVENS: Byt plats med personen mitt emot dig för resten av rundan.",
      "SANNING: Vilken låt har du spelat sönder mest det senaste året?",
      "KONSEKVENS: Skapa ett nytt lagnamn i poängtavlan som alla måste använda resten av kvällen.",
      "SANNING: Vad är något du är oväntat bra på som få vet om?",
      "KONSEKVENS: Sjung första raden på en Eurodance-låt med full inlevelse.",
      "SANNING: Vilken stad i världen skulle du kunna flytta till imorgon?",
      "KONSEKVENS: Låt personen till höger välja en av de 10 genrerna i BombaOS — du måste dansa i 10 sek till första låten.",
      "SANNING: Vad är det mest spontana du någonsin gjort?",
      "KONSEKVENS: Berätta ett pappaskämt — om ingen skrattar förlorar ditt lag 1 poäng!"
    ]
  },
  {
    "id": "musik",
    "name": "Musik-utmaningen",
    "color": "#10b981",
    "timer": 15,
    "cards": [
      "Nynna en 90-talsklassiker i 10 sekunder — rummet måste gissa rätt!",
      "Nämn 3 svenska hiphop-artister på 5 sekunder!",
      "Välj en låt som ALLA i rummet kan sjunga med i och köa den i MediaDeck.",
      "Nämn ett rockband från Seattle på 3 sekunder!",
      "Om kvällen vore en film — vilken låt är introt?",
      "Ge 2 poäng till den som kan flest låtar av artisten som spelas just nu.",
      "Nämn 3 eurodance-låtar från 90-talet eller tidigt 2000-tal!",
      "Vilket band gjorde din allra första favoritlåt någonsin? Köa den!",
      "Säg 4 svenska rock- eller popband innan timern går ut!",
      "Spela 10 sekunder av en låt i Auto-Musikquiz — vinnaren får välja nästa genre!",
      "Vilken är världens bästa bilkörningslåt? Övertyga rummet på 15 sekunder!",
      "Nämn 3 låtar med ett stadsnamn eller land i titeln!",
      "Vilken artist önskar du att du hade fått se live i sin prime?",
      "Välj en låt från 'Balkan & Party' — alla måste gissa vilket land den kommer från!",
      "Nämn 3 soundtracks från tv-spel eller filmer som ger gåshud direkt!",
      "Säg en låttext högt utan melodi — först som gissar rätt låt får 2 poäng!",
      "Nämn 3 låtar från 2000-talet som garanterat fyller ett dansgolv!",
      "Om du bara fick lyssna på ETT album resten av året — vilket väljer du?",
      "Nämn 3 rock- eller metalband från Sverige!",
      "Välj kvällens officiella 'sista låt' och lägg den sist i spelkön!"
    ]
  },
  {
    "id": "pest_kolera",
    "name": "Pest eller Kolera",
    "color": "#06b6d4",
    "timer": 0,
    "cards": [
      "Bara få lyssna på Balkan-musik resten av livet ELLER bara få lyssna på 90-talsgrunge?",
      "Ha obegränsat med pengar men aldrig få lämna Sverige ELLER ha normal lön och få resa gratis vart du vill?",
      "Alltid ha 1% batteri på mobilen (men den dör aldrig) ELLER alltid ha segt 3G-internet?",
      "Aldrig mer få dricka kaffe ELLER aldrig mer få äta pizza?",
      "Kunna teleportera dig men alltid landa 200 meter fel ELLER kunna flyga men bara i gånghastighet?",
      "Bara få spela spel släppta före 2010 ELLER bara få spela mobilspel?",
      "Att alla hör dina tankar i 10 sekunder en gång om dagen ELLER att hela din sökhistorik visas en gång om året?",
      "Bo i en lyxvilla mitt i ödemarken ELLER i en 20 kvm etta mitt i din favoritstad?",
      "Alltid tala i rim på fredagar ELLER alltid behöva viska på måndagar?",
      "Vara bäst i världen på ett enda tv-spel ELLER medelbra på alla sporter som finns?",
      "Aldrig mer kunna se på film/serier ELLER aldrig mer kunna lyssna på musik?",
      "Kunna alla språk i världen flytande ELLER kunna spela alla musikinstrument mästerligt?",
      "Få 10 miljoner kronor idag ELLER spola tillbaka livet 10 år med alla dina nuvarande minnen?",
      "Alltid ha för varm kudde ELLER alltid ha en liten sten i skon du inte kan ta ur?",
      "Bara äta frukostmat resten av livet ELLER bara äta middagsmat?",
      "Att varje gång du kliver in i ett rum spelas din egen introlåt högt ELLER att en berättarröst kommenterar allt du gör?",
      "Aldrig mer behöva sova ELLER aldrig mer behöva äta (men du kan om du vill)?",
      "Leva i World of Warcrafts Azeroth ELLER i Cyberpunk-världen?",
      "Alltid ha vinter och snö ELLER alltid ha 30 grader och sol?",
      "Kunna resa 100 år bakåt i tiden ELLER 100 år framåt i tiden?",
      "Tappa smaksinnet i ett år ELLER tappa luktsinnet i fem år?",
      "Ha en egen personlig kock ELLER en egen privatchaufför?",
      "Veta exakt när du kommer dö ELLER veta exakt hur?",
      "Alltid komma 30 minuter för tidigt till allt ELLER alltid komma 10 minuter för sent?"
    ]
  },
  {
    "id": "hot_takes",
    "name": "Het Debatt",
    "color": "#ef4444",
    "timer": 30,
    "cards": [
      "HÅLL MED ELLER SÄG EMOT: Ananas hör hemma på pizza — utan diskussion.",
      "HÅLL MED ELLER SÄG EMOT: Musik var genuint bättre på 90-talet än idag.",
      "HÅLL MED ELLER SÄG EMOT: World of Warcraft var som allra bäst i Wrath of the Lich King.",
      "HÅLL MED ELLER SÄG EMOT: Kaffe utan mjölk är det enda riktiga sättet att dricka kaffe.",
      "HÅLL MED ELLER SÄG EMOT: En bra serie slår nästan alltid en bra film.",
      "HÅLL MED ELLER SÄG EMOT: Kebabpizza är Sveriges viktigaste kulinariska uppfinning.",
      "HÅLL MED ELLER SÄG EMOT: Mobiltelefoner har gjort konserter sämre.",
      "HÅLL MED ELLER SÄG EMOT: Vinter i Sverige är underskattad — bara folk har riktiga kläder.",
      "HÅLL MED ELLER SÄG EMOT: Eurodance är objektivt den bästa genren efter midnatt.",
      "HÅLL MED ELLER SÄG EMOT: Att se en film hemma med bra ljud slår bio alla dagar i veckan.",
      "HÅLL MED ELLER SÄG EMOT: Remakes av gamla spel borde läggas ner — gör nya spel i stället.",
      "HÅLL MED ELLER SÄG EMOT: Saltlakrits är världens bästa godis och resten av världen har fel.",
      "HÅLL MED ELLER SÄG EMOT: AI kommer skapa roligare och konstigare kultur, inte tråkigare.",
      "HÅLL MED ELLER SÄG EMOT: Människor som svarar på sms inom 3 sekunder är hjältar, inte konstiga.",
      "HÅLL MED ELLER SÄG EMOT: Better Call Saul är minst lika bra som Breaking Bad.",
      "HÅLL MED ELLER SÄG EMOT: Fredagskänslan är bättre än lördagskänslan.",
      "HÅLL MED ELLER SÄG EMOT: Liveversioner av låtar är nästan alltid sämre än studioversionen.",
      "HÅLL MED ELLER SÄG EMOT: Taco-fredag är överreklamerat.",
      "HÅLL MED ELLER SÄG EMOT: Det är helt okej att lämna en fest utan att säga hejdå (Irish goodbye).",
      "HÅLL MED ELLER SÄG EMOT: Man bör aldrig blanda jobb och vänskap."
    ]
  },
  {
    "id": "snabba_5",
    "name": "5 Sekunder!",
    "color": "#ec4899",
    "timer": 5,
    "cards": [
      "Nämn 3 länder på Balkan — NU!",
      "Nämn 3 svenska tv-program — NU!",
      "Nämn 3 rockband från 90-talet — NU!",
      "Nämn 3 saker man hittar i en kyl — NU!",
      "Nämn 3 städer i Östergötland eller Småland — NU!",
      "Nämn 3 tv-spel du spelat över 100 timmar — NU!",
      "Nämn 3 ursäkter för att vara sen — NU!",
      "Nämn 3 svenska rappare — NU!",
      "Nämn 3 pizzor på en vanlig svensk pizzeria — NU!",
      "Nämn 3 bilmärken från Tyskland — NU!",
      "Nämn 3 saker man INTE ska säga på en första dejt — NU!",
      "Nämn 3 ölmärken — NU!",
      "Nämn 3 karaktärer i Game of Thrones eller Breaking Bad — NU!",
      "Nämn 3 svenska ord som utlänningar inte kan uttala — NU!",
      "Nämn 3 grejer du tar med till en öde ö — NU!",
      "Nämn 3 klassiska 90-talsprylar — NU!",
      "Nämn 3 raser eller klasser i World of Warcraft — NU!",
      "Nämn 3 huvudstäder i Europa som börjar på B, P eller S — NU!",
      "Nämn 3 artister med bara ett ord i artistnamnet — NU!",
      "Nämn 3 saker man alltid tappar bort — NU!",
      "Nämn 3 svenska städer som slutar på -köping — NU!",
      "Nämn 3 saker man kan göra utan el — NU!",
      "Nämn 3 skräck- eller actionfilmer — NU!",
      "Nämn 3 låtar du kan refrängen på utantill — NU!"
    ]
  },
  {
    "id": "alias",
    "name": "Med Andra Ord",
    "color": "#38bdf8",
    "timer": 30,
    "cards": [
      "FÖRKLARA UTAN ATT SÄGA ORDET: KEBABPIZZA (Förbjudna ord: pizza, kebab, sås)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: NYHETSMORGON (Förbjudna ord: TV4, morgon, nyheter)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: WORLD OF WARCRAFT (Förbjudna ord: spel, Blizzard, Azeroth)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: FREDAKSKÄNSLA (Förbjudna ord: fredag, helg, jobb)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: TRUMPET (Förbjudna ord: blåsa, instrument, Balkan)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: ELSPARKCYKEL (Förbjudna ord: el, cykel, hjul)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: BASTU (Förbjudna ord: varm, svettas, Finland)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: KARAOKE (Förbjudna ord: sjunga, mikrofon, text)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: VINYLSKIVA (Förbjudna ord: musik, snurra, nål)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: GRILLKVÄLL (Förbjudna ord: kött, kol, sommar)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: WIFI-ROUTER (Förbjudna ord: internet, trådlöst, signal)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: MELODIFESTIVALEN (Förbjudna ord: Eurovision, låt, SVT)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: HEADBANGEA (Förbjudna ord: huvud, metal, rock)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: NACHTKÄK (Förbjudna ord: mat, natt, hungrig)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: LAN-PARTY (Förbjudna ord: dator, spela, kompisar)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: RULLTRÄPPA (Förbjudna ord: trappa, åka, galleria)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: SALTLAKRITS (Förbjudna ord: godis, svart, salt)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: SOFFPOTATIS (Förbjudna ord: soffa, lat, TV)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: FESTPRISSE (Förbjudna ord: fest, dansa, glad)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: CLIFFHANGER (Förbjudna ord: serie, slut, spännande)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: POKERFACE (Förbjudna ord: ansikte, ljuga, kort)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: GUILTY PLEASURE (Förbjudna ord: skämmas, gilla, hemlig)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: ALLSÅNG (Förbjudna ord: sjunga, Skansen, publik)",
      "FÖRKLARA UTAN ATT SÄGA ORDET: BOSSFIGHT (Förbjudna ord: spel, fiende, nivå)"
    ]
  }
];

const BASE_QUIZZES = [
  {
    "id": "bomba_classic",
    "title": "BombaOS Stora Kvällsquiz",
    "category": "Blandat",
    "desc": "15 blandade frågor om musik, svensk kultur, gaming, geografi och oväntade fakta.",
    "questions": [
      {
        "q": "Från vilken stad kom grungebands-vågen med Alice In Chains, Pearl Jam och Soundgarden?",
        "options": [
          "Chicago",
          "Seattle",
          "Austin",
          "Boston"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken norsk humor-duo ligger bakom kultlåtarna 'Stonehenge' och 'Jan Egeland'?",
        "options": [
          "Röyksopp",
          "Ylvis",
          "A-ha",
          "Madcon"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken expansion i World of Warcraft introducerade raiden Ulduar?",
        "options": [
          "Wrath of the Lich King",
          "The Burning Crusade",
          "Cataclysm",
          "Mists of Pandaria"
        ],
        "answer": 0,
        "seconds": 20
      },
      {
        "q": "Vilken tysk pionjärgrupp släppte klassikern 'The Robots' (Die Roboter) 1978?",
        "options": [
          "Rammstein",
          "Scorpions",
          "Kraftwerk",
          "Scooter"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vilken svensk hiphop-duo gjorde superhiten 'Mister Cool' 2004?",
        "options": [
          "Looptroop",
          "Snook",
          "Petter & Eye N' I",
          "Ison & Fille"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket år började TV4 sända Nyhetsmorgon för första gången?",
        "options": [
          "1988",
          "1992",
          "1996",
          "2001"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Från vilket land kommer manele-artisten Sandu Ciorba ('Dalibomba')?",
        "options": [
          "Bulgarien",
          "Serbien",
          "Rumänien",
          "Kroatien"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vilken svensk stad är känd för både SAAB-flygplan och ett av Sveriges största universitet?",
        "options": [
          "Linköping",
          "Karlstad",
          "Örebro",
          "Västerås"
        ],
        "answer": 0,
        "seconds": 20
      },
      {
        "q": "Vilket år släpptes den första iPhonen av Apple?",
        "options": [
          "2005",
          "2006",
          "2007",
          "2008"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vilken kemisk beteckning har grundämnet guld?",
        "options": [
          "Ag",
          "Au",
          "Gd",
          "Go"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken europeisk huvudstad rinner floden Donau INTE igenom?",
        "options": [
          "Wien",
          "Budapest",
          "Belgrad",
          "Prag"
        ],
        "answer": 3,
        "seconds": 20
      },
      {
        "q": "Vilken svensk artist slog världsrekord på Spotify och gick bort 2018?",
        "options": [
          "Eric Prydz",
          "Avicii",
          "Alesso",
          "Basshunter"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Hur många tangenter har ett standardpiano i full storlek?",
        "options": [
          "76",
          "84",
          "88",
          "92"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vilket band skapade låten 'Bohemian Rhapsody'?",
        "options": [
          "Pink Floyd",
          "Queen",
          "Led Zeppelin",
          "The Rolling Stones"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket djur är världens snabbaste på land?",
        "options": [
          "Lejon",
          "Gepard",
          "Struts",
          "Antilop"
        ],
        "answer": 1,
        "seconds": 20
      }
    ]
  },
  {
    "id": "musik_rock_grunge",
    "title": "Grunge, Rock & Metal-quizet",
    "category": "Musik",
    "desc": "15 tunga frågor om 90-talsgrunge, klassisk metal och gitarrhjältar.",
    "questions": [
      {
        "q": "Vad hette Alice In Chains ursprungliga sångare som sjöng på 'Dirt' och 'Jar of Flies'?",
        "options": [
          "Chris Cornell",
          "Layne Staley",
          "Scott Weiland",
          "Mark Lanegan"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket år släpptes både Nirvanas 'Nevermind', Pearl Jams 'Ten' och Metallicas 'Black Album'?",
        "options": [
          "1989",
          "1990",
          "1991",
          "1993"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vilka två band gick samman med Chris Cornell för att bilda supergruppen Audioslave?",
        "options": [
          "Rage Against the Machine",
          "Pearl Jam",
          "Stone Temple Pilots",
          "Tool"
        ],
        "answer": 0,
        "seconds": 20
      },
      {
        "q": "På vilket Alice In Chains-album finns klassikern 'Nutshell'?",
        "options": [
          "Facelift",
          "Dirt",
          "Jar of Flies",
          "Black Gives Way to Blue"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vilken svensk stad är hemstad för melodic death metal-bandet In Flames?",
        "options": [
          "Stockholm",
          "Göteborg",
          "Malmö",
          "Umeå"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vad heter Metallicas trummis?",
        "options": [
          "Dave Lombardo",
          "Lars Ulrich",
          "Nicko McBrain",
          "Danny Carey"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken svensk stad kommer hårdrocksbandet Ghost (Tobias Forge) ursprungligen ifrån?",
        "options": [
          "Linköping",
          "Falun",
          "Uppsala",
          "Gävle"
        ],
        "answer": 0,
        "seconds": 20
      },
      {
        "q": "Från vilken svensk stad kommer power metal-bandet Sabaton?",
        "options": [
          "Borlänge",
          "Falun",
          "Sundsvall",
          "Östersund"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket band ligger bakom debutalbumet 'The Sickness' från år 2000?",
        "options": [
          "Korn",
          "Slipknot",
          "Disturbed",
          "Linkin Park"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vilken supergrupp släppte låten 'Hunger Strike' som hyllning till Andrew Wood?",
        "options": [
          "Mad Season",
          "Temple of the Dog",
          "Velvet Revolver",
          "A Perfect Circle"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket land kommer industrial metal-bandet Rammstein ifrån?",
        "options": [
          "Österrike",
          "Schweiz",
          "Tyskland",
          "Nederländerna"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vilken känd gitarrist i Rage Against the Machine är känd för sina DJ-liknande ljudeffekter?",
        "options": [
          "Slash",
          "Tom Morello",
          "Jerry Cantrell",
          "Adam Jones"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vad heter Iron Maidens ikoniska maskot som syns på nästan alla skivomslag?",
        "options": [
          "Vic Rattlehead",
          "Eddie",
          "Snaggletooth",
          "Murray"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket band släppte låtarna 'Chop Suey!' och 'Toxicity' 2001?",
        "options": [
          "Deftones",
          "System of a Down",
          "Tool",
          "Incubus"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vem är sångare i Pearl Jam?",
        "options": [
          "Eddie Vedder",
          "Billy Corgan",
          "Dave Grohl",
          "Maynard James Keenan"
        ],
        "answer": 0,
        "seconds": 20
      }
    ]
  },
  {
    "id": "svensk_kultur",
    "title": "Svensk Popkultur, Hiphop & TV",
    "category": "Sverige",
    "desc": "15 frågor om svensk hiphop, klassisk rock, 90-talsklubb och svensk TV.",
    "questions": [
      {
        "q": "Vad heter Timbuktu egentligen?",
        "options": [
          "Jason Diakité",
          "Mårten Edh",
          "Oskar Linnros",
          "Petter Alexis Askergren"
        ],
        "answer": 0,
        "seconds": 20
      },
      {
        "q": "Från vilken stad kommer rockbandet Kent?",
        "options": [
          "Västerås",
          "Eskilstuna",
          "Norrköping",
          "Karlstad"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken svensk hiphopgrupp från Västerås består av Promoe, Supreme, Cosmic och Embee?",
        "options": [
          "The Latin Kings",
          "Looptroop",
          "Fattaru",
          "Ison & Fille"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vem sjunger 'Rullar Fram' från 2004?",
        "options": [
          "Fronda",
          "Mange Schmidt",
          "Ken Ring",
          "Petter"
        ],
        "answer": 0,
        "seconds": 20
      },
      {
        "q": "Vilken artist sjöng 'Boten Anna' som egentligen handlade om en IRC-bot?",
        "options": [
          "E-Type",
          "Basshunter",
          "Günther",
          "Dr. Alban"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilka två artister utgjorde duon Snook?",
        "options": [
          "Oskar Linnros & Daniel Adams-Ray",
          "Afasi & Filthy",
          "Ison & Fille",
          "Herbert Munkhammar & Frej Larsson"
        ],
        "answer": 0,
        "seconds": 20
      },
      {
        "q": "Vad heter den svenska staden där Ebba Grön bildades (Rågsved)?",
        "options": [
          "Göteborg",
          "Stockholm",
          "Malmö",
          "Uppsala"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket år vann ABBA Eurovision Song Contest i Brighton med 'Waterloo'?",
        "options": [
          "1972",
          "1974",
          "1976",
          "1978"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken TV4-programledare är ett av Nyhetsmorgons mest kända ansikten sedan länge?",
        "options": [
          "Steffo Törnquist",
          "Filip Hammar",
          "David Hellenius",
          "Kristian Luuk"
        ],
        "answer": 0,
        "seconds": 20
      },
      {
        "q": "Vilken svensk reggae- och hiphopartist från Göteborg gjorde 'Ju mer dom spottar'?",
        "options": [
          "Kaliffa",
          "Kapten Röd",
          "General Knas",
          "Syster Sol"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket svenskt band från Fagersta slog igenom globalt med 'Hate to Say I Told You So'?",
        "options": [
          "Mando Diao",
          "The Hives",
          "The Cardigans",
          "Refused"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vad heter Håkan Hellströms klassiska debutalbum från år 2000?",
        "options": [
          "Det är så jag säger det",
          "Känn ingen sorg för mig Göteborg",
          "Ett kolikbarns bekännelser",
          "2 steg från Paradise"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket år sändes den allra första säsongen av SVT:s 'På spåret'?",
        "options": [
          "1982",
          "1987",
          "1993",
          "1998"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vad heter Veronica Maggios superalbum från 2011 med 'Jag kommer' och 'Välkommen in'?",
        "options": [
          "Och vinnaren är...",
          "Satan i gatan",
          "Handen i fickan fast jag bryr mig",
          "Den första är alltid gratis"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken svensk artist gjorde 90-talshiten 'It's My Life' och var även utbildad tandläkare?",
        "options": [
          "E-Type",
          "Dr. Alban",
          "Martin Eriksson",
          "Pandora"
        ],
        "answer": 1,
        "seconds": 20
      }
    ]
  },
  {
    "id": "gaming_lore",
    "title": "Gaming, WoW & E-sport",
    "category": "Gaming",
    "desc": "15 frågor om World of Warcraft, Counter-Strike, Diablo, Skyrim och gamingkultur.",
    "questions": [
      {
        "q": "Vad heter Lich Kingens riktiga namn innan han blev The Lich King i Warcraft-världen?",
        "options": [
          "Illidan Stormrage",
          "Arthas Menethil",
          "Thrall",
          "Bolvar Fordragon"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken legendarisk stav i Classic WoW kunde skapas av skärvor från Naxxramas?",
        "options": [
          "Thunderfury",
          "Sulfuras",
          "Atiesh, Greatstaff of the Guardian",
          "Shadowmourne"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vilken klassisk Counter-Strike-karta utspelar sig i en ökenstad och är spelets mest spelade?",
        "options": [
          "Inferno",
          "Dust II",
          "Nuke",
          "Overpass"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vad heter staden där äventyret börjar i Diablo II (Act I)?",
        "options": [
          "Lut Gholein",
          "Rogue Encampment",
          "Kurast Docks",
          "Harrogath"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken stad i Northrend fungerar som neutral huvudstad i Wrath of the Lich King?",
        "options": [
          "Shattrath",
          "Dalaran",
          "Orgrimmar",
          "Stormwind"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vem komponerade det ikoniska soundtracket till DOOM (2016) och DOOM Eternal?",
        "options": [
          "Jeremy Soule",
          "Mick Gordon",
          "Jesper Kyd",
          "Martin O'Donnell"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken svensk spelutvecklare skapade Minecraft?",
        "options": [
          "Markus 'Notch' Persson",
          "Josef Fares",
          "Martin Sahlin",
          "Emil Pagliarulo"
        ],
        "answer": 0,
        "seconds": 20
      },
      {
        "q": "Vad heter den fiktiva rockstjärnan som Keanu Reeves spelar i Cyberpunk 2077?",
        "options": [
          "V",
          "Johnny Silverhand",
          "Jackie Welles",
          "Adam Smasher"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "I vilket år släpptes originalversionen av World of Warcraft i USA?",
        "options": [
          "2002",
          "2004",
          "2006",
          "2008"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vad heter huvudpersonen (häxkarlen) i The Witcher-spelen?",
        "options": [
          "Vesemir",
          "Geralt of Rivia",
          "Dandelion",
          "Eredin"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket spel har slagfältet 'Summoner's Rift' och läget 'ARAM'?",
        "options": [
          "Dota 2",
          "League of Legends",
          "Heroes of the Storm",
          "Smite"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken konsol från Nintendo släpptes 2017 som både bärbar och TV-konsol?",
        "options": [
          "Wii U",
          "Nintendo 3DS",
          "Nintendo Switch",
          "GameCube"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vad heter Grand Theft Auto V:s fiktiva storstad baserad på Los Angeles?",
        "options": [
          "Liberty City",
          "Vice City",
          "Los Santos",
          "San Fierro"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vilket företag ligger bakom Steam, Half-Life och Counter-Strike?",
        "options": [
          "Blizzard",
          "Valve",
          "Riot Games",
          "Bethesda"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vad betyder förkortningen 'GG' i onlinespel?",
        "options": [
          "Great Graphics",
          "Good Game",
          "Get Good",
          "Gold Grind"
        ],
        "answer": 1,
        "seconds": 20
      }
    ]
  },
  {
    "id": "balkan_party",
    "title": "Balkan, Europa & Festklassiker",
    "category": "Balkan & Fest",
    "desc": "15 frågor om Balkan, Europa, eurodance och de galnaste festklassikerna.",
    "questions": [
      {
        "q": "Vilken kuststad i Kroatien är världsberömd för sin välbevarade romerska amfiteater (Arena)?",
        "options": [
          "Split",
          "Pula",
          "Zadar",
          "Dubrovnik"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vad heter Albaniens huvudstad?",
        "options": [
          "Durrës",
          "Tirana",
          "Skopje",
          "Pristina"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket band från Moldavien skapade 2000-talets största eurodance-hit 'Dragostea Din Tei'?",
        "options": [
          "O-Zone",
          "SMiLE.dk",
          "Aqua",
          "Vengaboys"
        ],
        "answer": 0,
        "seconds": 20
      },
      {
        "q": "Vad heter den berömda bosnisk-serbiske kompositören bakom 'Kalashnikov' och 'Bubamara'?",
        "options": [
          "Shantel",
          "Goran Bregovic",
          "Boban Markovic",
          "Emir Kusturica"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken traditionell balkansk rätt består av små grillade köttfärsrullar serverade i bröd (somun)?",
        "options": [
          "Burek",
          "Ćevapi",
          "Sarma",
          "Baklava"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken berömd fruktbrännvin är Balkans mest ikoniska skåldryck?",
        "options": [
          "Ouzo",
          "Rakija",
          "Grappa",
          "Akvavit"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Från vilket land kommer bandet Dubioza Kolektiv?",
        "options": [
          "Kroatien",
          "Bosnien och Hercegovina",
          "Serbien",
          "Slovenien"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken tysk stad har berömda nöjes- och krogkvarter som St. Pauli och Eimsbüttel?",
        "options": [
          "Berlin",
          "München",
          "Hamburg",
          "Köln"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vilken italiensk DJ ligger bakom eurodance-hymnen 'L'Amour Toujours'?",
        "options": [
          "Benny Benassi",
          "Gigi D'Agostino",
          "Eiffel 65",
          "Robert Miles"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket språk talas i Rumänien och tillhör samma språkgrupp som italienska och spanska?",
        "options": [
          "Slaviska",
          "Romanska",
          "Germanska",
          "Uraliska"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken tysk rave-grupp skriker 'Hyper Hyper!' och 'How Much Is the Fish?'?",
        "options": [
          "Scooter",
          "Snap!",
          "Culture Beat",
          "Kraftwerk"
        ],
        "answer": 0,
        "seconds": 20
      },
      {
        "q": "Vilken stor balkansk blåsorkesterfestival hålls varje sommar i serbiska Guča?",
        "options": [
          "Exit Festival",
          "Guča Trumpet Festival",
          "Ultra Europe",
          "Sziget"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket land representerade estniske Tommy Cash i Eurovision 2025 med 'Espresso Macchiato'?",
        "options": [
          "Lettland",
          "Finland",
          "Estland",
          "Litauen"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vad heter den världsberömda bron Stari Mosts hemstad i Bosnien och Hercegovina?",
        "options": [
          "Sarajevo",
          "Mostar",
          "Banja Luka",
          "Tuzla"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken norsk popsångerska gjorde succé med 'Don't Kill My Vibe' och 'Strangers'?",
        "options": [
          "Aurora",
          "Sigrid",
          "Astrid S",
          "Dagny"
        ],
        "answer": 1,
        "seconds": 20
      }
    ]
  },
  {
    "id": "film_serier",
    "title": "Film, Serier & Kultcitat",
    "category": "Film & TV",
    "desc": "15 frågor om Breaking Bad, Better Call Saul, Game of Thrones och filmklassiker.",
    "questions": [
      {
        "q": "Vad heter Walter Whites fruktade alter ego i 'Breaking Bad'?",
        "options": [
          "Fring",
          "Heisenberg",
          "Salamanca",
          "Pinkman"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vad heter Saul Goodmans riktiga namn i 'Better Call Saul'?",
        "options": [
          "Jimmy McGill",
          "Howard Hamlin",
          "Chuck Wexler",
          "Mike Ehrmantraut"
        ],
        "answer": 0,
        "seconds": 20
      },
      {
        "q": "I vilken amerikansk stad utspelar sig både Breaking Bad och Better Call Saul?",
        "options": [
          "Phoenix",
          "El Paso",
          "Albuquerque",
          "Tucson"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vad heter snabbmatskedjan som Gus Fring driver som täckmantel?",
        "options": [
          "El Pollo Loco",
          "Los Pollos Hermanos",
          "Hermanos Tacos",
          "Albuquerque Fried"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken ätt i 'Game of Thrones' har mottot 'Winter Is Coming'?",
        "options": [
          "Lannister",
          "Targaryen",
          "Stark",
          "Baratheon"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vem spelar Raymond 'Red' Reddington i kriminalserien 'The Blacklist'?",
        "options": [
          "Bryan Cranston",
          "James Spader",
          "Bob Odenkirk",
          "Nathan Fillion"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vem spelar den äldre nybörjarpolisen John Nolan i 'The Rookie'?",
        "options": [
          "Nathan Fillion",
          "Jensen Ackles",
          "David Boreanaz",
          "Timothy Olyphant"
        ],
        "answer": 0,
        "seconds": 20
      },
      {
        "q": "Vad heter kvinnofängelset där större delen av 'Orange Is the New Black' utspelar sig?",
        "options": [
          "Fox River",
          "Litchfield",
          "Shawshank",
          "Alcatraz"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vem regisserade storfilmerna 'Inception', 'Interstellar' och 'The Dark Knight'?",
        "options": [
          "Denis Villeneuve",
          "Christopher Nolan",
          "Ridley Scott",
          "Quentin Tarantino"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken film innehåller repliken 'I'm gonna make him an offer he can't refuse'?",
        "options": [
          "Scarface",
          "Gudfadern",
          "Maffiabröder",
          "Pulp Fiction"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vad heter det fiktiva rockbandet i filmen 'The Pick of Destiny' med Jack Black?",
        "options": [
          "Spinal Tap",
          "Tenacious D",
          "Steel Dragon",
          "Wyld Stallyns"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "I 'The Matrix' — vilken färg har pillret som Neo tar för att vakna upp i verkligheten?",
        "options": [
          "Blått",
          "Rött",
          "Grönt",
          "Gult"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Hur många drakar kläcker Daenerys Targaryen i slutet av säsong 1 av Game of Thrones?",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vilken film från 1994 har kultscenen med en dans på Jack Rabbit Slim's?",
        "options": [
          "Fight Club",
          "Pulp Fiction",
          "Forrest Gump",
          "Trainspotting"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vad heter advokatbyrån där Kim Wexler och Jimmy McGill inleder sin bana i Better Call Saul?",
        "options": [
          "HHM (Hamlin, Hamlin & McGill)",
          "Davis & Main",
          "Schweikart & Cokely",
          "Pearson Hardman"
        ],
        "answer": 0,
        "seconds": 20
      }
    ]
  },
  {
    "id": "geografi_varlden",
    "title": "Världen, Städer & Galna Fakta",
    "category": "Geografi",
    "desc": "15 frågor om länder, flaggor, rekord och geografi från hela världen.",
    "questions": [
      {
        "q": "Vilket är världens minsta självständiga land till ytan?",
        "options": [
          "Monaco",
          "San Marino",
          "Vatikanstaten",
          "Liechtenstein"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vilken kanton i Schweiz ligger vid Zürichsjön där staden Lachen ligger?",
        "options": [
          "Schwyz",
          "Zug",
          "Bern",
          "Wallis"
        ],
        "answer": 0,
        "seconds": 20
      },
      {
        "q": "Vilken av följande städer ligger längst NORRUT?",
        "options": [
          "Stockholm",
          "Oslo",
          "Helsingfors",
          "Reykjavik"
        ],
        "answer": 3,
        "seconds": 20
      },
      {
        "q": "Hur många länder gränsar Schweiz till?",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vilket land har flest öar i hela världen?",
        "options": [
          "Indonesien",
          "Filippinerna",
          "Sverige",
          "Japan"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vad heter Sveriges näst största sjö efter Vänern?",
        "options": [
          "Mälaren",
          "Vättern",
          "Hjälmaren",
          "Storsjön"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken berömd mässa hålls varje år i Barcelona för mobil- och telekombranschen?",
        "options": [
          "CES",
          "MWC (Mobile World Congress)",
          "IFA",
          "Gamescom"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket land är världens enda som täcker en hel kontinent?",
        "options": [
          "Brasilien",
          "Australien",
          "Kanada",
          "Indien"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken storstad sträcker sig över både Europa och Asien på var sin sida om Bosporen?",
        "options": [
          "Aten",
          "Ankara",
          "Istanbul",
          "Izmir"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vad heter den högsta bergstoppen i Sverige?",
        "options": [
          "Sarektjåkkå",
          "Kebnekaise",
          "Åreskutan",
          "Helags"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket hav skiljer Italien från Kroatien och Albanien?",
        "options": [
          "Egeiska havet",
          "Adriatiska havet",
          "Tyrrenska havet",
          "Svarta havet"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket land tillhör ögruppen och spelstaden Macau som särskild administrativ region?",
        "options": [
          "Portugal",
          "Kina",
          "Japan",
          "Vietnam"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vad heter Danmarks näst största stad?",
        "options": [
          "Odense",
          "Aarhus",
          "Aalborg",
          "Malmö"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken öken är världens största varma öken?",
        "options": [
          "Gobi",
          "Sahara",
          "Kalahari",
          "Arabiska öknen"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket europeiskt land har flest vulkaner (inklusive Etna och Vesuvius)?",
        "options": [
          "Grekland",
          "Spanien",
          "Italien",
          "Portugal"
        ],
        "answer": 2,
        "seconds": 20
      }
    ]
  },
  {
    "id": "tech_vetenskap",
    "title": "Tech, Internet & Framtid",
    "category": "Tech",
    "desc": "15 frågor om programmering, nätverk, mobilhistoria och vetenskap.",
    "questions": [
      {
        "q": "Vad står förkortningen 'SMS' för?",
        "options": [
          "Simple Mail Standard",
          "Short Message Service",
          "Signal Mobile System",
          "Smart Messaging Sync"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket år skickades världens allra första SMS ('Merry Christmas')?",
        "options": [
          "1989",
          "1992",
          "1995",
          "1998"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket programmeringsspråk skapades hos Google av bland andra Rob Pike och Ken Thompson?",
        "options": [
          "Rust",
          "Go (Golang)",
          "Kotlin",
          "Swift"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vad betyder HTTP-statuskoden 404?",
        "options": [
          "Server Error",
          "Not Found",
          "Unauthorized",
          "Too Many Requests"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilket djur är maskot för operativsystemet Linux?",
        "options": [
          "En räv",
          "En pingvin (Tux)",
          "En bäver",
          "En uggla"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken standardport använder krypterad webbtrafik (HTTPS)?",
        "options": [
          "22",
          "80",
          "443",
          "8080"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vad är den maxlängd på tecken som ett klassiskt GSM-7 SMS rymmer i en enda del?",
        "options": [
          "120",
          "140",
          "160",
          "256"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vilket företag skapade databasen SQLite — världens mest spridda databas?",
        "options": [
          "Oracle",
          "D. Richard Hipp (öppen källkod)",
          "Microsoft",
          "Meta"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken svensk uppfinning ligger bakom korthållsradion Bluetooths namn?",
        "options": [
          "Vikingakungen Harald Blåtand",
          "En svensk tandläkare",
          "En stad i Skåne",
          "Ett berg i Norge"
        ],
        "answer": 0,
        "seconds": 20
      },
      {
        "q": "Hur många bitar går det på en byte?",
        "options": [
          "4",
          "8",
          "16",
          "32"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vad heter den kända filosofisamlingen om enkel, tydlig kod i Python ('PEP 20')?",
        "options": [
          "The Art of Python",
          "The Zen of Python",
          "Clean Python",
          "The Python Way"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken planet i vårt solsystem har flest kända månar?",
        "options": [
          "Jupiter",
          "Saturnus",
          "Uranus",
          "Mars"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken hastighet har ljuset i vakuum (ungefär)?",
        "options": [
          "30 000 km/s",
          "150 000 km/s",
          "300 000 km/s",
          "1 000 000 km/s"
        ],
        "answer": 2,
        "seconds": 20
      },
      {
        "q": "Vad står förkortningen 'VPN' för?",
        "options": [
          "Verified Packet Node",
          "Virtual Private Network",
          "Variable Protocol Net",
          "Visual Port Number"
        ],
        "answer": 1,
        "seconds": 20
      },
      {
        "q": "Vilken svensk stad grundades Spotify i år 2006?",
        "options": [
          "Göteborg",
          "Stockholm",
          "Malmö",
          "Uppsala"
        ],
        "answer": 1,
        "seconds": 20
      }
    ]
  }
];

function dedupeBy(items, keyFn) {
  const seen = new Set();
  const out = [];
  for (const item of items) {
    const k = keyFn(item);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(item);
  }
  return out;
}

export const LIBRARY = dedupeBy(
  [...BASE_LIBRARY, ...EXTRA_LIBRARY],
  t => `${(t.artist || "").trim().toLowerCase()}::${(t.title || "").trim().toLowerCase()}`
);

export const DEFAULT_PARTY_DECKS = BASE_PARTY_DECKS.map(deck => {
  const extras = EXTRA_PARTY_CARDS[deck.id] || [];
  return {
    ...deck,
    cards: dedupeBy([...deck.cards, ...extras], c => String(c).trim().toLowerCase())
  };
});

export const DEFAULT_QUIZZES = [
  ...BASE_QUIZZES.map(qz => {
    const extras = EXTRA_QUIZ_QUESTIONS[qz.id] || [];
    const mergedQs = dedupeBy([...qz.questions, ...extras], q => String(q?.q || "").trim().toLowerCase());
    return {
      ...qz,
      desc: qz.desc ? qz.desc.replace(/^15\b/, String(mergedQs.length)) : `${mergedQs.length} frågor`,
      questions: mergedQs
    };
  }),
  ...EXTRA_QUIZZES
];

