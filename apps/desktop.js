// BombaOS v5.1 — Multi-Workspace Desktop (10 Genres, Mood Filters, 350 Songs, TV & Expanded Party Deck)

import { MOODS, GENRES, LIBRARY } from "../core/data.js";
import { state, saveState, on, esc, trackThumb, setAccent, getContentTotals } from "../core/store.js";
import { playTrackList, exitPip } from "../core/player.js";
import { openWindow } from "../core/windows.js";
import { openTvChannel, getChannelSchedule, openAddChannelModal } from "./tv.js";
import { openCreatePlaylistModal } from "./mediadeck.js";
import { openPartyDeck } from "./party.js";
import { openQuizApp } from "./quiz.js";
import { showToast } from "../core/modal.js";

export function initDesktop() {
  on("player:track", renderDesktop);
  on("player:state", updateVinylSpin);
  on("playlists:change", renderDesktop);
  on("channels:change", renderDesktop);
  on("party:change", renderDesktop);
  on("quizzes:change", renderDesktop);
  on("data:sync", renderDesktop);

  document.getElementById("desktop").addEventListener("mousemove", (e) => {
    const card = e.target.closest(".art-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });

  renderDesktop();
}

export function switchWorkspace(ws) {
  state.workspace = ws;
  document.querySelectorAll(".ws-btn[data-ws]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.ws === ws);
  });

  if (ws === "tv") setAccent("tv");
  else if (ws === "party") setAccent("party");
  else setAccent(state.activeTrack?.genre || "balkan");

  renderDesktop();
}

export function shuffleAll() {
  const shuffled = [...LIBRARY].sort(() => Math.random() - 0.5);
  playTrackList(shuffled, 0, `Slumpad mix (${LIBRARY.length})`, "music");
}

function updateVinylSpin(playing) {
  const v = document.getElementById("heroVinyl");
  if (v) v.classList.toggle("spinning", Boolean(playing));
}

export function renderDesktop() {
  const root = document.getElementById("desktop");
  if (!root) return;

  if (state.workspace === "tv") renderTvWorkspace(root);
  else if (state.workspace === "party") renderPartyWorkspace(root);
  else renderMusicWorkspace(root);
}

/* ================= WORKSPACE 1: MUSIK ================= */
function renderMusicWorkspace(root) {
  const hero = state.activeTrack || LIBRARY[0];
  const heroGenre = GENRES.find(g => g.id === hero.genre);
  const heroCover = heroGenre ? heroGenre.cover : trackThumb(hero);

  const visibleGenres = state.moodFilter === "all"
    ? GENRES
    : GENRES.filter(g => g.mood === state.moodFilter);

  const totals = getContentTotals();
  const totalCards = totals.cards;
  const totalQuestions = totals.questions;

  root.innerHTML = `
    <!-- SYSTEM TOTAL COUNTERS BAR -->
    <section class="totals-strip" aria-label="Innehållsöversikt">
      <button class="total-stat-chip" id="statOpenSongs">
        <span class="total-stat-val mono">${totals.songs}</span>
        <span class="total-stat-lbl">Låtar (${totals.genres} genrer)</span>
      </button>
      <button class="total-stat-chip" id="statOpenQuizzes">
        <span class="total-stat-val mono">${totals.questions}</span>
        <span class="total-stat-lbl">Quizfrågor (${totals.quizzes} quiz)</span>
      </button>
      <button class="total-stat-chip" id="statOpenCards">
        <span class="total-stat-val mono">${totals.cards}</span>
        <span class="total-stat-lbl">Festkort (${totals.decks} lekar)</span>
      </button>
      <button class="total-stat-chip" id="statOpenWheels">
        <span class="total-stat-val mono">${totals.wheels}</span>
        <span class="total-stat-lbl">Lyckohjul</span>
      </button>
      <button class="pill-btn sm" id="statOpenSettings" title="Slå ihop eller återställ standarddata">⚙ Synka / Återställ data</button>
    </section>

    <!-- BENTO HERO -->
    <section class="bento-hero">
      <div class="hero-card">
        <div class="hero-bg" style="background-image:url('${heroCover}')"></div>
        <div class="hero-scrim"></div>
        <div class="hero-vinyl ${state.isPlaying ? "spinning" : ""}" id="heroVinyl">
          <img src="${trackThumb(hero)}" alt="" />
        </div>
        <div class="hero-content">
          <span class="hero-badge">${state.isPlaying ? "● SPELAR NU" : `★ ${LIBRARY.length} LÅTAR • ${GENRES.length} GENRER`}</span>
          <h1 class="hero-title">${esc(hero.artist || hero.channel || "BombaOS")} — ${esc(hero.title)}</h1>
          <p class="hero-sub">${esc(state.activeTitle || "Direktuppspelning via YouTube")} • Allt från Dalibomba till Alice In Chains, Synth, Svenskt &amp; Gaming</p>
          <div class="hero-actions">
            <button class="btn-primary" id="heroPlayBtn">▶ Spela nu</button>
            <button class="btn-ghost" id="heroShuffleBtn">⚡ Slumpa ${LIBRARY.length} låtar</button>
            <button class="btn-ghost" id="heroOpenDeckBtn">Öppna MediaDeck</button>
          </div>
        </div>
      </div>

      <div class="glass-panel">
        <div class="card-head-row">
          <span class="section-kicker">Snabbstart</span>
          <button class="icon-btn sm" id="btnClearRecent" title="Rensa historik">Rensa</button>
        </div>
        <div class="recent-list">
          ${
            state.recent.length
              ? state.recent
                  .slice(0, 4)
                  .map(
                    (t, i) => `
                  <div class="recent-item" data-recent="${i}">
                    <img src="${trackThumb(t)}" alt="" loading="lazy" />
                    <div style="min-width:0;">
                      <div class="recent-item-title">${esc(t.title)}</div>
                      <div class="recent-item-sub">${esc(t.artist || t.channel || "")}</div>
                    </div>
                    <span style="font-size:11px;color:var(--muted);">▶</span>
                  </div>`
                  )
                  .join("")
              : `<div class="muted-xs" style="padding:16px 4px;">Ingen historik än — välj en genre nedan!</div>`
          }
        </div>
      </div>
    </section>

    <!-- GENRER & STÄMNINGAR -->
    <section>
      <div class="section-head" style="flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <span class="section-kicker">Musikbibliotek • ${LIBRARY.length} låtar</span>
          <div class="mood-pills">
            ${MOODS.map(
              m => `<button class="mood-pill ${state.moodFilter === m.id ? "active" : ""}" data-mood="${esc(m.id)}">${esc(m.label)}</button>`
            ).join("")}
          </div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="pill-btn" id="btnOpenAllLib">♪ Visa alla ${LIBRARY.length}</button>
          <button class="pill-btn" id="btnShuffleAll">⚡ Slumpa allt</button>
        </div>
      </div>
      <div class="grid-4">
        ${visibleGenres
          .map(g => {
            const count = LIBRARY.filter(t => t.genre === g.id).length;
            return `
              <article class="art-card" style="--card-accent:${g.color}" data-genre="${esc(g.id)}">
                <div class="art-bg" style="background-image:url('${g.cover}')"></div>
                <div class="art-scrim"></div>
                <div class="art-content">
                  <div class="art-top">
                    <h2 class="art-title">${esc(g.name)}</h2>
                    <span class="art-count">${count}</span>
                  </div>
                  <p class="art-sub">${esc(g.sub)}</p>
                </div>
              </article>`;
          })
          .join("")}
      </div>
    </section>

    <!-- SPELLISTOR -->
    <section>
      <div class="section-head">
        <span class="section-kicker">Mina spellistor</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="pill-btn" id="btnNewPlaylist">+ Ny spellista</button>
          <button class="pill-btn" id="btnImportCsv">Importera Spotify CSV (obegränsat)</button>
        </div>
      </div>
      <div class="playlist-dock">
        ${
          state.playlists.length === 0
            ? `<span class="pl-empty">Inga egna spellistor ännu — skapa en ny eller importera en 250-låtars CSV direkt.</span>`
            : state.playlists
                .map(
                  (pl, idx) => `
                  <div class="pl-chip" data-pl="${idx}">
                    <span>♪ ${esc(pl.name)}</span>
                    <span class="mono muted-xs">${pl.tracks.length}</span>
                    <span class="pl-del" data-pl-del="${idx}" title="Ta bort lista">✕</span>
                  </div>`
                )
                .join("")
        }
      </div>
    </section>

    <!-- OS APPAR SNABBGENVÄG -->
    <section>
      <div class="section-head">
        <span class="section-kicker">Fler appar i BombaOS</span>
      </div>
      <div class="grid-2">
        <article class="art-card" style="--card-accent:var(--c-tv);min-height:146px;" id="quickLaunchTv">
          <div class="art-bg" style="background-image:url('./assets/card-tv.webp')"></div>
          <div class="art-scrim"></div>
          <div class="art-content">
            <div class="art-top">
              <h2 class="art-title">Svensk TV-tuner</h2>
              <span class="art-count">${state.channels.length} CH</span>
            </div>
            <p class="art-sub">Nyhetsmorgon, Efter fem, TV4 Nyheterna &amp; SVT med sändningstidslinje.</p>
          </div>
        </article>

        <article class="art-card" style="--card-accent:var(--c-party);min-height:146px;" id="quickLaunchParty">
          <div class="art-bg" style="background-image:url('./assets/card-party.webp')"></div>
          <div class="art-scrim"></div>
          <div class="art-content">
            <div class="art-top">
              <h2 class="art-title">Party Deck &amp; BombaQuiz</h2>
              <span class="art-count">${totalCards} KORT • ${totalQuestions} FRÅGOR</span>
            </div>
            <p class="art-sub">${state.wheelPresets.length} lyckohjul, ${state.partyDecks.length} festkortlekar (inkl. 5 Sekunder &amp; Med Andra Ord) + ${state.quizzes.length} quiz &amp; Auto-Musikquiz.</p>
          </div>
        </article>
      </div>
    </section>
  `;

  document.getElementById("statOpenSongs").onclick = () => playTrackList(LIBRARY, 0, "Hela biblioteket", "music");
  document.getElementById("statOpenQuizzes").onclick = () => openQuizApp("classic");
  document.getElementById("statOpenCards").onclick = () => openPartyDeck("cards");
  document.getElementById("statOpenWheels").onclick = () => openPartyDeck("wheel");
  document.getElementById("statOpenSettings").onclick = () => document.getElementById("btnSettings")?.click();

  document.getElementById("heroPlayBtn").onclick = () => {
    const t = state.activeTrack || LIBRARY[0];
    const genreTracks = t.genre ? LIBRARY.filter(x => x.genre === t.genre) : [t];
    const startIdx = Math.max(0, genreTracks.findIndex(x => x.title === t.title && x.artist === t.artist));
    const gObj = GENRES.find(g => g.id === t.genre);
    playTrackList(genreTracks, startIdx, gObj ? gObj.name : state.activeTitle, "music");
  };
  document.getElementById("heroShuffleBtn").onclick = shuffleAll;
  document.getElementById("btnShuffleAll").onclick = shuffleAll;
  document.getElementById("btnOpenAllLib").onclick = () => playTrackList(LIBRARY, 0, "Hela biblioteket", "music");
  document.getElementById("heroOpenDeckBtn").onclick = () => {
    if (state.isPip) exitPip();
    else openWindow("mediadeck");
  };
  document.getElementById("btnClearRecent").onclick = () => {
    state.recent = [];
    saveState();
    renderDesktop();
  };

  root.querySelectorAll("[data-mood]").forEach(btn => {
    btn.onclick = () => {
      state.moodFilter = btn.dataset.mood;
      renderDesktop();
    };
  });

  root.querySelectorAll("[data-recent]").forEach(el => {
    el.onclick = () => playTrackList(state.recent, Number(el.dataset.recent), "Senast spelat", "music");
  });

  root.querySelectorAll("[data-genre]").forEach(el => {
    el.onclick = () => {
      const g = GENRES.find(x => x.id === el.dataset.genre);
      if (g) playTrackList(LIBRARY.filter(t => t.genre === g.id), 0, g.name, "music");
    };
  });

  document.getElementById("btnNewPlaylist").onclick = () => openCreatePlaylistModal(null);
  document.getElementById("btnImportCsv").onclick = () => document.getElementById("csvFileInput").click();

  root.querySelectorAll("[data-pl]").forEach(chip => {
    chip.onclick = (e) => {
      if (e.target.closest("[data-pl-del]")) return;
      const pl = state.playlists[Number(chip.dataset.pl)];
      if (pl && pl.tracks.length) playTrackList(pl.tracks, 0, pl.name, "music");
      else showToast("Spellistan är tom — sök en låt (Ctrl+K) eller spara från MediaDeck!");
    };
  });

  root.querySelectorAll("[data-pl-del]").forEach(del => {
    del.onclick = (e) => {
      e.stopPropagation();
      const idx = Number(del.dataset.plDel);
      const removed = state.playlists.splice(idx, 1)[0];
      saveState();
      renderDesktop();
      showToast(`Tog bort spellistan "${removed?.name || ""}"`);
    };
  });

  document.getElementById("quickLaunchTv").onclick = () => switchWorkspace("tv");
  document.getElementById("quickLaunchParty").onclick = () => switchWorkspace("party");
}

/* ================= WORKSPACE 2: SVENSK TV-TUNER ================= */
function renderTvWorkspace(root) {
  const liveCount = state.channels.filter(ch => getChannelSchedule(ch).isLive).length;

  root.innerHTML = `
    <section class="hero-card" style="min-height:220px;">
      <div class="hero-bg" style="background-image:url('./assets/card-tv.webp')"></div>
      <div class="hero-scrim"></div>
      <div class="hero-content">
        <span class="hero-badge">▣ BROADCAST TUNER • ${liveCount} AKTIVA PASS JUST NU</span>
        <h1 class="hero-title">Svensk TV — Direkt på skrivbordet</h1>
        <p class="hero-sub">Zappa mellan TV4 och SVT med automatisk hämtning av senaste sändningarna. Minimera till PiP så fortsätter sändningen i hörnet.</p>
        <div class="hero-actions">
          <button class="btn-primary" id="btnZapLive">▶ Zappa till aktuell kanal</button>
          <button class="btn-ghost" id="btnAddChannelHero">+ Lägg till egen kanal</button>
        </div>
      </div>
    </section>

    <section>
      <div class="section-head">
        <span class="section-kicker">Kanaler (${state.channels.length})</span>
        <button class="pill-btn" id="btnAddChannel">+ Egen kanal</button>
      </div>
      <div class="grid-4">
        ${state.channels
          .map((ch, idx) => {
            const sched = getChannelSchedule(ch);
            return `
              <article class="tv-card" data-ch="${idx}">
                <div class="tv-top">
                  <div>
                    <div class="tv-ch-num">CH ${String(idx + 1).padStart(2, "0")}</div>
                    <h2 class="tv-name">${esc(ch.name)}</h2>
                  </div>
                  <span class="tv-pill ${sched.isLive ? "live" : ""}">${sched.isLive ? "AKTUELL" : "TV"}</span>
                </div>
                <p class="art-sub">${esc(ch.sub || ch.query)}</p>
                <div class="tv-timeline">
                  <div class="tv-timeline-meta mono">
                    <span>${esc(sched.label)}</span>
                    <span>${sched.isLive ? sched.pct + "%" : "—"}</span>
                  </div>
                  <div class="tv-bar-track">
                    <div class="tv-bar-fill" style="width:${sched.pct}%;"></div>
                  </div>
                </div>
              </article>`;
          })
          .join("")}
      </div>
    </section>
  `;

  document.getElementById("btnAddChannel").onclick = openAddChannelModal;
  document.getElementById("btnAddChannelHero").onclick = openAddChannelModal;
  document.getElementById("btnZapLive").onclick = () => {
    const live = state.channels.find(c => getChannelSchedule(c).isLive) || state.channels[0];
    openTvChannel(live);
  };

  root.querySelectorAll("[data-ch]").forEach(el => {
    el.onclick = () => openTvChannel(state.channels[Number(el.dataset.ch)]);
  });
}

/* ================= WORKSPACE 3: PARTY DECK ================= */
function renderPartyWorkspace(root) {
  const totalCards = state.partyDecks.reduce((sum, d) => sum + d.cards.length, 0);
  const totalQuestions = state.quizzes.reduce((sum, q) => sum + q.questions.length, 0);

  root.innerHTML = `
    <section class="hero-card" style="min-height:230px;">
      <div class="hero-bg" style="background-image:url('./assets/card-party.webp')"></div>
      <div class="hero-scrim"></div>
      <div class="hero-content">
        <span class="hero-badge">✦ PARTY DECK • ${totalCards} FESTKORT • ${totalQuestions} QUIZFRÅGOR</span>
        <h1 class="hero-title">Festspel, Musikquiz &amp; Lyckohjul</h1>
        <p class="hero-sub">Kör musiken i bakgrunden eller i PiP-hörnet samtidigt som rummet spelar BombaWheel, ${state.partyDecks.length} olika festkortlekar eller ${totalQuestions} quizfrågor på stor skärm.</p>
        <div class="hero-actions">
          <button class="btn-primary" id="btnLaunchWheel">🎡 Starta BombaWheel</button>
          <button class="btn-ghost" id="btnLaunchCards">🃏 Kortleken (${totalCards} kort)</button>
          <button class="btn-ghost" id="btnLaunchMegaQuiz">⚡ Quiz (${totalQuestions} frågor)</button>
          <button class="btn-ghost" id="btnLaunchMusicQuiz">🎵 Auto-Musikquiz</button>
        </div>
      </div>
    </section>

    <section>
      <div class="section-head">
        <span class="section-kicker">Festappar</span>
      </div>
      <div class="grid-4">
        <article class="art-card" style="--card-accent:#f43f5e" id="cardWheel">
          <div class="art-bg" style="background-image:url('./assets/card-party.webp')"></div>
          <div class="art-scrim"></div>
          <div class="art-content">
            <div class="art-top">
              <h2 class="art-title">BombaWheel</h2>
              <span class="art-count">${state.wheelPresets.length} HJUL</span>
            </div>
            <p class="art-sub">DJ-kaos, Utmaningar, Slumpa Musikstil, Fest-straff, Quiz-kategori &amp; egna hjul.</p>
          </div>
        </article>

        <article class="art-card" style="--card-accent:#f59e0b" id="cardKortlek">
          <div class="art-bg" style="background-image:url('./assets/card-balkan.webp')"></div>
          <div class="art-scrim"></div>
          <div class="art-content">
            <div class="art-top">
              <h2 class="art-title">Kortleken</h2>
              <span class="art-count">${state.partyDecks.length} LEKAR • ${totalCards}</span>
            </div>
            <p class="art-sub">Jag har aldrig, Mest sannolikt, Pest eller Kolera, Het Debatt, 5 Sekunder! &amp; Med Andra Ord.</p>
          </div>
        </article>

        <article class="art-card" style="--card-accent:#8b5cf6" id="cardQuiz">
          <div class="art-bg" style="background-image:url('./assets/card-gaming.webp')"></div>
          <div class="art-scrim"></div>
          <div class="art-content">
            <div class="art-top">
              <h2 class="art-title">BombaQuiz</h2>
              <span class="art-count">${state.quizzes.length} QUIZ • ${totalQuestions}</span>
            </div>
            <p class="art-sub">${state.quizzes.length} temakategorier, Slumpat Mega-Quiz, Auto-Musikquiz (${LIBRARY.length} låtar) &amp; Quiz Studio.</p>
          </div>
        </article>

        <article class="art-card" style="--card-accent:#10b981" id="cardSoundboard">
          <div class="art-bg" style="background-image:url('./assets/card-hiphop.webp')"></div>
          <div class="art-scrim"></div>
          <div class="art-content">
            <div class="art-top">
              <h2 class="art-title">Poäng &amp; Ljud</h2>
              <span class="art-count">WIDGET</span>
            </div>
            <p class="art-sub">Flytande lag-poängtavla, nedräkningstimer &amp; 6 inbyggda soundboard-ljudeffekter.</p>
          </div>
        </article>
      </div>
    </section>
  `;

  document.getElementById("btnLaunchWheel").onclick = () => openPartyDeck("wheel");
  document.getElementById("btnLaunchCards").onclick = () => openPartyDeck("cards");
  document.getElementById("btnLaunchMegaQuiz").onclick = () => openQuizApp("classic");
  document.getElementById("btnLaunchMusicQuiz").onclick = () => openQuizApp("music");
  document.getElementById("cardWheel").onclick = () => openPartyDeck("wheel");
  document.getElementById("cardKortlek").onclick = () => openPartyDeck("cards");
  document.getElementById("cardQuiz").onclick = () => openQuizApp("classic");
  document.getElementById("cardSoundboard").onclick = () => openWindow("scoreboard");
}
