// BombaOS v5.0 — BombaQuiz (Auto-Musikquiz + Klassiskt Quiz + Quiz Studio + JSON Export/Import)

import { GENRES, LIBRARY } from "../core/data.js";
import { state, saveState, esc, thumb, setAccent, emit } from "../core/store.js";
import { openWindow, toggleTvFullscreen } from "../core/windows.js";
import { playBlindClip, pausePlayback, exitBlindMode } from "../core/player.js";
import { openModal, showToast } from "../core/modal.js";
import { playCorrect, playWrong, playDrumroll, playFanfare, playBeep } from "../core/sound.js";

let activeTab = "music"; // 'music' | 'classic' | 'studio'

// Auto-Musikquiz state
let mqSource = "all";
let mqDuration = 15;
let mqPool = [];
let mqCurrent = null;
let mqRevealed = false;
let mqTimeLeft = 0;
let mqTimerId = null;

// Classic quiz state
let cqIdx = 0;
let cqQIdx = 0;
let cqRunning = false;
let cqPicked = null;
let cqScore = 0;

// Studio state
let studioQuizIdx = 0;

export function initQuizApp() {
  const tvBtn = document.getElementById("btnQuizTvMode");
  if (tvBtn) {
    tvBtn.onclick = () => toggleTvFullscreen("quiz", tvBtn);
  }

  document.getElementById("quizJsonInput").onchange = handleQuizImport;
  renderQuizApp();
}

export function openQuizApp(tab = "music") {
  activeTab = tab;
  setAccent("gaming");
  openWindow("quiz");
  renderQuizApp();
}

function stopMusicQuizTimer() {
  clearInterval(mqTimerId);
  mqTimerId = null;
}

