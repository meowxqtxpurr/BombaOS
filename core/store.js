// BombaOS v5.1 — Reactive Store, Smart Content Merge, YouTube ID Cache & Safe Utilities

import {
  GENRES,
  LIBRARY,
  DEFAULT_CHANNELS,
  DEFAULT_WHEEL_PRESETS,
  DEFAULT_PARTY_DECKS,
  DEFAULT_QUIZZES
} from "./data.js";

const STORAGE_KEY_V5 = "bombaos_v50_state";
const STORAGE_KEY_V45 = "bombaos_v45_state";
const ID_CACHE_KEY = "bombaos_yt_id_cache_v1";

export const state = {
  workspace: "music", // 'music' | 'tv' | 'party'
  moodFilter: "all",  // 'all' | 'party' | 'rock' | 'hiphop' | 'chill'
  accent: "balkan",
  mode: "music", // 'music' | 'tv'
  fx: true,
  useNoCookie: false,
  isPlaying: false,
  isPip: false,
  isCinema: false,
  isBlind: false,
  listTab: "tracks", // 'tracks' | 'queue'
  listFilter: "",

  activeList: [...LIBRARY],
  activeIndex: 0,
  activeTrack: LIBRARY[0],
  activeTitle: "Hela biblioteket",
  queue: [],
  altCursor: 0,

  // Persisted user data
  playlists: [],
  channels: [...DEFAULT_CHANNELS],
  recent: LIBRARY.slice(0, 4),
  wheelPresets: structuredClone(DEFAULT_WHEEL_PRESETS),
  partyDecks: structuredClone(DEFAULT_PARTY_DECKS),
  quizzes: structuredClone(DEFAULT_QUIZZES),
  teams: [
    { id: "t1", name: "Lag Balkan", score: 0 },
    { id: "t2", name: "Lag Grunge", score: 0 }
  ]
};

// Persistent cache for on-demand YouTube track resolution
let ytIdCache = {};
try {
  const rawCache = localStorage.getItem(ID_CACHE_KEY);
  if (rawCache) ytIdCache = JSON.parse(rawCache) || {};
} catch (_) {
  ytIdCache = {};
}

export function trackKey(track) {
  if (!track) return "";
  return `${(track.artist || track.channel || "").trim().toLowerCase()}::${(track.title || "").trim().toLowerCase()}`;
}

export function getCachedVideoId(track) {
  if (!track) return null;
  if (track.id && /^[a-zA-Z0-9_-]{11}$/.test(track.id)) return track.id;
  const key = trackKey(track);
  return ytIdCache[key] || null;
}

export function setCachedVideoId(track, videoId) {
  if (!track || !videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) return;
  track.id = videoId;
  const key = trackKey(track);
  if (key) {
    ytIdCache[key] = videoId;
    try {
      localStorage.setItem(ID_CACHE_KEY, JSON.stringify(ytIdCache));
    } catch (_) {}
  }
}

export function getGenreCover(genreId) {
  const g = GENRES.find(x => x.id === genreId);
  return g ? g.cover : "./assets/wallpaper-obsidian.webp";
}

export function trackThumb(track) {
  const vid = getCachedVideoId(track);
  if (vid) return thumb(vid);
  return getGenreCover(track?.genre);
}

// Smart merger: upgrades built-in decks/wheels/quizzes with newly added content
// while preserving any custom items/decks/quizzes the user created!
function mergeById(defaults, saved, arrayField, keyFn) {
  if (!Array.isArray(saved) || !saved.length) return structuredClone(defaults);
  const validSaved = saved.filter(item => item && typeof item === "object" && item.id);
  const savedMap = new Map(validSaved.map(item => [item.id, item]));
  const defaultIds = new Set(defaults.map(item => item.id));
  const merged = [];

  for (const def of defaults) {
    const prev = savedMap.get(def.id);
    if (!prev) {
      merged.push(structuredClone(def));
    } else {
      const combined = structuredClone(def[arrayField] || []);
      const existingKeys = new Set(combined.map(keyFn));
      for (const entry of Array.isArray(prev[arrayField]) ? prev[arrayField] : []) {
        const k = keyFn(entry);
        if (k && !existingKeys.has(k)) {
          existingKeys.add(k);
          combined.push(structuredClone(entry));
        }
      }
      const defCopy = structuredClone(def);
      merged.push({
        ...prev,
        ...defCopy,
        name: prev.name || defCopy.name,
        title: prev.title || defCopy.title,
        [arrayField]: combined
      });
    }
  }

  for (const prev of validSaved) {
    if (!defaultIds.has(prev.id)) {
      merged.push(structuredClone(prev));
    }
  }
  return merged;
}

