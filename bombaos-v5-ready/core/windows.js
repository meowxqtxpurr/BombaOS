// BombaOS v5.0 — True OS Window Manager (Drag, Maximize, Minimize, Focus, Cascade)

import { emit } from "./store.js";

let topZ = 50;
const positioned = new Set();

export function initWindows() {
  document.querySelectorAll(".os-window").forEach(win => {
    const id = win.dataset.win;

    win.addEventListener("mousedown", () => focusWindow(id));

    const header = win.querySelector(`[data-drag-handle="${id}"]`);
    if (header) {
      setupDrag(win, header);
      header.addEventListener("dblclick", (e) => {
        if (e.target.closest("button")) return;
        if (id !== "scoreboard") toggleMaximize(id);
      });
    }
  });

  document.querySelectorAll("[data-win-close]").forEach(btn => {
    btn.addEventListener("click", () => closeWindow(btn.dataset.winClose));
  });

  document.querySelectorAll("[data-win-min]").forEach(btn => {
    btn.addEventListener("click", () => closeWindow(btn.dataset.winMin));
  });

  document.querySelectorAll("[data-win-max]").forEach(btn => {
    btn.addEventListener("click", () => toggleMaximize(btn.dataset.winMax));
  });
}

function centerWindow(win, id) {
  if (positioned.has(id)) return;
  positioned.add(id);

  if (id === "scoreboard") {
    win.style.left = `${Math.max(16, window.innerWidth - 384)}px`;
    win.style.top = "78px";
    win.style.transform = "none";
    return;
  }

  const w = Math.min(1160, window.innerWidth - 36);
  const offset = id === "party" ? 18 : id === "quiz" ? 34 : 0;
  const left = Math.max(16, Math.round((window.innerWidth - w) / 2) + offset);
  const top = Math.min(window.innerHeight - 200, 74 + offset);
  win.style.left = `${left}px`;
  win.style.top = `${top}px`;
  win.style.transform = "none";
}

export function openWindow(id) {
  const win = document.getElementById(`win-${id}`);
  if (!win) return;
  centerWindow(win, id);
  win.classList.add("open");
  focusWindow(id);
  syncDockIndicators();
  emit("window:open", id);
}

export function closeWindow(id) {
  const win = document.getElementById(`win-${id}`);
  if (!win) return;
  win.classList.remove("open", "focused", "tv-fullscreen");
  syncDockIndicators();
  emit("window:close", id);
}

export function toggleWindow(id) {
  const win = document.getElementById(`win-${id}`);
  if (!win) return;
  if (win.classList.contains("open") && !win.classList.contains("is-pip")) {
    closeWindow(id);
  } else {
    openWindow(id);
  }
}

export function focusWindow(id) {
  const win = document.getElementById(`win-${id}`);
  if (!win) return;
  document.querySelectorAll(".os-window").forEach(w => w.classList.remove("focused"));
  topZ += 1;
  win.style.zIndex = String(topZ);
  win.classList.add("focused");
  syncDockIndicators();
}

export function toggleMaximize(id) {
  const win = document.getElementById(`win-${id}`);
  if (!win) return;
  win.classList.remove("tv-fullscreen");
  win.classList.toggle("maximized");
  focusWindow(id);
}

export function toggleTvFullscreen(id, btnEl) {
  const win = document.getElementById(`win-${id}`);
  if (!win) return;
  const active = win.classList.toggle("tv-fullscreen");
  if (btnEl) btnEl.classList.toggle("active", active);
  if (active && document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else if (!active && document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }
}

export function closeAllOverlaysAndWindows() {
  document.querySelectorAll(".os-window").forEach(w => {
    if (w.dataset.win === "mediadeck" && w.classList.contains("is-pip")) return;
    w.classList.remove("open", "focused", "tv-fullscreen");
  });
  syncDockIndicators();
}

export function syncDockIndicators() {
  document.querySelectorAll(".dock-item[data-dock]").forEach(btn => {
    const target = btn.dataset.dock;
    const win = document.getElementById(`win-${target}`);
    if (win) {
      const running = win.classList.contains("open") || win.classList.contains("is-pip");
      btn.classList.toggle("running", running);
      btn.classList.toggle("active", win.classList.contains("focused") && win.classList.contains("open"));
    }
  });
}

function setupDrag(win, handle) {
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let origLeft = 0;
  let origTop = 0;

  handle.addEventListener("mousedown", (e) => {
    if (e.button !== 0 || e.target.closest("button")) return;
    if (win.classList.contains("maximized") || win.classList.contains("tv-fullscreen") || win.classList.contains("is-pip")) return;
    dragging = true;
    const rect = win.getBoundingClientRect();
    startX = e.clientX;
    startY = e.clientY;
    origLeft = rect.left;
    origTop = rect.top;
    win.style.transform = "none";
    document.body.style.userSelect = "none";
  });

  window.addEventListener("mousemove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const nextLeft = Math.max(-win.offsetWidth + 140, Math.min(window.innerWidth - 140, origLeft + dx));
    const nextTop = Math.max(58, Math.min(window.innerHeight - 60, origTop + dy));
    win.style.left = `${nextLeft}px`;
    win.style.top = `${nextTop}px`;
  });

  window.addEventListener("mouseup", () => {
    if (!dragging) return;
    dragging = false;
    document.body.style.userSelect = "";
  });
}
