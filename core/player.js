// BombaOS v5.1 — Single-Instance YouTube IFrame API Engine + Lazy On-Demand Resolver + True PiP + Blind Quiz Audio

import {
  state,
  saveState,
  emit,
  setAccent,
  thumb,
  trackThumb,
  trackKey,
  getCachedVideoId,
  setCachedVideoId,
  formatTime
} from "./store.js";
import { openWindow, closeWindow, syncDockIndicators } from "./windows.js";
import { showToast } from "./modal.js";

let ytPlayer = null;
let ytApiReady = false;
let ytApiRequested = false;
let pendingVideo = null;
let fallbackTimer = null;
let progressTimer = null;
let isSeeking = false;
let currentVolume = 85;
let loadSeq = 0;
const inflightResolves = new Map();

export function initPlayer() {
  loadYouTubeApi();

  const seekBar = document.getElementById("seekBar");
  seekBar.addEventListener("input", () => { isSeeking = true; });
  seekBar.addEventListener("change", () => {
    if (ytPlayer && typeof ytPlayer.getDuration === "function") {
      const dur = ytPlayer.getDuration() || 0;
      if (dur > 0) ytPlayer.seekTo((Number(seekBar.value) / 100) * dur, true);
    }
    isSeeking = false;
  });

  const volSlider = document.getElementById("volSlider");
  volSlider.addEventListener("input", () => {
    currentVolume = Number(volSlider.value);
    if (ytPlayer && typeof ytPlayer.setVolume === "function") {
      ytPlayer.setVolume(currentVolume);
    }
  });

  startProgressLoop();
}

function loadYouTubeApi() {
  if (ytApiRequested) return;
  ytApiRequested = true;

  if (window.YT && window.YT.Player) {
    ytApiReady = true;
    return;
  }

  window.onYouTubeIframeAPIReady = () => {
    ytApiReady = true;
    clearTimeout(fallbackTimer);
    fallbackTimer = null;
    if (pendingVideo) {
      const { videoId, autoplay, startSeconds } = pendingVideo;
      pendingVideo = null;
      mountOrLoad(videoId, autoplay, startSeconds);
    }
  };

  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  tag.async = true;
  document.head.appendChild(tag);
}

// Resolves a track's YouTube video ID on demand via /api/search and permanently caches it
export async function resolveTrackId(track) {
  if (!track) return null;
  const cached = getCachedVideoId(track);
  if (cached) {
    track.id = cached;
    return cached;
  }

  const key = trackKey(track);
  if (inflightResolves.has(key)) return inflightResolves.get(key);

  const q = `${track.artist || track.channel || ""} ${track.title || ""}`.trim();
  if (!q) return null;

  const promise = (async () => {
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&limit=3`);
      if (!res.ok) return null;
      const data = await res.json();
      const items = data.items || [];
      if (items.length && items[0].id) {
        setCachedVideoId(track, items[0].id);
        if (!track.alts || !track.alts.length) {
          track.alts = items.slice(1).map(x => x.id).filter(Boolean);
        }
        return items[0].id;
      }
    } catch (_) {}
    return null;
  })().finally(() => {
    inflightResolves.delete(key);
  });

  inflightResolves.set(key, promise);
  return promise;
}

function prefetchNextTrack() {
  const next = state.queue.length
    ? state.queue[0]
    : state.activeList.length > 1
    ? state.activeList[(state.activeIndex + 1) % state.activeList.length]
    : null;
  if (next && !getCachedVideoId(next)) {
    resolveTrackId(next).catch(() => {});
  }
}

function mountOrLoad(videoId, autoplay = true, startSeconds = 0) {
  if (!videoId) return;

  if (!ytApiReady || !window.YT || !window.YT.Player) {
    pendingVideo = { videoId, autoplay, startSeconds };
    clearTimeout(fallbackTimer);
    fallbackTimer = setTimeout(() => {
      if (ytApiReady || !pendingVideo) return;
      const { videoId: vid, autoplay: ap, startSeconds: ss } = pendingVideo;
      const mount = document.getElementById("ytPlayerMount");
      const host = state.useNoCookie ? "https://www.youtube-nocookie.com" : "https://www.youtube.com";
      const startParam = ss > 0 ? `&start=${Math.floor(ss)}` : "";
      mount.innerHTML = `<iframe id="ytFallbackFrame" src="${host}/embed/${encodeURIComponent(vid)}?autoplay=${ap ? 1 : 0}&rel=0&modestbranding=1&enablejsapi=1${startParam}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
      setPlayingUI(ap);
    }, 2500);
    return;
  }

  if (ytPlayer && typeof ytPlayer.loadVideoById === "function") {
    try {
      if (autoplay) {
        ytPlayer.loadVideoById({ videoId, startSeconds: Math.floor(startSeconds) });
      } else {
        ytPlayer.cueVideoById({ videoId, startSeconds: Math.floor(startSeconds) });
      }
      ytPlayer.setVolume(currentVolume);
      return;
    } catch (_) {
      destroyPlayer();
    }
  }

  const mount = document.getElementById("ytPlayerMount");
  mount.innerHTML = `<div id="ytPlayerInner"></div>`;

  ytPlayer = new window.YT.Player("ytPlayerInner", {
    width: "100%",
    height: "100%",
    videoId,
    host: state.useNoCookie ? "https://www.youtube-nocookie.com" : "https://www.youtube.com",
    playerVars: {
      autoplay: autoplay ? 1 : 0,
      start: Math.floor(startSeconds),
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
      ...(window.location.protocol.startsWith("http") ? { origin: window.location.origin } : {})
    },
    events: {
      onReady: (e) => {
        e.target.setVolume(currentVolume);
        if (autoplay) e.target.playVideo();
      },
      onStateChange: (e) => {
        const S = window.YT.PlayerState;
        if (e.data === S.PLAYING) {
          setPlayingUI(true);
        } else if (e.data === S.PAUSED || e.data === S.CUED) {
          setPlayingUI(false);
        } else if (e.data === S.ENDED) {
          setPlayingUI(false);
          if (!state.isBlind) nextTrack();
          emit("player:ended");
        }
      },
      onError: () => {
        const t = state.activeTrack;
        if (t && Array.isArray(t.alts) && t.alts.length > state.altCursor) {
          const altId = t.alts[state.altCursor++];
          showToast("Klippet blockerades — byter automatiskt till reservkälla…");
          mountOrLoad(altId, true, 0);
        } else {
          showToast("Kunde inte spela klippet (testa Domän eller Reserv).");
        }
      }
    }
  });
}

