// BombaOS v5.1 — MediaDeck v2 Window, Unlimited Instant CSV Import, Inline List Search & 10 Genres

import { GENRES, LIBRARY } from "../core/data.js";
import { state, saveState, on, emit, esc, parseCsvLine, extractYouTubeId, trackKey } from "../core/store.js";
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
  document.getElementById("btnPlayPause").onclick = togglePlayPause;
  document.getElementById("btnNext").onclick = nextTrack;
  document.getElementById("btnPrev").onclick = prevTrack;
  document.getElementById("btnAltSource").onclick = switchAltSource;
  document.getElementById("btnToggleDomain").onclick = toggleDomain;
  document.getElementById("btnCinema").onclick = toggleCinema;
  document.getElementById("btnPipDeck").onclick = enterPip;

  document.querySelector('[data-win-close="mediadeck"]').onclick = closeMediaDeck;

  document.getElementById("pipExpandBtn").onclick = exitPip;
  document.getElementById("pipPrevBtn").onclick = prevTrack;
  document.getElementById("pipPlayBtn").onclick = togglePlayPause;
  document.getElementById("pipNextBtn").onclick = nextTrack;
  document.getElementById("pipCloseBtn").onclick = closeMediaDeck;

  document.getElementById("miniTitleBtn").onclick = () => {
    if (state.isPip) exitPip();
    else {
      if (!state.activeList.length) playTrackList(LIBRARY, 0, "Alla låtar", "music");
      else exitPip();
    }
  };
  document.getElementById("miniPlay").onclick = togglePlayPause;
  document.getElementById("miniNext").onclick = nextTrack;
  document.getElementById("miniPip").onclick = () => {
    if (state.isPip) exitPip();
    else enterPip();
  };

  document.querySelectorAll("[data-list-tab]").forEach(btn => {
    btn.onclick = () => {
      state.listTab = btn.dataset.listTab;
      document.querySelectorAll("[data-list-tab]").forEach(b => b.classList.toggle("active", b === btn));
      renderListPane();
    };
  });

  // Inject inline search filter input + visible count above listPane once
  const listCol = document.querySelector(".list-column");
  if (listCol && !document.getElementById("deckListFilter")) {
    const filterBar = document.createElement("div");
    filterBar.className = "list-filter-bar";
    filterBar.innerHTML = `
      <input id="deckListFilter" class="list-filter-input" type="text" placeholder="Filtrera låtar i listan…" autocomplete="off" />
      <span class="mono muted-xs list-filter-count" id="deckListCount"></span>
    `;
    listCol.insertBefore(filterBar, document.getElementById("listPane"));
    document.getElementById("deckListFilter").addEventListener("input", (e) => {
      state.listFilter = e.target.value.trim().toLowerCase();
      renderListPane();
    });
  }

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

  document.getElementById("csvFileInput").onchange = handleCsvImport;

  on("player:track", () => {
    renderSidebar();
    renderListPane();
  });
  on("deck:refresh", () => {
    const f = document.getElementById("deckListFilter");
    if (f) f.value = state.listFilter || "";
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

  const key = trackKey(track);
  let html = state.playlists
    .map((pl, idx) => {
      const exists = pl.tracks.some(t => trackKey(t) === key);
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
      const existingIdx = pl.tracks.findIndex(t => trackKey(t) === key);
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
    `<div class="side-group">Genrer (${GENRES.length})</div>` +
    `<button class="side-item ${state.activeTitle === "Hela biblioteket" ? "active" : ""}" id="sideAllTracks">
      <span>★ Alla låtar</span>
      <span class="mono" style="font-size:10px;">${LIBRARY.length}</span>
    </button>` +
    GENRES.map(g => {
      const count = LIBRARY.filter(t => t.genre === g.id).length;
      return `
        <button class="side-item ${state.activeTitle === g.name ? "active" : ""}" data-side-g="${esc(g.id)}">
          <span>${esc(g.name)}</span>
          <span class="mono" style="font-size:10px;opacity:0.75;">${count}</span>
        </button>`;
    }).join("") +
    `<div class="side-group">Mina spellistor (${state.playlists.length})</div>` +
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

  document.getElementById("sideAllTracks").onclick = () => {
    playTrackList(LIBRARY, 0, "Hela biblioteket", "music");
  };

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

  const tabTracks = document.getElementById("tabTracks");
  if (tabTracks) {
    tabTracks.innerHTML = `Spellista <span class="mono">${state.activeList.length}</span>`;
  }

  const countEl = document.getElementById("deckListCount");

  if (state.listTab === "queue") {
    if (countEl) countEl.textContent = `${state.queue.length} i kö`;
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

  const q = (state.listFilter || "").toLowerCase();
  const indexed = state.activeList
    .map((t, i) => ({ t, i }))
    .filter(({ t }) => !q || `${t.title || ""} ${t.artist || ""} ${t.channel || ""} ${t.genre || ""}`.toLowerCase().includes(q));

  if (countEl) {
    countEl.textContent = q
      ? `${indexed.length} / ${state.activeList.length}`
      : `${state.activeList.length} låtar`;
  }

  if (!indexed.length) {
    pane.innerHTML = `<div style="padding:18px 10px;font-size:12.5px;color:var(--muted);">Inga låtar matchar "${esc(state.listFilter)}".</div>`;
    return;
  }

  pane.innerHTML = indexed
    .map(
      ({ t, i }) => `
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

function guessGenreId(rawGenre) {
  const g = (rawGenre || "").toLowerCase();
  if (g.includes("balkan")) return "balkan";
  if (g.includes("metal")) return "metal";
  if (g.includes("grunge") || g.includes("rock")) return "rock";
  if (g.includes("eurodance") || g.includes("club")) return "eurodance";
  if (g.includes("svensk hip")) return "hiphop";
  if (g.includes("hip hop") || g.includes("rap")) return "rap";
  if (g.includes("electronic") || g.includes("synth")) return "electronic";
  if (g.includes("svenska")) return "svenskt";
  if (g.includes("chill") || g.includes("focus") || g.includes("blues")) return "chill";
  if (g.includes("gaming") || g.includes("soundtrack")) return "gaming";
  return "balkan";
}

// Instant, unlimited CSV import — imports all 55, 250, or 1000+ rows immediately without rate-limiting YouTube
async function handleCsvImport(e) {
  const file = e.target.files[0];
  if (!file) return;

  const text = await file.text();
  const rawLines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
  if (rawLines.length < 2) {
    showToast("CSV-filen verkar tom.");
    e.target.value = "";
    return;
  }

  const header = parseCsvLine(rawLines[0]).map(h => h.toLowerCase());
  const idxTitle = header.findIndex(h => h.includes("track name") || h === "title" || h === "låt");
  const idxArtist = header.findIndex(h => h.includes("artist"));
  const idxAlbum = header.findIndex(h => h.includes("album"));
  const idxGenre = header.findIndex(h => h.includes("genre") || h.includes("category") || h.includes("kategori"));
  const idxUri = header.findIndex(h => h.includes("uri") || h.includes("url") || h.includes("youtube"));

  const colTitle = idxTitle >= 0 ? idxTitle : 1;
  const colArtist = idxArtist >= 0 ? idxArtist : 3;

  const tracks = [];
  const genreBuckets = new Map();

  for (let i = 1; i < rawLines.length; i++) {
    const cols = parseCsvLine(rawLines[i]);
    const title = (cols[colTitle] || cols[0] || "").trim();
    const artist = (cols[colArtist] || cols[2] || "").trim();
    const album = idxAlbum >= 0 ? (cols[idxAlbum] || "").trim() : "";
    const rawGenre = idxGenre >= 0 ? (cols[idxGenre] || "").trim() : "";
    const directId = idxUri >= 0 ? extractYouTubeId(cols[idxUri]) : null;
    if (!title) continue;

    // Reuse known ID if already in built-in LIBRARY
    const known = LIBRARY.find(
      t => t.title.toLowerCase() === title.toLowerCase() && t.artist.toLowerCase() === artist.toLowerCase()
    );

    const track = {
      id: directId || known?.id || "",
      alts: known?.alts ? [...known.alts] : [],
      title,
      artist,
      album,
      genre: known?.genre || guessGenreId(rawGenre),
      csvGenre: rawGenre
    };
    tracks.push(track);

    if (rawGenre) {
      if (!genreBuckets.has(rawGenre)) genreBuckets.set(rawGenre, []);
      genreBuckets.get(rawGenre).push(track);
    }
  }

  if (!tracks.length) {
    showToast("Hittade inga låtar i CSV-filen.");
    e.target.value = "";
    return;
  }

  const baseName = file.name.replace(/\.csv$/i, "");
  e.target.value = "";

  // If the CSV contains multiple genres, let the user choose 1 combined playlist or split by genre!
  if (genreBuckets.size > 1) {
    openModal({
      title: `Importera ${tracks.length} låtar från CSV`,
      desc: `Hittade ${tracks.length} låtar fördelade på ${genreBuckets.size} genrer. Alla låtar laddas direkt utan väntetid och hämtas från YouTube när de spelas.`,
      submitLabel: "Importera nu",
      fields: [
        {
          name: "mode",
          label: "Hur vill du spara dem?",
          type: "select",
          value: "both",
          options: [
            { value: "single", label: `1 hel spellista ("${baseName}" — ${tracks.length} låtar)` },
            { value: "split", label: `Dela upp i ${genreBuckets.size} separata genre-spellistor` },
            { value: "both", label: `Både 1 hel lista + ${genreBuckets.size} genre-listor` }
          ]
        },
        { name: "name", label: "Namn på huvudlista", value: baseName }
      ],
      onSubmit: ({ mode, name }) => {
        const listName = name || baseName;
        if (mode === "single" || mode === "both") {
          state.playlists.push({ name: listName, tracks });
        }
        if (mode === "split" || mode === "both") {
          for (const [gName, gTracks] of genreBuckets.entries()) {
            state.playlists.push({ name: gName, tracks: gTracks });
          }
        }
        saveState();
        emit("playlists:change");
        showToast(`Importerade alla ${tracks.length} låtar direkt!`);
        playTrackList(tracks, 0, listName, "music");
      }
    });
  } else {
    state.playlists.push({ name: baseName, tracks });
    saveState();
    emit("playlists:change");
    showToast(`Importerade alla ${tracks.length} låtar till "${baseName}"!`);
    playTrackList(tracks, 0, baseName, "music");
  }
}
