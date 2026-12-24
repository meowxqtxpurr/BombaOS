// BombaOS v5.1 — BombaQuiz (Async Auto-Musikquiz + 120-Question Classic/Mega Quiz + Live Timer + Studio)

import { GENRES, LIBRARY } from "../core/data.js";
import { state, saveState, esc, trackThumb, setAccent, emit, on } from "../core/store.js";
import { openWindow, toggleTvFullscreen } from "../core/windows.js";
import { playBlindClip, pausePlayback, exitBlindMode } from "../core/player.js";
import { openModal, showToast } from "../core/modal.js";
import { playCorrect, playWrong, playDrumroll, playFanfare, playBeep } from "../core/sound.js";

let activeTab = "classic"; // 'music' | 'classic' | 'studio'

// Auto-Musikquiz state
let mqSource = "all";
let mqDuration = 15;
let mqPool = [];
let mqCurrent = null;
let mqRevealed = false;
let mqLoading = false;
let mqTimeLeft = 0;
let mqTimerId = null;

// Classic & Mega Quiz state
let cqActiveQuiz = null; // { title, questions }
let cqQIdx = 0;
let cqRunning = false;
let cqPicked = null;
let cqScore = 0;
let cqUseTimer = true;
let cqTimeLeft = 20;
let cqTimerId = null;
let cqMegaCount = 15; // number or 'all'

// Studio state
let studioQuizIdx = -1; // -1 = Alla frågor across all quizzes
let studioFilter = "";

export function initQuizApp() {
  const tvBtn = document.getElementById("btnQuizTvMode");
  if (tvBtn) {
    tvBtn.onclick = () => toggleTvFullscreen("quiz", tvBtn);
  }
  document.getElementById("quizJsonInput").onchange = handleQuizImport;
  on("data:sync", () => {
    cqRunning = false;
    cqActiveQuiz = null;
    studioQuizIdx = -1;
    renderQuizApp();
  });
  renderQuizApp();
}

export function openQuizApp(tab = "classic") {
  activeTab = tab;
  setAccent("gaming");
  openWindow("quiz");
  renderQuizApp();
}

function stopMusicQuizTimer() {
  clearInterval(mqTimerId);
  mqTimerId = null;
}

function stopClassicTimer() {
  clearInterval(cqTimerId);
  cqTimerId = null;
}

function renderQuizApp() {
  const root = document.getElementById("quizWindowBody");
  if (!root) return;

  const totalQ = state.quizzes.reduce((s, q) => s + q.questions.length, 0);

  root.innerHTML = `
    <div class="app-tabs">
      <button class="app-tab ${activeTab === "music" ? "active" : ""}" data-qtab="music">🎵 Auto-Musikquiz (${LIBRARY.length} låtar)</button>
      <button class="app-tab ${activeTab === "classic" ? "active" : ""}" data-qtab="classic">⚡ Spela Quiz (${totalQ} frågor)</button>
      <button class="app-tab ${activeTab === "studio" ? "active" : ""}" data-qtab="studio">🛠 Quiz Studio (Skapa eget)</button>
    </div>
    <div id="quizTabContent"></div>
  `;

  root.querySelectorAll("[data-qtab]").forEach(btn => {
    btn.onclick = () => {
      stopMusicQuizTimer();
      stopClassicTimer();
      activeTab = btn.dataset.qtab;
      renderQuizApp();
    };
  });

  if (activeTab === "music") renderAutoMusicQuiz();
  else if (activeTab === "classic") renderClassicQuiz();
  else renderQuizStudio();
}

/* ================= 1. AUTO-MUSIKQUIZ ================= */
function getMusicQuizPool(source) {
  if (source === "all") return [...LIBRARY];
  if (source.startsWith("pl:")) {
    const idx = Number(source.slice(3));
    return [...(state.playlists[idx]?.tracks || [])];
  }
  return LIBRARY.filter(t => t.genre === source);
}