function destroyPlayer() {
  try {
    if (ytPlayer && typeof ytPlayer.destroy === "function") ytPlayer.destroy();
  } catch (_) {}
  ytPlayer = null;
}

function setPlayingUI(playing) {
  state.isPlaying = playing;
  const playBtn = document.getElementById("btnPlayPause");
  const miniPlay = document.getElementById("miniPlay");
  const pipPlay = document.getElementById("pipPlayBtn");
  const miniEq = document.getElementById("miniEq");

  if (playBtn) playBtn.textContent = playing ? "⏸ Pausa" : "▶ Spela";
  if (miniPlay) miniPlay.textContent = playing ? "⏸" : "▶";
  if (pipPlay) pipPlay.textContent = playing ? "⏸" : "▶";
  if (miniEq) miniEq.classList.toggle("playing", playing);
  emit("player:state", playing);
}

function startProgressLoop() {
  clearInterval(progressTimer);
  progressTimer = setInterval(() => {
    if (!ytPlayer || typeof ytPlayer.getCurrentTime !== "function" || isSeeking) return;
    try {
      const cur = ytPlayer.getCurrentTime() || 0;
      const dur = ytPlayer.getDuration() || 0;
      document.getElementById("timeCur").textContent = formatTime(cur);
      document.getElementById("timeDur").textContent = formatTime(dur);
      if (dur > 0) {
        document.getElementById("seekBar").value = String((cur / dur) * 100);
      }
    } catch (_) {}
  }, 500);
}

export async function loadTrack(track, autoplay = true, startSeconds = 0) {
  if (!track) return;
  const mySeq = ++loadSeq;
  state.activeTrack = track;
  state.altCursor = 0;

  if (!state.isBlind) {
    document.getElementById("nowTitle").textContent = track.title || "Okänd titel";
    document.getElementById("nowArtist").textContent = track.artist || track.channel || "BombaOS";
    document.getElementById("miniTitle").textContent = `${track.artist || track.channel || "Spelar"} — ${track.title}`;
    document.getElementById("ambilightGlow").style.backgroundImage = `url('${trackThumb(track)}')`;

    if (state.mode === "tv") setAccent("tv");
    else if (track.genre) setAccent(track.genre);
    emit("player:track", track);
  }

  let vid = getCachedVideoId(track);
  if (!vid) {
    if (!state.isBlind) showToast(`Hämtar "${track.title}" från YouTube…`);
    vid = await resolveTrackId(track);
    if (mySeq !== loadSeq) return; // User already skipped to another song
    if (!vid) {
      showToast(`Kunde inte hitta "${track.title}" (kräver /api/search på Netlify).`);
      return;
    }
  }

  if (!state.isBlind) {
    const key = trackKey(track);
    state.recent = [track, ...state.recent.filter(t => trackKey(t) !== key)].slice(0, 8);
    saveState();
    document.getElementById("ambilightGlow").style.backgroundImage = `url('${thumb(vid)}')`;
    emit("player:track", track);
  }

  mountOrLoad(vid, autoplay, startSeconds);
  prefetchNextTrack();
}

