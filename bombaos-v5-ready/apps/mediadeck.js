// BombaOS v5.0 — MediaDeck v2 Window, Playlist Popover & Spotify CSV Import

import { GENRES, LIBRARY } from "../core/data.js";
import { state, saveState, on, emit, esc, parseCsvLine } from "../core/store.js";
import {
  loadTrack,
  playTrackList,
  togglePlayPause,
  nextTrack,
  prevTrack,
  enqueueTrack,
  toggleDomain,
  switchAltSource,
  enterPip,
  exitPip,
  toggleCinema,
  closeMediaDeck
} from "../core/player.js";
import { openTvChannel } from "./tv.js";
import { openModal, showToast } from "../core/modal.js";

export function initMediaDeck() {
  // Transport & Header controls
  document.getElementById("btnPlayPause").onclick = togglePlayPause;
  document.getElementById("btnNext").onclick = nextTrack;
  document.getElementById("btnPrev").onclick = prevTrack;
  document.getElementById("btnAltSource").onclick = switchAltSource;
  document.getElementById("btnToggleDomain").onclick = toggleDomain;
  document.getElementById("btnCinema").onclick = toggleCinema;
  document.getElementById("btnPipDeck").onclick = enterPip;

  // Override close button for mediadeck to also pause cleanly
  document.querySelector('[data-win-close="mediadeck"]').onclick = closeMediaDeck;

  // PiP Hover controls
  document.getElementById("pipExpandBtn").onclick = exitPip;
  document.getElementById("pipPrevBtn").onclick = prevTrack;
  document.getElementById("pipPlayBtn").onclick = togglePlayPause;
  document.getElementById("pipNextBtn").onclick = nextTrack;
  document.getElementById("pipCloseBtn").onclick = closeMediaDeck;

  // Mini-player controls in topbar
  document.getElementById("miniTitleBtn").onclick = () => {
    if (state.isPip) exitPip();
    else {
      if (!state.activeList.length) playTrackList(LIBRARY, 0, "Balkan & Party", "music");
      else exitPip();
    }
  };
  document.getElementById("miniPlay").onclick = togglePlayPause;
  document.getElementById("miniNext").onclick = nextTrack;
  document.getElementById("miniPip").onclick = () => {
    if (state.isPip) exitPip();
    else enterPip();
  };

  // List Tabs (Spellista / Spelkö)
  document.querySelectorAll("[data-list-tab]").forEach(btn => {
    btn.onclick = () => {
      state.listTab = btn.dataset.listTab;
      document.querySelectorAll("[data-list-tab]").forEach(b => b.classList.toggle("active", b === btn));
      renderListPane();
    };
  });

  // Save track popover
  const saveBtn = document.getElementById("btnSaveTrack");
  const popover = document.getElementById("savePopover");
  saveBtn.onclick = (e) => {
    e.stopPropagation();
    renderSavePopover();
    popover.classList.toggle("open");
  };
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".popover-anchor")) popover.classList.remove("open");
  });

  // CSV file input handler
  document.getElementById("csvFileInput").onchange = handleCsvImport;

  // Subscriptions
  on("player:track", () => {
    renderSidebar();
    renderListPane();
  });
  on("deck:refresh", () => {
    renderSidebar();
    renderListPane();
  });
  on("queue:change", () => {
    document.getElementById("queueCount").textContent = String(state.queue.length);
    if (state.listTab === "queue") renderListPane();
  });
  on("playlists:change", renderSidebar);
  on("channels:change", renderSidebar);

  renderSidebar();
  renderListPane();
}

