// BombaOS v5.0 — Reactive Store, Persistence & Safe Utilities

import {
  LIBRARY,
  DEFAULT_CHANNELS,
  DEFAULT_WHEEL_PRESETS,
  DEFAULT_PARTY_DECKS,
  DEFAULT_QUIZZES
} from "./data.js";

const STORAGE_KEY_V5 = "bombaos_v50_state";
const STORAGE_KEY_V45 = "bombaos_v45_state";

export const state = {
  workspace: "music", // 'music' | 'tv' | 'party'
  accent: "balkan",
  mode: "music", // 'music' | 'tv'
  fx: true,
  useNoCookie: false,
  isPlaying: false,
  isPip: false,
  isCinema: false,
  isBlind: false,
  listTab: "tracks", // 'tracks' | 'queue'

  activeList: [...LIBRARY],
  activeIndex: 0,
  activeTrack: LIBRARY[0],
  activeTitle: "Balkan & Party",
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

// Load persisted state (with seamless v4.5 migration!)
function loadState() {
  try {
    let raw = localStorage.getItem(STORAGE_KEY_V5);
    if (!raw) {
      raw = localStorage.getItem(STORAGE_KEY_V45);
    }
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== "object") return;

    if (Array.isArray(saved.playlists)) state.playlists = saved.playlists;
    if (Array.isArray(saved.channels) && saved.channels.length) state.channels = saved.channels;
    if (Array.isArray(saved.recent) && saved.recent.length) state.recent = saved.recent;
    if (typeof saved.fx === "boolean") state.fx = saved.fx;
    if (typeof saved.useNoCookie === "boolean") state.useNoCookie = saved.useNoCookie;
    if (Array.isArray(saved.wheelPresets) && saved.wheelPresets.length) state.wheelPresets = saved.wheelPresets;
    if (Array.isArray(saved.partyDecks) && saved.partyDecks.length) state.partyDecks = saved.partyDecks;
    if (Array.isArray(saved.quizzes) && saved.quizzes.length) state.quizzes = saved.quizzes;
    if (Array.isArray(saved.teams) && saved.teams.length) state.teams = saved.teams;

    if (state.recent[0]) {
      state.activeTrack = state.recent[0];
    }
  } catch (_) {}
}

loadState();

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
  const valid = ["balkan", "rock", "hiphop", "gaming", "tv", "party"];
  const next = valid.includes(accent) ? accent : "balkan";
  state.accent = next;
  document.body.setAttribute("data-accent", next);
  emit("accent:change", next);
}

// Safe HTML escaping — prevents malformed titles or XSS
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

// RFC-style CSV line parser that respects quoted commas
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