export function playTrackList(list, startIndex = 0, title = "Spellista", mode = "music") {
  if (!Array.isArray(list) || !list.length) return;
  exitBlindMode();
  state.mode = mode;
  state.activeList = list;
  state.activeIndex = Math.max(0, Math.min(startIndex, list.length - 1));
  state.activeTitle = title;
  state.listFilter = "";

  document.getElementById("deckHeaderTitle").textContent = `MediaDeck — ${title}`;
  document.getElementById("deckModeBadge").textContent = mode === "tv" ? "BROADCAST" : "HI-FI";

  const win = document.getElementById("win-mediadeck");
  win.classList.remove("is-pip");
  state.isPip = false;
  openWindow("mediadeck");

  loadTrack(list[state.activeIndex], true, 0);
  emit("deck:refresh");
}

export async function playBlindClip(track, startSeconds = 25) {
  const win = document.getElementById("win-mediadeck");
  state.isBlind = true;
  state.isPip = false;
  win.classList.remove("open", "is-pip", "is-cinema", "maximized");
  win.classList.add("is-blind");

  const vid = await resolveTrackId(track);
  if (!vid) return false;
  mountOrLoad(vid, true, startSeconds);
  return true;
}

export function exitBlindMode() {
  if (!state.isBlind) return;
  state.isBlind = false;
  const win = document.getElementById("win-mediadeck");
  win.classList.remove("is-blind");
}

export function pausePlayback() {
  if (ytPlayer && typeof ytPlayer.pauseVideo === "function") {
    ytPlayer.pauseVideo();
  }
  setPlayingUI(false);
}

export function togglePlayPause() {
  if (!ytPlayer || typeof ytPlayer.getPlayerState !== "function") {
    if (state.activeTrack) loadTrack(state.activeTrack, true);
    return;
  }
  const st = ytPlayer.getPlayerState();
  if (st === window.YT.PlayerState.PLAYING) {
    ytPlayer.pauseVideo();
  } else {
    ytPlayer.playVideo();
  }
}

export function nextTrack() {
  if (state.queue.length > 0) {
    const next = state.queue.shift();
    emit("queue:change");
    loadTrack(next, true, 0);
    showToast(`Spelar från spelkön: ${next.title}`);
    return;
  }
  if (!state.activeList.length) return;
  state.activeIndex = (state.activeIndex + 1) % state.activeList.length;
  loadTrack(state.activeList[state.activeIndex], true, 0);
}

export function prevTrack() {
  if (!state.activeList.length) return;
  state.activeIndex = (state.activeIndex - 1 + state.activeList.length) % state.activeList.length;
  loadTrack(state.activeList[state.activeIndex], true, 0);
}

export function enqueueTrack(track) {
  if (!track) return;
  state.queue.push(track);
  emit("queue:change");
  showToast(`La "${track.title}" i spelkön (${state.queue.length})`);
}

export function toggleDomain() {
  state.useNoCookie = !state.useNoCookie;
  saveState();
  destroyPlayer();
  if (state.activeTrack) {
    const vid = getCachedVideoId(state.activeTrack);
    if (vid) mountOrLoad(vid, true, 0);
  }
  showToast(state.useNoCookie ? "Bytte till youtube-nocookie.com" : "Bytte till youtube.com");
}

export function switchAltSource() {
  const t = state.activeTrack;
  if (!t || !Array.isArray(t.alts) || !t.alts.length) {
    showToast("Ingen extra reservkälla för detta klipp.");
    return;
  }
  const nextId = t.alts[state.altCursor % t.alts.length];
  state.altCursor += 1;
  mountOrLoad(nextId, true, 0);
  showToast("Bytte till reservkälla.");
}

export function enterPip() {
  const win = document.getElementById("win-mediadeck");
  exitBlindMode();
  state.isPip = true;
  win.classList.remove("maximized", "is-cinema");
  win.classList.add("open", "is-pip");
  syncDockIndicators();
  showToast("Picture-in-Picture aktiv — musiken rullar vidare!");
}

export function exitPip() {
  const win = document.getElementById("win-mediadeck");
  state.isPip = false;
  win.classList.remove("is-pip");
  openWindow("mediadeck");
}

export function toggleCinema() {
  const win = document.getElementById("win-mediadeck");
  state.isCinema = !state.isCinema;
  win.classList.toggle("is-cinema", state.isCinema);
  document.getElementById("btnCinema")?.classList.toggle("active", state.isCinema);
}

export function closeMediaDeck() {
  const win = document.getElementById("win-mediadeck");
  state.isPip = false;
  state.isCinema = false;
  win.classList.remove("is-pip", "is-cinema");
  pausePlayback();
  closeWindow("mediadeck");
}