export function openCreatePlaylistModal(initialTrack = null) {
  openModal({
    title: "Skapa ny spellista",
    desc: initialTrack
      ? `Skapa en lista och spara "${initialTrack.title}" direkt i den.`
      : "Ge din nya spellista ett namn.",
    submitLabel: "Skapa lista",
    fields: [{ name: "name", label: "Namn på spellista", placeholder: "t.ex. Fredagsbangers" }],
    onSubmit: ({ name }) => {
      if (!name) return;
      state.playlists.push({
        name,
        tracks: initialTrack ? [initialTrack] : []
      });
      saveState();
      emit("playlists:change");
      showToast(initialTrack ? `Skapade "${name}" och la till låten!` : `Skapade spellistan "${name}"`);
    }
  });
}

function renderSavePopover() {
  const pop = document.getElementById("savePopover");
  const track = state.activeTrack;
  if (!track) {
    pop.innerHTML = `<div class="muted-xs" style="padding:6px;">Ingen aktiv låt.</div>`;
    return;
  }

  let html = state.playlists
    .map((pl, idx) => {
      const exists = pl.tracks.some(t => t.id === track.id);
      return `
        <button class="save-pop-item" data-save-pl="${idx}">
          <span>${exists ? "✓ " : ""}${esc(pl.name)}</span>
          <span class="mono muted-xs">${pl.tracks.length}</span>
        </button>`;
    })
    .join("");

  html += `<button class="save-pop-item" id="popNewPlBtn" style="color:var(--theme-accent-text);border-top:1px solid var(--border);margin-top:4px;padding-top:8px;">+ Skapa ny spellista…</button>`;
  pop.innerHTML = html;

  pop.querySelectorAll("[data-save-pl]").forEach(btn => {
    btn.onclick = () => {
      const pl = state.playlists[Number(btn.dataset.savePl)];
      if (!pl) return;
      const existingIdx = pl.tracks.findIndex(t => t.id === track.id);
      if (existingIdx >= 0) {
        pl.tracks.splice(existingIdx, 1);
        showToast(`Tog bort "${track.title}" från ${pl.name}`);
      } else {
        pl.tracks.push(track);
        showToast(`Sparade "${track.title}" i ${pl.name}`);
      }
      saveState();
      emit("playlists:change");
      renderSavePopover();
    };
  });

  document.getElementById("popNewPlBtn").onclick = () => {
    pop.classList.remove("open");
    openCreatePlaylistModal(track);
  };
}

export function renderSidebar() {
  const side = document.getElementById("deckSidebar");
  if (!side) return;

  if (state.mode === "tv") {
    side.innerHTML =
      `<div class="side-group">Svensk TV</div>` +
      state.channels
        .map(
          (ch, i) => `
          <button class="side-item ${state.activeTitle === ch.name ? "active" : ""}" data-side-ch="${i}">
            <span>${esc(ch.name)}</span>
            <span class="mono" style="font-size:10px;opacity:0.7;">CH ${String(i + 1).padStart(2, "0")}</span>
          </button>`
        )
        .join("");

    side.querySelectorAll("[data-side-ch]").forEach(b => {
      b.onclick = () => openTvChannel(state.channels[Number(b.dataset.sideCh)]);
    });
    return;
  }

  side.innerHTML =
    `<div class="side-group">Genrer</div>` +
    GENRES.map(
      g => `
      <button class="side-item ${state.activeTitle === g.name ? "active" : ""}" data-side-g="${esc(g.id)}">
        <span>${esc(g.name)}</span>
      </button>`
    ).join("") +
    `<div class="side-group">Mina spellistor</div>` +
    (state.playlists.length
      ? state.playlists
          .map(
            (pl, i) => `
          <button class="side-item ${state.activeTitle === pl.name ? "active" : ""}" data-side-pl="${i}">
            <span>♪ ${esc(pl.name)}</span>
            <span class="mono" style="font-size:10px;">${pl.tracks.length}</span>
          </button>`
          )
          .join("")
      : `<div style="padding:6px 10px;font-size:11px;color:var(--muted);">Inga egna listor än</div>`);

  side.querySelectorAll("[data-side-g]").forEach(b => {
    b.onclick = () => {
      const g = GENRES.find(x => x.id === b.dataset.sideG);
      if (g) playTrackList(LIBRARY.filter(t => t.genre === g.id), 0, g.name, "music");
    };
  });

  side.querySelectorAll("[data-side-pl]").forEach(b => {
    b.onclick = () => {
      const pl = state.playlists[Number(b.dataset.sidePl)];
      if (pl && pl.tracks.length) playTrackList(pl.tracks, 0, pl.name, "music");
      else showToast("Spellistan är tom!");
    };
  });
}

