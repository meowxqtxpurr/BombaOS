// BombaOS v5.2 — System Bootstrapper, Data Sync/Settings Modal, Smart Theme-Aware Canvas FX & Global Shortcuts

import { state, saveState, on, getContentTotals, syncDefaultData, resetDefaultData } from "./core/store.js";
import { initWindows, openWindow, toggleWindow, closeAllOverlaysAndWindows } from "./core/windows.js";
import { initPlayer, playTrackList, enqueueTrack, togglePlayPause, toggleCinema, exitPip } from "./core/player.js";
import { initSpotlight, openSpotlight, closeSpotlight, openModal, closeModal, showToast } from "./core/modal.js";
import { initDesktop, switchWorkspace, shuffleAll } from "./apps/desktop.js";
import { initMediaDeck, openCreatePlaylistModal } from "./apps/mediadeck.js";
import { openTvChannel } from "./apps/tv.js";
import { initPartyDeck, openPartyDeck } from "./apps/party.js";
import { initQuizApp, openQuizApp } from "./apps/quiz.js";
import { initScoreboard } from "./apps/scoreboard.js";

export function openSettingsModal() {
  const totals = getContentTotals();
  openModal({
    title: "Inställningar & Standarddata",
    desc: `Aktivt innehåll: ${totals.songs} låtar (${totals.genres} genrer) • ${totals.questions} quizfrågor (${totals.quizzes} quiz) • ${totals.cards} festkort (${totals.decks} lekar) • ${totals.wheels} lyckohjul.`,
    submitLabel: "Utför åtgärd",
    fields: [
      {
        name: "action",
        label: "Välj dataåtgärd",
        type: "select",
        value: "merge",
        options: [
          {
            value: "merge",
            label: "Slå ihop standarddata med egna tillägg (rekommenderas)"
          },
          {
            value: "reset_keep",
            label: "Återställ standarddata (behåll egna spellistor & lag)"
          },
          {
            value: "reset_all",
            label: "Full fabriksåterställning (rensa även egna tillägg & cache)"
          }
        ]
      }
    ],
    onSubmit: ({ action }) => {
      if (action === "merge") {
        const t = syncDefaultData();
        showToast(`Slog ihop standarddata: ${t.songs} låtar, ${t.questions} quizfrågor, ${t.cards} festkort!`);
      } else if (action === "reset_keep") {
        const t = resetDefaultData(false);
        showToast(`Återställde standarddata (${t.songs} låtar, ${t.questions} frågor, ${t.cards} kort).`);
      } else if (action === "reset_all") {
        const t = resetDefaultData(true);
        showToast(`Full återställning klar (${t.songs} låtar, ${t.questions} frågor, ${t.cards} kort).`);
      }
    }
  });
}

/* ================= BOOTSTRAP ================= */
initWindows();
initPlayer();
initMediaDeck();
initDesktop();
initPartyDeck();
initQuizApp();
initScoreboard();

initSpotlight({
  shuffleAll,
  openParty: () => openPartyDeck("wheel"),
  openQuiz: (tab) => openQuizApp(tab),
  openScoreboard: () => openWindow("scoreboard"),
  openSettings: () => openSettingsModal(),
  switchWorkspace,
  createPlaylist: () => openCreatePlaylistModal(null),
  toggleCinema,
  openTvChannel,
  enqueueTrack,
  playSingleTrack: (track, label) => playTrackList([track], 0, label || "Sökresultat", "music")
});

/* ================= TOPBAR & DOCK WIRING ================= */
document.getElementById("btnHome").onclick = () => {
  closeAllOverlaysAndWindows();
};

document.querySelectorAll(".ws-btn[data-ws]").forEach(btn => {
  btn.onclick = () => {
    closeAllOverlaysAndWindows();
    switchWorkspace(btn.dataset.ws);
  };
});

document.getElementById("btnScoreWidget").onclick = () => toggleWindow("scoreboard");
document.getElementById("btnSettings").onclick = () => openSettingsModal();