function renderQuizApp() {
  const root = document.getElementById("quizWindowBody");
  if (!root) return;

  root.innerHTML = `
    <div class="app-tabs">
      <button class="app-tab ${activeTab === "music" ? "active" : ""}" data-qtab="music">🎵 Auto-Musikquiz</button>
      <button class="app-tab ${activeTab === "classic" ? "active" : ""}" data-qtab="classic">⚡ Spela Quiz</button>
      <button class="app-tab ${activeTab === "studio" ? "active" : ""}" data-qtab="studio">🛠 Quiz Studio (Skapa eget)</button>
    </div>
    <div id="quizTabContent"></div>
  `;

  root.querySelectorAll("[data-qtab]").forEach(btn => {
    btn.onclick = () => {
      stopMusicQuizTimer();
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
    ...GENRES.map(g => `<option value="${esc(g.id)}" ${mqSource === g.id ? "selected" : ""}>Genre: ${esc(g.name)}</option>`),
    ...state.playlists.map((pl, i) => `<option value="pl:${i}" ${mqSource === `pl:${i}` ? "selected" : ""}>Spellista: ${esc(pl.name)} (${pl.tracks.length})</option>`)
  ].join("");

  box.innerHTML = `
    <div class="quiz-stage">
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <select class="field-select" id="mqSourceSel" style="width:auto;min-width:220px;">${sourceOptions}</select>
          <select class="field-select" id="mqDurSel" style="width:auto;">
            <option value="10" ${mqDuration === 10 ? "selected" : ""}>10 sek klipp</option>
            <option value="15" ${mqDuration === 15 ? "selected" : ""}>15 sek klipp</option>
            <option value="25" ${mqDuration === 25 ? "selected" : ""}>25 sek klipp</option>
          </select>
        </div>
        <button class="btn-primary" id="btnStartMqRound">▶ Ny hemlig låt</button>
      </div>

      <div class="blind-music-box">
        ${
          !mqCurrent
            ? `
            <div class="quiz-timer-ring">♪</div>
            <div class="display" style="font-size:26px;font-weight:700;">Gissa låten &amp; artisten!</div>
            <p class="hero-sub" style="max-width:480px;">BombaOS spelar en slumpad låt från ditt bibliotek helt dolt i bakgrunden. Ingen video eller titel visas förrän du trycker <strong>Avslöja facit</strong>.</p>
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
            <img src="${thumb(mqCurrent.id)}" alt="" style="width:220px;border-radius:14px;border:1px solid var(--border-strong);box-shadow:var(--shadow-card);" />
            <div class="mono" style="font-size:11px;color:#c4b5fd;letter-spacing:0.12em;">FACIT</div>
            <div class="display" style="font-size:32px;font-weight:700;">${esc(mqCurrent.title)}</div>
            <div style="font-size:18px;color:var(--muted);">${esc(mqCurrent.artist || mqCurrent.channel || "")}</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:8px;">
              ${state.teams
                .map(
                  (t, i) => `<button class="pill-btn" data-mq-pt="${i}">+1p till ${esc(t.name)} (${t.score})</button>`
                )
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

  const startRound = () => {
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
    mqTimeLeft = mqDuration;

    // Start playing hidden clip around 20-45s in so it hits chorus/groove quickly
    const startSec = 18 + Math.floor(Math.random() * 24);
    playBlindClip(mqCurrent, startSec);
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

/* ================= 2. KLASSISKT QUIZ ================= */
function renderClassicQuiz() {
  const box = document.getElementById("quizTabContent");
  const quiz = state.quizzes[cqIdx] || state.quizzes[0];

  if (!cqRunning) {
    box.innerHTML = `
      <div class="quiz-stage">
        <div class="section-kicker">Välj ett quiz att köra på skärmen</div>
        <div class="grid-2">
          ${state.quizzes
            .map(
              (qz, i) => `
              <div class="glass-panel" style="gap:12px;">
                <div class="display" style="font-size:20px;font-weight:700;">${esc(qz.title)}</div>
                <div class="hero-sub">${esc(qz.desc || "Eget quiz")}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
                  <span class="mono muted-xs">${qz.questions.length} frågor</span>
                  <button class="btn-primary" data-play-qz="${i}">▶ Starta quiz</button>
                </div>
              </div>`
            )
            .join("")}
        </div>
      </div>
    `;
    box.querySelectorAll("[data-play-qz]").forEach(btn => {
      btn.onclick = () => {
        cqIdx = Number(btn.dataset.playQz);
        cqQIdx = 0;
        cqScore = 0;
        cqPicked = null;
        cqRunning = true;
        renderClassicQuiz();
      };
    });
    return;
  }

  if (cqQIdx >= quiz.questions.length) {
    playFanfare();
    box.innerHTML = `
      <div class="quiz-stage">
        <div class="blind-music-box">
          <div class="mono" style="color:#c4b5fd;">QUIZ AVSLUTAT</div>
          <div class="display" style="font-size:36px;font-weight:700;">${cqScore} / ${quiz.questions.length} rätt!</div>
          <p class="hero-sub">${esc(quiz.title)}</p>
          <div style="display:flex;gap:10px;">
            <button class="btn-primary" id="btnRestartCq">↻ Spela igen</button>
            <button class="btn-ghost" id="btnBackCq">Tillbaka till quizlistan</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById("btnRestartCq").onclick = () => { cqQIdx = 0; cqScore = 0; cqPicked = null; renderClassicQuiz(); };
    document.getElementById("btnBackCq").onclick = () => { cqRunning = false; renderClassicQuiz(); };
    return;
  }

  const item = quiz.questions[cqQIdx];
  const letters = ["A", "B", "C", "D"];

  box.innerHTML = `
    <div class="quiz-stage">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="mono" style="color:#c4b5fd;">${esc(quiz.title)} • FRÅGA ${cqQIdx + 1} / ${quiz.questions.length}</span>
        <button class="pill-btn sm" id="btnExitCq">Avsluta</button>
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
            ? `<div style="display:flex;justify-content:flex-end;margin-top:6px;">
                <button class="btn-primary" id="btnNextCqQ">Nästa fråga →</button>
               </div>`
            : ""
        }
      </div>
    </div>
  `;

  document.getElementById("btnExitCq").onclick = () => { cqRunning = false; renderClassicQuiz(); };

  box.querySelectorAll("[data-cq-opt]").forEach(btn => {
    btn.onclick = () => {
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

  const nextQ = document.getElementById("btnNextCqQ");
  if (nextQ) {
    nextQ.onclick = () => {
      cqQIdx += 1;
      cqPicked = null;
      renderClassicQuiz();
    };
  }
}

/* ================= 3. QUIZ STUDIO (SKAPA + JSON EXPORT/IMPORT) ================= */
function renderQuizStudio() {
  const box = document.getElementById("quizTabContent");
  const qz = state.quizzes[studioQuizIdx] || state.quizzes[0];

  box.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
      <div class="preset-chips">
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
        <div class="section-kicker">Lägg till fråga i "${esc(qz.title)}"</div>
        <form id="studioAddQForm" style="display:flex;flex-direction:column;gap:10px;">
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

      <div class="glass-panel" style="max-height:400px;overflow-y:auto;">
        <div class="section-kicker">Frågor i detta quiz (${qz.questions.length})</div>
        ${
          qz.questions.length
            ? qz.questions
                .map(
                  (item, idx) => `
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:9px 10px;border-radius:10px;background:rgba(255,255,255,0.04);">
                    <div style="min-width:0;">
                      <div style="font-size:12.5px;font-weight:700;">${idx + 1}. ${esc(item.q)}</div>
                      <div class="muted-xs" style="color:#a7f3d0;">Rätt: ${esc(item.options[item.answer] || "")}</div>
                    </div>
                    <button class="icon-btn sm danger" data-del-sq="${idx}">✕</button>
                  </div>`
                )
                .join("")
            : `<div class="muted-xs">Inga frågor än — lägg till din första till vänster!</div>`
        }
      </div>
    </div>
  `;

  box.querySelectorAll("[data-st-qz]").forEach(btn => {
    btn.onclick = () => {
      studioQuizIdx = Number(btn.dataset.stQz);
      renderQuizStudio();
    };
  });

  document.getElementById("studioAddQForm").onsubmit = (e) => {
    e.preventDefault();
    const q = document.getElementById("sqText").value.trim();
    const options = [
      document.getElementById("sqA").value.trim(),
      document.getElementById("sqB").value.trim(),
      document.getElementById("sqC").value.trim(),
      document.getElementById("sqD").value.trim()
    ];
    const answer = Number(document.getElementById("sqAns").value);
    if (!q || options.some(o => !o)) return;
    qz.questions.push({ q, options, answer, seconds: 20 });
    saveState();
    renderQuizStudio();
    showToast("La till frågan i quizet!");
  };

  box.querySelectorAll("[data-del-sq]").forEach(btn => {
    btn.onclick = () => {
      qz.questions.splice(Number(btn.dataset.delSq), 1);
      saveState();
      renderQuizStudio();
    };
  });

  document.getElementById("btnCreateQuiz").onclick = () => {
    openModal({
      title: "Skapa nytt eget quiz",
      submitLabel: "Skapa quiz",
      fields: [
        { name: "title", label: "Quiz-titel", placeholder: "t.ex. Fredagsfesten Special" },
        { name: "desc", label: "Kort beskrivning", placeholder: "t.ex. 10 frågor om gänget & 90-talet" }
      ],
      onSubmit: ({ title, desc }) => {
        if (!title) return;
        state.quizzes.push({ id: "qz_" + Date.now(), title, desc: desc || "Eget BombaQuiz", questions: [] });
        studioQuizIdx = state.quizzes.length - 1;
        saveState();
        renderQuizStudio();
        showToast(`Skapade quizet "${title}"!`);
      }
    });
  };

  document.getElementById("btnExportQuiz").onclick = () => {
    const blob = new Blob([JSON.stringify(qz, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${qz.title.toLowerCase().replace(/[^a-z0-9]+/gi, "-") || "bombaquiz"}.json`;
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
      desc: String(data.desc || "Importerat quiz"),
      questions: data.questions
    });
    studioQuizIdx = state.quizzes.length - 1;
    saveState();
    renderQuizStudio();
    showToast(`Importerade "${data.title}" (${data.questions.length} frågor)!`);
  } catch (_) {
    showToast("Ogiltig JSON-fil för quiz.");
  }
  e.target.value = "";
}
