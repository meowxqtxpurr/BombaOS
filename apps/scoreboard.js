// BombaOS v5.0 — Floating Lag-poängtavla, Timer & Web Audio Soundboard Widget

import { state, saveState, on, esc } from "../core/store.js";
import { openModal, showToast } from "../core/modal.js";
import { playDrumroll, playCorrect, playWrong, playAirhorn, playFanfare, playBeep } from "../core/sound.js";

let timerSeconds = 30;
let timerLeft = 30;
let timerInterval = null;

export function initScoreboard() {
  on("teams:change", renderScoreboard);
  renderScoreboard();
}

export function renderScoreboard() {
  const root = document.getElementById("scoreboardWindowBody");
  if (!root) return;

  root.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:14px;">
      <!-- TEAMS -->
      <div>
        <div class="card-head-row" style="margin-bottom:8px;">
          <span class="section-kicker">Lagpoäng</span>
          <div style="display:flex;gap:5px;">
            <button class="icon-btn sm" id="btnAddTeam">+ Lag</button>
            <button class="icon-btn sm" id="btnResetScores" title="Nollställ poäng">↻</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${state.teams
            .map(
              (t, i) => `
              <div class="score-team-row">
                <span style="font-size:13px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(t.name)}</span>
                <button class="icon-btn sm" data-sc-adj="${i}" data-delta="-1">−</button>
                <span class="score-pts">${t.score}</span>
                <button class="icon-btn sm" data-sc-adj="${i}" data-delta="1">+1</button>
                <button class="icon-btn sm danger" data-sc-del="${i}" title="Ta bort lag">✕</button>
              </div>`
            )
            .join("")}
        </div>
      </div>

      <!-- QUICK TIMER -->
      <div style="padding:11px 12px;border-radius:12px;background:rgba(255,255,255,0.035);border:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <div>
          <div class="mono muted-xs">TIMER</div>
          <div class="mono" id="sbTimerVal" style="font-size:22px;font-weight:700;color:var(--theme-accent-text);">${String(timerLeft).padStart(2, "0")}s</div>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          <button class="icon-btn sm" data-set-t="15">15s</button>
          <button class="icon-btn sm" data-set-t="30">30s</button>
          <button class="icon-btn sm" id="btnToggleTimer">${timerInterval ? "⏸" : "▶"}</button>
        </div>
      </div>

      <!-- SOUNDBOARD -->
      <div>
        <div class="section-kicker" style="margin-bottom:8px;">Soundboard</div>
        <div class="soundboard-grid">
          <button class="sfx-btn" data-sfx="drumroll">🥁 Trumvirvel</button>
          <button class="sfx-btn" data-sfx="correct">✓ Rätt svar</button>
          <button class="sfx-btn" data-sfx="wrong">✕ Fel-buzzer</button>
          <button class="sfx-btn" data-sfx="airhorn">📣 Lufthorn</button>
          <button class="sfx-btn" data-sfx="fanfare">★ Fanfar</button>
          <button class="sfx-btn" data-sfx="beep">⏱ Pip</button>
        </div>
      </div>
    </div>
  `;

  root.querySelectorAll("[data-sc-adj]").forEach(btn => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.scAdj);
      const delta = Number(btn.dataset.delta);
      state.teams[idx].score = Math.max(0, state.teams[idx].score + delta);
      saveState();
      if (delta > 0) playBeep(true);
      renderScoreboard();
    };
  });

  root.querySelectorAll("[data-sc-del]").forEach(btn => {
    btn.onclick = () => {
      if (state.teams.length <= 1) return showToast("Minst 1 lag behövs.");
      state.teams.splice(Number(btn.dataset.scDel), 1);
      saveState();
      renderScoreboard();
    };
  });

  document.getElementById("btnAddTeam").onclick = () => {
    openModal({
      title: "Lägg till lag / spelare",
      submitLabel: "Lägg till",
      fields: [{ name: "name", label: "Lagnamn", placeholder: "t.ex. Lag Dalibomba" }],
      onSubmit: ({ name }) => {
        if (!name) return;
        state.teams.push({ id: "t_" + Date.now(), name, score: 0 });
        saveState();
        renderScoreboard();
      }
    });
  };

  document.getElementById("btnResetScores").onclick = () => {
    state.teams.forEach(t => { t.score = 0; });
    saveState();
    renderScoreboard();
    showToast("Nollställde alla lagpoäng.");
  };

  root.querySelectorAll("[data-set-t]").forEach(btn => {
    btn.onclick = () => {
      clearInterval(timerInterval);
      timerInterval = null;
      timerSeconds = Number(btn.dataset.setT);
      timerLeft = timerSeconds;
      renderScoreboard();
    };
  });

  document.getElementById("btnToggleTimer").onclick = () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      renderScoreboard();
      return;
    }
    if (timerLeft <= 0) timerLeft = timerSeconds;
    timerInterval = setInterval(() => {
      timerLeft -= 1;
      const el = document.getElementById("sbTimerVal");
      if (el) el.textContent = `${String(Math.max(0, timerLeft)).padStart(2, "0")}s`;
      if (timerLeft <= 3 && timerLeft > 0) playBeep(false);
      if (timerLeft <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        playAirhorn();
        renderScoreboard();
      }
    }, 1000);
    renderScoreboard();
  };

  const sfxMap = {
    drumroll: playDrumroll,
    correct: playCorrect,
    wrong: playWrong,
    airhorn: playAirhorn,
    fanfare: playFanfare,
    beep: () => playBeep(true)
  };
  root.querySelectorAll("[data-sfx]").forEach(btn => {
    btn.onclick = () => sfxMap[btn.dataset.sfx]?.();
  });
}