document.querySelectorAll(".dock-item[data-dock]").forEach(btn => {
  btn.onclick = () => {
    const target = btn.dataset.dock;
    if (target === "desktop") {
      closeAllOverlaysAndWindows();
    } else if (target === "mediadeck") {
      if (state.isPip) exitPip();
      else toggleWindow("mediadeck");
    } else if (target === "tv") {
      closeAllOverlaysAndWindows();
      switchWorkspace("tv");
    } else if (target === "party") {
      openPartyDeck("wheel");
    } else if (target === "quiz") {
      openQuizApp("classic");
    } else if (target === "scoreboard") {
      toggleWindow("scoreboard");
    } else if (target === "spotlight") {
      openSpotlight();
    }
  };
});

/* ================= CLOCK ================= */
function updateClock() {
  const d = new Date();
  const el = document.getElementById("clock");
  if (el) el.textContent = d.toLocaleTimeString("sv-SE", { hour: "2-digit", minute: "2-digit" });
}
updateClock();
setInterval(updateClock, 10000);

/* ================= GLOBAL KEYBOARD SHORTCUTS ================= */
document.addEventListener("keydown", (e) => {
  const tag = document.activeElement?.tagName;
  const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openSpotlight();
    return;
  }

  if (e.key === "Escape") {
    closeSpotlight();
    closeModal();
    return;
  }

  if (e.code === "Space" && !typing) {
    const deckOpen = document.getElementById("win-mediadeck")?.classList.contains("open");
    if (deckOpen || state.isPip) {
      e.preventDefault();
      togglePlayPause();
    }
  }
});

/* ================= SMART THEME-AWARE CANVAS FX ================= */
const ACCENT_RGB_MAP = {
  balkan: "245, 158, 11",
  rock: "239, 68, 68",
  metal: "220, 38, 38",
  eurodance: "236, 72, 153",
  hiphop: "16, 185, 129",
  rap: "20, 184, 166",
  electronic: "6, 182, 212",
  svenskt: "56, 189, 248",
  chill: "234, 179, 8",
  gaming: "139, 92, 246",
  tv: "56, 189, 248",
  party: "244, 63, 94"
};

const canvas = document.getElementById("fx-canvas");
const ctx = canvas.getContext("2d");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let fxRgb = ACCENT_RGB_MAP[state.accent] || ACCENT_RGB_MAP.balkan;
let fxRafId = null;

const particles = Array.from({ length: 40 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: Math.random() * 1.9 + 0.6,
  vy: Math.random() * 0.28 + 0.08,
  vx: (Math.random() - 0.5) * 0.14,
  a: Math.random() * 0.42 + 0.09
}));

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

on("accent:change", (acc) => {
  fxRgb = ACCENT_RGB_MAP[acc] || ACCENT_RGB_MAP.balkan;
});

function renderFxFrame() {
  if (!state.fx || reducedMotion) {
    fxRafId = null;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    return;
  }
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const boost = state.isPlaying ? 1.8 : 1.0;

  for (const p of particles) {
    p.y -= p.vy * boost;
    p.x += p.vx;
    if (p.y < -10) {
      p.y = canvas.height + 10;
      p.x = Math.random() * canvas.width;
    }
    if (p.x < -10) p.x = canvas.width + 10;
    if (p.x > canvas.width + 10) p.x = -10;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${fxRgb}, ${p.a})`;
    ctx.fill();
  }
  fxRafId = requestAnimationFrame(renderFxFrame);
}

function syncFxButton() {
  const btn = document.getElementById("btnFx");
  if (btn) btn.textContent = `FX: ${state.fx ? "PÅ" : "AV"}`;
  if (state.fx && !reducedMotion && !fxRafId) {
    fxRafId = requestAnimationFrame(renderFxFrame);
  } else if (!state.fx && fxRafId) {
    cancelAnimationFrame(fxRafId);
    fxRafId = null;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

document.getElementById("btnFx").onclick = () => {
  state.fx = !state.fx;
  saveState();
  syncFxButton();
};

syncFxButton();