function loadState() {
  try {
    let raw = localStorage.getItem(STORAGE_KEY_V5);
    if (!raw) raw = localStorage.getItem(STORAGE_KEY_V45);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== "object") return;

    if (Array.isArray(saved.playlists)) state.playlists = saved.playlists;
    if (Array.isArray(saved.channels) && saved.channels.length) state.channels = saved.channels;
    if (Array.isArray(saved.recent) && saved.recent.length) state.recent = saved.recent;
    if (typeof saved.fx === "boolean") state.fx = saved.fx;
    if (typeof saved.useNoCookie === "boolean") state.useNoCookie = saved.useNoCookie;
    if (Array.isArray(saved.teams) && saved.teams.length) state.teams = saved.teams;

    state.wheelPresets = mergeById(DEFAULT_WHEEL_PRESETS, saved.wheelPresets, "items", x => String(x).trim().toLowerCase());
    state.partyDecks = mergeById(DEFAULT_PARTY_DECKS, saved.partyDecks, "cards", x => String(x).trim().toLowerCase());
    state.quizzes = mergeById(DEFAULT_QUIZZES, saved.quizzes, "questions", q => String(q?.q || "").trim().toLowerCase());

    if (state.recent[0]) {
      state.activeTrack = state.recent[0];
    }
  } catch (_) {}
}

loadState();

export function getContentTotals() {
  return {
    songs: LIBRARY.length,
    genres: GENRES.length,
    quizzes: state.quizzes.length,
    questions: state.quizzes.reduce((s, q) => s + (q.questions?.length || 0), 0),
    decks: state.partyDecks.length,
    cards: state.partyDecks.reduce((s, d) => s + (d.cards?.length || 0), 0),
    wheels: state.wheelPresets.length,
    playlists: state.playlists.length,
    channels: state.channels.length
  };
}

export function syncDefaultData() {
  state.wheelPresets = mergeById(DEFAULT_WHEEL_PRESETS, state.wheelPresets, "items", x => String(x).trim().toLowerCase());
  state.partyDecks = mergeById(DEFAULT_PARTY_DECKS, state.partyDecks, "cards", x => String(x).trim().toLowerCase());
  state.quizzes = mergeById(DEFAULT_QUIZZES, state.quizzes, "questions", q => String(q?.q || "").trim().toLowerCase());

  const existingChIds = new Set(state.channels.map(c => c.id));
  for (const ch of DEFAULT_CHANNELS) {
    if (!existingChIds.has(ch.id)) state.channels.push(structuredClone(ch));
  }

  state.activeList = [...LIBRARY];
  state.activeTitle = "Hela biblioteket";
  state.activeIndex = 0;
  saveState();

  emit("party:change");
  emit("quizzes:change");
  emit("channels:change");
  emit("deck:refresh");
  emit("data:sync");
  return getContentTotals();
}

export function resetDefaultData(clearUserCustom = false) {
  state.wheelPresets = structuredClone(DEFAULT_WHEEL_PRESETS);
  state.partyDecks = structuredClone(DEFAULT_PARTY_DECKS);
  state.quizzes = structuredClone(DEFAULT_QUIZZES);
  state.channels = structuredClone(DEFAULT_CHANNELS);
  state.activeList = [...LIBRARY];
  state.activeTitle = "Hela biblioteket";
  state.activeIndex = 0;
  state.activeTrack = LIBRARY[0];

  if (clearUserCustom) {
    state.playlists = [];
    state.recent = LIBRARY.slice(0, 4);
    state.teams = [
      { id: "t1", name: "Lag Balkan", score: 0 },
      { id: "t2", name: "Lag Grunge", score: 0 }
    ];
    ytIdCache = {};
    try {
      localStorage.removeItem(ID_CACHE_KEY);
      localStorage.removeItem(STORAGE_KEY_V45);
    } catch (_) {}
  }

  saveState();
  emit("playlists:change");
  emit("party:change");
  emit("quizzes:change");
  emit("channels:change");
  emit("teams:change");
  emit("deck:refresh");
  emit("data:sync");
  return getContentTotals();
}

export function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY_V5,
      JSON.stringify({
        playlists: state.playlists,
        channels: state.channels,
        recent: state.recent.slice(0, 8),
        fx: state.fx,
        useNoCookie: state.useNoCookie,
        wheelPresets: state.wheelPresets,
        partyDecks: state.partyDecks,
        quizzes: state.quizzes,
        teams: state.teams
      })
    );
  } catch (_) {}
}

// Lightweight pub/sub event bus
const listeners = new Map();

export function on(event, fn) {
  if (!listeners.has(event)) listeners.set(event, new Set());
  listeners.get(event).add(fn);
  return () => listeners.get(event)?.delete(fn);
}

export function emit(event, payload) {
  const set = listeners.get(event);
  if (!set) return;
  for (const fn of set) {
    try { fn(payload); } catch (err) { console.error(`[BombaOS] event ${event}:`, err); }
  }
}

export function setAccent(accent) {
  const valid = ["balkan", "rock", "metal", "eurodance", "hiphop", "rap", "electronic", "svenskt", "chill", "gaming", "tv", "party"];
  const next = valid.includes(accent) ? accent : "balkan";
  state.accent = next;
  document.body.setAttribute("data-accent", next);
  emit("accent:change", next);
}

export function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function thumb(id) {
  return `https://i.ytimg.com/vi/${encodeURIComponent(id)}/mqdefault.jpg`;
}

export function extractYouTubeId(input) {
  const s = (input || "").trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
  const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}

export function formatTime(sec) {
  const n = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(n / 60);
  const s = n % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function parseCsvLine(line) {
  const out = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      out.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}