function renderAutoMusicQuiz() {
  const box = document.getElementById("quizTabContent");

  const sourceOptions = [
    `<option value="all" ${mqSource === "all" ? "selected" : ""}>Hela biblioteket (${LIBRARY.length} låtar)</option>`,
    ...GENRES.map(g => {
      const c = LIBRARY.filter(t => t.genre === g.id).length;
      return `<option value="${esc(g.id)}" ${mqSource === g.id ? "selected" : ""}>Genre: ${esc(g.name)} (${c})</option>`;
    }),
    ...state.playlists.map((pl, i) => `<option value="pl:${i}" ${mqSource === `pl:${i}` ? "selected" : ""}>Spellista: ${esc(pl.name)} (${pl.tracks.length})</option>`)
  ].join("");

  box.innerHTML = `
    <div class="quiz-stage">
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <select class="field-select" id="mqSourceSel" style="width:auto;min-width:240px;">${sourceOptions}</select>
          <select class="field-select" id="mqDurSel" style="width:auto;">
            <option value="10" ${mqDuration === 10 ? "selected" : ""}>10 sek klipp</option>
            <option value="15" ${mqDuration === 15 ? "selected" : ""}>15 sek klipp</option>
            <option value="25" ${mqDuration === 25 ? "selected" : ""}>25 sek klipp</option>
          </select>
        </div>
        <button class="btn-primary" id="btnStartMqRound" ${mqLoading ? "disabled" : ""}>${mqLoading ? "Laddar…" : "▶ Ny hemlig låt"}</button>
      </div>

      <div class="blind-music-box">
        ${
          mqLoading
            ? `
            <div class="quiz-timer-ring">…</div>
            <div class="display" style="font-size:24px;font-weight:700;">Hämtar hemlig låt…</div>
            <p class="hero-sub">Kör dolda ljudmotorn — gör er redo att gissa!</p>
          `
            : !mqCurrent
            ? `
            <div class="quiz-timer-ring">♪</div>
            <div class="display" style="font-size:26px;font-weight:700;">Gissa låten &amp; artisten!</div>
            <p class="hero-sub" style="max-width:520px;">BombaOS drar en slumpad låt från dina ${LIBRARY.length} låtar eller valfri importerad spellista och spelar ljudet helt dolt bakom skärmen.</p>
          `
            : !mqRevealed
            ? `
            <div class="quiz-timer-ring" id="mqTimerRing">${mqTimeLeft > 0 ? mqTimeLeft : "✓"}</div>
            <div class="display" style="font-size:28px;font-weight:700;">Vad heter låten och artisten?</div>
            <p class="hero-sub">Ljudet rullar dolt i bakgrunden — diskutera i lagen!</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:6px;">
              <button class="btn-primary" id="btnRevealMq">👁 Avslöja facit</button>
              <button class="btn-ghost" id="btnStopMqAudio">⏸ Pausa ljud</button>
              <button class="btn-ghost" id="btnReplayMq">↻ Spela klipp igen</button>
            </div>
          `
            : `
            <img src="${trackThumb(mqCurrent)}" alt="" style="width:220px;border-radius:14px;border:1px solid var(--border-strong);box-shadow:var(--shadow-card);" />
            <div class="mono" style="font-size:11px;color:#c4b5fd;letter-spacing:0.12em;">FACIT</div>
            <div class="display" style="font-size:32px;font-weight:700;">${esc(mqCurrent.title)}</div>
            <div style="font-size:18px;color:var(--muted);">${esc(mqCurrent.artist || mqCurrent.channel || "")}</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:8px;">
              ${state.teams
                .map((t, i) => `<button class="pill-btn" data-mq-pt="${i}">+1p till ${esc(t.name)} (${t.score})</button>`)
                .join("")}
            </div>
            <div style="display:flex;gap:10px;margin-top:8px;">
              <button class="btn-primary" id="btnNextMq">Nästa hemliga låt →</button>
              <button class="btn-ghost" id="btnStopMqAudio">⏸ Tysta</button>
            </div>
          `
        }
      </div>
    </div>
  `;

  document.getElementById("mqSourceSel").onchange = (e) => {
    mqSource = e.target.value;
    mqPool = [];
  };
  document.getElementById("mqDurSel").onchange = (e) => {
    mqDuration = Number(e.target.value);
  };

  const startRound = async () => {
    stopMusicQuizTimer();
    if (!mqPool.length) {
      mqPool = getMusicQuizPool(mqSource).sort(() => Math.random() - 0.5);
    }
    if (!mqPool.length) {
      showToast("Vald lista har inga låtar.");
      return;
    }

    mqCurrent = mqPool.pop();
    mqRevealed = false;
    mqLoading = true;
    mqTimeLeft = mqDuration;
    renderAutoMusicQuiz();

    const startSec = 18 + Math.floor(Math.random() * 24);
    const ok = await playBlindClip(mqCurrent, startSec);
    mqLoading = false;

    if (!ok) {
      mqCurrent = null;
      showToast("Kunde inte ladda hemlig låt (kontrollera /api/search).");
      renderAutoMusicQuiz();
      return;
    }

    renderAutoMusicQuiz();
    mqTimerId = setInterval(() => {
      mqTimeLeft -= 1;
      const ring = document.getElementById("mqTimerRing");
      if (ring) ring.textContent = mqTimeLeft > 0 ? String(mqTimeLeft) : "0";
      if (mqTimeLeft <= 3 && mqTimeLeft > 0) playBeep(false);
      if (mqTimeLeft <= 0) {
        stopMusicQuizTimer();
        playBeep(true);
        pausePlayback();
      }
    }, 1000);
  };

  document.getElementById("btnStartMqRound").onclick = startRound;
  const nextBtn = document.getElementById("btnNextMq");
  if (nextBtn) nextBtn.onclick = startRound;

  const revealBtn = document.getElementById("btnRevealMq");
  if (revealBtn) {
    revealBtn.onclick = () => {
      stopMusicQuizTimer();
      playDrumroll();
      setTimeout(() => {
        mqRevealed = true;
        playCorrect();
        renderAutoMusicQuiz();
      }, 650);
    };
  }

  const stopBtn = document.getElementById("btnStopMqAudio");
  if (stopBtn) {
    stopBtn.onclick = () => {
      stopMusicQuizTimer();
      pausePlayback();
      exitBlindMode();
    };
  }

  const replayBtn = document.getElementById("btnReplayMq");
  if (replayBtn) {
    replayBtn.onclick = () => {
      if (mqCurrent) playBlindClip(mqCurrent, 25);
    };
  }

  box.querySelectorAll("[data-mq-pt]").forEach(btn => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.mqPt);
      if (state.teams[idx]) {
        state.teams[idx].score += 1;
        saveState();
        playCorrect();
        emit("teams:change");
        renderAutoMusicQuiz();
      }
    };
  });
}