export function renderListPane() {
  const pane = document.getElementById("listPane");
  if (!pane) return;

  if (state.listTab === "queue") {
    if (!state.queue.length) {
      pane.innerHTML = `<div style="padding:18px 10px;font-size:12.5px;color:var(--muted);">Spelkön är tom. Tryck <strong>+ Kö</strong> på valfri låt eller <strong>Shift+Enter</strong> i Spotlight (Ctrl+K).</div>`;
      return;
    }
    pane.innerHTML = state.queue
      .map(
        (t, i) => `
        <div class="track-row" data-q-idx="${i}">
          <span class="track-idx">${i + 1}</span>
          <div style="min-width:0;">
            <div class="track-title">${esc(t.title)}</div>
            <div class="track-sub">${esc(t.artist || t.channel || "")}</div>
          </div>
          <button class="icon-btn sm danger" data-q-del="${i}" title="Ta bort ur kö">✕</button>
        </div>`
      )
      .join("");

    pane.querySelectorAll("[data-q-del]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        state.queue.splice(Number(btn.dataset.qDel), 1);
        emit("queue:change");
      };
    });
    return;
  }

  pane.innerHTML = state.activeList
    .map(
      (t, i) => `
      <div class="track-row ${i === state.activeIndex ? "active" : ""}" data-idx="${i}">
        <span class="track-idx">${i === state.activeIndex ? "▶" : i + 1}</span>
        <div style="min-width:0;">
          <div class="track-title">${esc(t.title)}</div>
          <div class="track-sub">${esc(t.artist || t.channel || "")}</div>
        </div>
        <div class="track-row-actions">
          ${t.duration ? `<span class="mono muted-xs">${esc(t.duration)}</span>` : ""}
          <button class="icon-btn sm" data-enqueue="${i}" title="Lägg i spelkö">+ Kö</button>
        </div>
      </div>`
    )
    .join("");

  pane.querySelectorAll(".track-row").forEach(row => {
    row.onclick = (e) => {
      if (e.target.closest("[data-enqueue]")) return;
      state.activeIndex = Number(row.dataset.idx);
      loadTrack(state.activeList[state.activeIndex], true, 0);
    };
  });

  pane.querySelectorAll("[data-enqueue]").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      enqueueTrack(state.activeList[Number(btn.dataset.enqueue)]);
    };
  });
}

async function handleCsvImport(e) {
  const file = e.target.files[0];
  if (!file) return;
  const text = await file.text();
  const lines = text.split(/\r?\n/).filter(Boolean).slice(1, 26);
  const tracks = [];
  showToast(`Matchar ${lines.length} spår från Spotify CSV mot YouTube…`);

  for (const line of lines) {
    const cols = parseCsvLine(line);
    const title = cols[1] || cols[0];
    const artist = cols[3] || cols[2] || "";
    if (!title) continue;
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(`${artist} ${title}`.trim())}&limit=1`);
      const data = await res.json();
      if (data.items && data.items[0]) tracks.push(data.items[0]);
    } catch (_) {}
  }

  if (tracks.length) {
    const plName = file.name.replace(/\.csv$/i, "");
    state.playlists.push({ name: plName, tracks });
    saveState();
    emit("playlists:change");
    showToast(`Importerade ${tracks.length} låtar till "${plName}"!`);
  } else {
    showToast("Kunde inte matcha låtar (kräver /api/search på Netlify).");
  }
  e.target.value = "";
}