/* ================= 2. KLASSISKT QUIZ & SLUMPAT MEGA-QUIZ ================= */
function startClassicQuestionTimer(seconds) {
  stopClassicTimer();
  if (!cqUseTimer) return;
  cqTimeLeft = seconds || 20;
  cqTimerId = setInterval(() => {
    cqTimeLeft -= 1;
    const el = document.getElementById("cqTimerVal");
    if (el) el.textContent = `${Math.max(0, cqTimeLeft)}s`;
    if (cqTimeLeft <= 3 && cqTimeLeft > 0) playBeep(false);
    if (cqTimeLeft <= 0) {
      stopClassicTimer();
      playWrong();
      cqPicked = -1; // Time up — reveal answer
      renderClassicQuiz();
    }
  }, 1000);
}

function renderClassicQuiz() {
  const box = document.getElementById("quizTabContent");
  const totalQ = state.quizzes.reduce((s, q) => s + q.questions.length, 0);

  if (!cqRunning || !cqActiveQuiz) {
    box.innerHTML = `
      <div class="quiz-stage">
        <!-- MEGA-QUIZ LAUNCHER -->
        <div class="glass-panel" style="border-color:rgba(139,92,246,0.45);background:linear-gradient(135deg, rgba(139,92,246,0.16), rgba(14,16,22,0.9));">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <div class="section-kicker" style="color:#c4b5fd;">⚡ Slumpat Mega-Quiz</div>
              <div class="display" style="font-size:22px;font-weight:700;margin-top:4px;">Blanda fritt ur alla ${totalQ} frågor</div>
              <div class="hero-sub">Perfekt för en helkväll — varje runda drar en unik mix från alla ${state.quizzes.length} kategorier.</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <select class="field-select" id="cqMegaLen" style="width:auto;">
                <option value="10" ${cqMegaCount === 10 ? "selected" : ""}>10 frågor</option>
                <option value="15" ${cqMegaCount === 15 ? "selected" : ""}>15 frågor</option>
                <option value="25" ${cqMegaCount === 25 ? "selected" : ""}>25 frågor</option>
                <option value="40" ${cqMegaCount === 40 ? "selected" : ""}>40 frågor</option>
                <option value="all" ${cqMegaCount === "all" ? "selected" : ""}>Alla (${totalQ} frågor)</option>
              </select>
              <button class="pill-btn" id="btnToggleCqTimer">Timer: ${cqUseTimer ? "PÅ (20s)" : "AV"}</button>
              <button class="pill-btn" id="btnBrowseAllQuestions">📋 Visa alla ${totalQ}</button>
              <button class="btn-primary" id="btnStartMega">▶ Starta Mega-Quiz</button>
            </div>
          </div>
        </div>

        <div class="section-kicker">Eller välj ett tema (${state.quizzes.length} quiz • ${totalQ} frågor)</div>
        <div class="grid-2">
          ${state.quizzes
            .map(
              (qz, i) => `
              <div class="glass-panel" style="gap:10px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <span class="mono muted-xs" style="color:#c4b5fd;">${esc(qz.category || "Tema")}</span>
                  <span class="mono muted-xs">${qz.questions.length} frågor</span>
                </div>
                <div class="display" style="font-size:19px;font-weight:700;">${esc(qz.title)}</div>
                <div class="hero-sub" style="font-size:12.5px;">${esc(qz.desc || "Eget quiz")}</div>
                <div style="display:flex;justify-content:flex-end;margin-top:auto;">
                  <button class="btn-primary" data-play-qz="${i}">▶ Spela</button>
                </div>
              </div>`
            )
            .join("")}
        </div>
      </div>
    `;

    document.getElementById("cqMegaLen").onchange = (e) => {
      cqMegaCount = e.target.value === "all" ? "all" : Number(e.target.value);
    };
    document.getElementById("btnToggleCqTimer").onclick = () => {
      cqUseTimer = !cqUseTimer;
      renderClassicQuiz();
    };
    document.getElementById("btnBrowseAllQuestions").onclick = () => {
      studioQuizIdx = -1;
      studioFilter = "";
      activeTab = "studio";
      renderQuizApp();
    };
    document.getElementById("btnStartMega").onclick = () => {
      const pool = state.quizzes.flatMap(q => q.questions.map(item => ({ ...item, cat: q.category || q.title })));
      const targetLen = cqMegaCount === "all" ? pool.length : Math.min(cqMegaCount, pool.length);
      const picked = pool.sort(() => Math.random() - 0.5).slice(0, targetLen);
      cqActiveQuiz = { title: `Mega-Quiz (${picked.length} frågor)`, questions: picked };
      cqQIdx = 0;
      cqScore = 0;
      cqPicked = null;
      cqRunning = true;
      renderClassicQuiz();
      startClassicQuestionTimer(picked[0]?.seconds || 20);
    };

    box.querySelectorAll("[data-play-qz]").forEach(btn => {
      btn.onclick = () => {
        const qz = state.quizzes[Number(btn.dataset.playQz)];
        if (!qz || !qz.questions.length) return showToast("Detta quiz har inga frågor än.");
        cqActiveQuiz = {
          title: qz.title,
          questions: [...qz.questions].sort(() => Math.random() - 0.5)
        };
        cqQIdx = 0;
        cqScore = 0;
        cqPicked = null;
        cqRunning = true;
        renderClassicQuiz();
        startClassicQuestionTimer(cqActiveQuiz.questions[0]?.seconds || 20);
      };
    });
    return;
  }

  if (cqQIdx >= cqActiveQuiz.questions.length) {
    stopClassicTimer();
    playFanfare();
    box.innerHTML = `
      <div class="quiz-stage">
        <div class="blind-music-box">
          <div class="mono" style="color:#c4b5fd;">QUIZ AVSLUTAT</div>
          <div class="display" style="font-size:38px;font-weight:700;">${cqScore} / ${cqActiveQuiz.questions.length} rätt!</div>
          <p class="hero-sub">${esc(cqActiveQuiz.title)}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <button class="btn-primary" id="btnRestartCq">↻ Spela igen</button>
            <button class="btn-ghost" id="btnBackCq">Tillbaka till alla quiz</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById("btnRestartCq").onclick = () => {
      cqQIdx = 0;
      cqScore = 0;
      cqPicked = null;
      cqActiveQuiz.questions.sort(() => Math.random() - 0.5);
      renderClassicQuiz();
      startClassicQuestionTimer(cqActiveQuiz.questions[0]?.seconds || 20);
    };
    document.getElementById("btnBackCq").onclick = () => { cqRunning = false; renderClassicQuiz(); };
    return;
  }

  const item = cqActiveQuiz.questions[cqQIdx];
  const letters = ["A", "B", "C", "D"];

  box.innerHTML = `
    <div class="quiz-stage">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <span class="mono" style="color:#c4b5fd;">${esc(cqActiveQuiz.title)} • FRÅGA ${cqQIdx + 1} / ${cqActiveQuiz.questions.length}${item.cat ? " • " + esc(item.cat) : ""}</span>
        <div style="display:flex;align-items:center;gap:8px;">
          ${cqUseTimer ? `<span class="pill-btn sm mono" id="cqTimerVal" style="border-color:rgba(139,92,246,0.5);color:#ede9fe;">⏱ ${cqPicked === null ? cqTimeLeft + "s" : "KLAR"}</span>` : ""}
          <button class="pill-btn sm" id="btnExitCq">Avsluta</button>
        </div>
      </div>

      <div class="blind-music-box" style="align-items:stretch;text-align:left;">
        <div class="display" style="font-size:clamp(22px, 3vw, 32px);font-weight:700;line-height:1.25;">${esc(item.q)}</div>
        <div class="quiz-options-grid">
          ${item.options
            .map((opt, i) => {
              let cls = "";
              if (cqPicked !== null) {
                if (i === item.answer) cls = "correct";
                else if (i === cqPicked) cls = "wrong";
              }
              return `
                <button class="quiz-opt-btn ${cls}" data-cq-opt="${i}" ${cqPicked !== null ? "disabled" : ""}>
                  <span class="quiz-opt-letter">${letters[i]}</span>
                  <span>${esc(opt)}</span>
                </button>`;
            })
            .join("")}
        </div>
        ${
          cqPicked !== null
            ? `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:8px;">
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${state.teams
                    .map((t, i) => `<button class="pill-btn sm" data-cq-pt="${i}">+1p ${esc(t.name)} (${t.score})</button>`)
                    .join("")}
                </div>
                <button class="btn-primary" id="btnNextCqQ">Nästa fråga →</button>
               </div>`
            : ""
        }
      </div>
    </div>
  `;

  document.getElementById("btnExitCq").onclick = () => {
    stopClassicTimer();
    cqRunning = false;
    renderClassicQuiz();
  };

  box.querySelectorAll("[data-cq-opt]").forEach(btn => {
    btn.onclick = () => {
      stopClassicTimer();
      cqPicked = Number(btn.dataset.cqOpt);
      if (cqPicked === item.answer) {
        cqScore += 1;
        playCorrect();
      } else {
        playWrong();
      }
      renderClassicQuiz();
    };
  });

  box.querySelectorAll("[data-cq-pt]").forEach(btn => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.cqPt);
      if (state.teams[idx]) {
        state.teams[idx].score += 1;
        saveState();
        playCorrect();
        emit("teams:change");
        renderClassicQuiz();
      }
    };
  });

  const nextQ = document.getElementById("btnNextCqQ");
  if (nextQ) {
    nextQ.onclick = () => {
      cqQIdx += 1;
      cqPicked = null;
      renderClassicQuiz();
      if (cqQIdx < cqActiveQuiz.questions.length) {
        startClassicQuestionTimer(cqActiveQuiz.questions[cqQIdx]?.seconds || 20);
      }
    };
  }
}

/* ================= 3. QUIZ STUDIO (SKAPA + VISA ALLA FRÅGOR + JSON EXPORT/IMPORT) ================= */
function renderQuizStudio() {
  const box = document.getElementById("quizTabContent");
  const totalQ = state.quizzes.reduce((s, q) => s + q.questions.length, 0);
  const showingAll = studioQuizIdx === -1;
  const qz = showingAll ? state.quizzes[0] : (state.quizzes[studioQuizIdx] || state.quizzes[0]);

  const rawRows = showingAll
    ? state.quizzes.flatMap((q, qi) =>
        q.questions.map((item, idx) => ({ item, idx, quizIdx: qi, quizTitle: q.title, cat: q.category || q.title }))
      )
    : (qz?.questions || []).map((item, idx) => ({
        item,
        idx,
        quizIdx: studioQuizIdx,
        quizTitle: qz.title,
        cat: qz.category || qz.title
      }));

  const qLower = (studioFilter || "").trim().toLowerCase();
  const filteredRows = qLower
    ? rawRows.filter(
        r =>
          `${r.item.q} ${(r.item.options || []).join(" ")} ${r.quizTitle} ${r.cat}`.toLowerCase().includes(qLower)
      )
    : rawRows;

  box.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
      <div class="preset-chips">
        <button class="pill-btn" data-st-qz="-1" style="${
          showingAll ? "border-color:#8b5cf6;background:rgba(139,92,246,0.22);color:#ede9fe;" : ""
        }">📋 Alla frågor (${totalQ})</button>
        ${state.quizzes
          .map(
            (q, i) => `
            <button class="pill-btn" data-st-qz="${i}" style="${
              i === studioQuizIdx ? "border-color:#8b5cf6;background:rgba(139,92,246,0.22);color:#ede9fe;" : ""
            }">${esc(q.title)} (${q.questions.length})</button>`
          )
          .join("")}
        <button class="pill-btn" id="btnCreateQuiz">+ Nytt quiz</button>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="pill-btn" id="btnExportQuiz">⬇ Exportera JSON</button>
        <button class="pill-btn" id="btnImportQuiz">⬆ Importera JSON</button>
      </div>
    </div>

    <div class="studio-grid">
      <div class="glass-panel">
        <div class="section-kicker">${showingAll ? "Lägg till ny fråga" : `Lägg till fråga i "${esc(qz.title)}"`}</div>
        <form id="studioAddQForm" style="display:flex;flex-direction:column;gap:10px;">
          ${
            showingAll
              ? `<select class="field-select" id="sqTargetQuiz">
                  ${state.quizzes.map((q, i) => `<option value="${i}">${esc(q.title)} (${q.questions.length})</option>`).join("")}
                </select>`
              : ""
          }
          <input class="field-input" id="sqText" placeholder="Skriv frågan här…" required />
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <input class="field-input" id="sqA" placeholder="Alternativ A" required />
            <input class="field-input" id="sqB" placeholder="Alternativ B" required />
            <input class="field-input" id="sqC" placeholder="Alternativ C" required />
            <input class="field-input" id="sqD" placeholder="Alternativ D" required />
          </div>
          <div style="display:flex;gap:10px;align-items:center;">
            <label class="field-label" for="sqAns">Rätt svar:</label>
            <select class="field-select" id="sqAns" style="width:auto;">
              <option value="0">Alternativ A</option>
              <option value="1">Alternativ B</option>
              <option value="2">Alternativ C</option>
              <option value="3">Alternativ D</option>
            </select>
            <button type="submit" class="btn-primary" style="margin-left:auto;">+ Spara fråga</button>
          </div>
        </form>
      </div>

      <div class="glass-panel" style="max-height:60vh;overflow-y:auto;">
        <div class="overview-toolbar" style="margin-bottom:8px;">
          <div class="section-kicker">${showingAll ? `Alla quizfrågor (${filteredRows.length} / ${totalQ})` : `Frågor i detta quiz (${filteredRows.length} / ${qz.questions.length})`}</div>
        </div>
        <input class="overview-search" id="studioSearchInput" type="text" placeholder="Sök bland alla frågor, svar eller kategorier…" value="${esc(studioFilter)}" style="margin-bottom:8px;" />
        ${
          filteredRows.length
            ? filteredRows
                .map(
                  (row, displayIdx) => `
                  <div class="quiz-question-row">
                    <div style="min-width:0;">
                      ${showingAll ? `<div class="mono muted-xs" style="color:#c4b5fd;margin-bottom:2px;">${esc(row.cat)} • ${esc(row.quizTitle)}</div>` : ""}
                      <div style="font-size:12.5px;font-weight:700;">${displayIdx + 1}. ${esc(row.item.q)}</div>
                      <div class="muted-xs" style="color:#a7f3d0;margin-top:2px;">Rätt: ${esc(row.item.options[row.item.answer] || "")}</div>
                    </div>
                    <button class="icon-btn sm danger" data-del-sq="${row.idx}" data-del-qz="${row.quizIdx}" title="Ta bort fråga">✕</button>
                  </div>`
                )
                .join("")
            : `<div class="muted-xs">${qLower ? `Inga frågor matchar "${esc(studioFilter)}".` : "Inga frågor än — lägg till din första till vänster!"}</div>`
        }
      </div>
    </div>
  `;

  const searchInput = document.getElementById("studioSearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      studioFilter = e.target.value;
      const pos = e.target.selectionStart;
      renderQuizStudio();
      const nextInput = document.getElementById("studioSearchInput");
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(pos, pos);
      }
    });
  }

  box.querySelectorAll("[data-st-qz]").forEach(btn => {
    btn.onclick = () => {
      studioQuizIdx = Number(btn.dataset.stQz);
      renderQuizStudio();
    };
  });

  document.getElementById("studioAddQForm").onsubmit = (e) => {
    e.preventDefault();
    const targetIdx = showingAll ? Number(document.getElementById("sqTargetQuiz")?.value || 0) : studioQuizIdx;
    const targetQuiz = state.quizzes[targetIdx] || state.quizzes[0];
    const q = document.getElementById("sqText").value.trim();
    const options = [
      document.getElementById("sqA").value.trim(),
      document.getElementById("sqB").value.trim(),
      document.getElementById("sqC").value.trim(),
      document.getElementById("sqD").value.trim()
    ];
    const answer = Number(document.getElementById("sqAns").value);
    if (!q || options.some(o => !o)) return;
    targetQuiz.questions.push({ q, options, answer, seconds: 20 });
    saveState();
    emit("quizzes:change");
    renderQuizApp();
    showToast(`La till frågan i "${targetQuiz.title}"!`);
  };

  box.querySelectorAll("[data-del-sq]").forEach(btn => {
    btn.onclick = () => {
      const targetQuiz = state.quizzes[Number(btn.dataset.delQz)];
      if (!targetQuiz) return;
      targetQuiz.questions.splice(Number(btn.dataset.delSq), 1);
      saveState();
      emit("quizzes:change");
      renderQuizApp();
    };
  });

  document.getElementById("btnCreateQuiz").onclick = () => {
    openModal({
      title: "Skapa nytt eget quiz",
      submitLabel: "Skapa quiz",
      fields: [
        { name: "title", label: "Quiz-titel", placeholder: "t.ex. Fredagsfesten Special" },
        { name: "category", label: "Kategori", placeholder: "t.ex. Gänget" },
        { name: "desc", label: "Kort beskrivning", placeholder: "t.ex. 10 frågor om gänget & 90-talet" }
      ],
      onSubmit: ({ title, category, desc }) => {
        if (!title) return;
        state.quizzes.push({
          id: "qz_" + Date.now(),
          title,
          category: category || "Eget",
          desc: desc || "Eget BombaQuiz",
          questions: []
        });
        studioQuizIdx = state.quizzes.length - 1;
        saveState();
        emit("quizzes:change");
        renderQuizApp();
        showToast(`Skapade quizet "${title}"!`);
      }
    });
  };

  document.getElementById("btnExportQuiz").onclick = () => {
    const payload = showingAll ? { title: "BombaOS Alla Quiz", quizzes: state.quizzes } : qz;
    const fname = showingAll
      ? "bombaquiz-alla.json"
      : `${qz.title.toLowerCase().replace(/[^a-z0-9]+/gi, "-") || "bombaquiz"}.json`;
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fname;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exporterade quiz som JSON-fil!");
  };

  document.getElementById("btnImportQuiz").onclick = () => document.getElementById("quizJsonInput").click();
}

async function handleQuizImport(e) {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!data.title || !Array.isArray(data.questions)) throw new Error("Ogiltigt format");
    state.quizzes.push({
      id: "qz_" + Date.now(),
      title: String(data.title),
      category: String(data.category || "Importerat"),
      desc: String(data.desc || "Importerat quiz"),
      questions: data.questions
    });
    studioQuizIdx = state.quizzes.length - 1;
    saveState();
    emit("quizzes:change");
    renderQuizApp();
    showToast(`Importerade "${data.title}" (${data.questions.length} frågor)!`);
  } catch (_) {
    showToast("Ogiltig JSON-fil för quiz.");
  }
  e.target.value = "";
}
