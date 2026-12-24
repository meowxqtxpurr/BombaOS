// BombaOS v5.1 — Party Deck (7 BombaWheel Presets + 8 Kortlekar + Built-in Card Timer + Team Points)

import { state, saveState, esc, setAccent, emit, on } from "../core/store.js";
import { openWindow, toggleTvFullscreen } from "../core/windows.js";
import { openModal, showToast } from "../core/modal.js";
import { playTick, playFanfare, playBeep, playAirhorn, playCorrect } from "../core/sound.js";

const WHEEL_COLORS = [
  "#f43f5e", "#f59e0b", "#8b5cf6", "#10b981",
  "#38bdf8", "#ec4899", "#eab308", "#6366f1",
  "#14b8a6", "#ef4444"
];

let activeTab = "wheel"; // 'wheel' | 'cards'
let activePresetIdx = 0;
let wheelAngle = 0;
let wheelVel = 0;
let wheelSpinning = false;
let wheelResult = "Klicka på hjulet eller tryck SNURRA!";
let lastSliceIndex = -1;

let activeDeckIdx = -1; // -1 = Kaosmix (alla lekar)
let deckOrder = [];
let deckCursor = 0;
let cardTimerId = null;
let cardTimerLeft = 0;
let cardViewMode = "single"; // 'single' | 'all'
let cardSearch = "";

export function initPartyDeck() {
  const tvBtn = document.getElementById("btnPartyTvMode");
  if (tvBtn) {
    tvBtn.onclick = () => toggleTvFullscreen("party", tvBtn);
  }
  on("data:sync", () => {
    activePresetIdx = 0;
    activeDeckIdx = -1;
    reshuffleDeck();
    renderPartyDeck();
  });
  reshuffleDeck();
  renderPartyDeck();
}

export function openPartyDeck(tab = "wheel") {
  activeTab = tab;
  setAccent("party");
  openWindow("party");
  renderPartyDeck();
}

function stopCardTimer() {
  clearInterval(cardTimerId);
  cardTimerId = null;
}

function getAllCardsPool() {
  const all = [];
  state.partyDecks.forEach((d, deckIdx) => {
    d.cards.forEach((c, cardIdx) => {
      all.push({ text: c, deckName: d.name, color: d.color, timer: d.timer || 0, deckIdx, cardIdx });
    });
  });
  return all;
}

function reshuffleDeck() {
  stopCardTimer();
  if (activeDeckIdx === -1) {
    const all = getAllCardsPool();
    deckOrder = all.sort(() => Math.random() - 0.5);
    deckCursor = 0;
    return;
  }
  const deck = state.partyDecks[activeDeckIdx] || state.partyDecks[0];
  if (!deck) return;
  const resolvedIdx = state.partyDecks[activeDeckIdx] ? activeDeckIdx : 0;
  deckOrder = deck.cards
    .map((c, cardIdx) => ({ text: c, deckName: deck.name, color: deck.color, timer: deck.timer || 0, deckIdx: resolvedIdx, cardIdx }))
    .sort(() => Math.random() - 0.5);
  deckCursor = 0;
}

function renderPartyDeck() {
  const root = document.getElementById("partyWindowBody");
  if (!root) return;

  const totalCards = state.partyDecks.reduce((s, d) => s + d.cards.length, 0);

  root.innerHTML = `
    <div class="app-tabs">
      <button class="app-tab ${activeTab === "wheel" ? "active" : ""}" data-ptab="wheel">🎡 BombaWheel (${state.wheelPresets.length} hjul)</button>
      <button class="app-tab ${activeTab === "cards" ? "active" : ""}" data-ptab="cards">🃏 Kortleken (${state.partyDecks.length} lekar • ${totalCards} kort)</button>
    </div>
    <div id="partyTabContent"></div>
  `;

  root.querySelectorAll("[data-ptab]").forEach(btn => {
    btn.onclick = () => {
      stopCardTimer();
      activeTab = btn.dataset.ptab;
      renderPartyDeck();
    };
  });

  if (activeTab === "wheel") renderWheelView();
  else renderCardsView();
}

/* ================= BOMBAWHEEL ================= */
function renderWheelView() {
  const box = document.getElementById("partyTabContent");
  const preset = state.wheelPresets[activePresetIdx] || state.wheelPresets[0];

  box.innerHTML = `
    <div class="wheel-layout">
      <div class="wheel-stage">
        <div class="wheel-canvas-wrap">
          <div class="wheel-pointer"></div>
          <canvas id="wheelCanvas" width="760" height="760"></canvas>
        </div>
        <div class="wheel-result-banner" id="wheelResultBanner">${esc(wheelResult)}</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
          <button class="btn-primary" id="btnSpinWheel" style="padding:12px 28px;font-size:15px;">🎡 SNURRA HJULET</button>
          <button class="btn-ghost" id="btnEditWheel">✎ Redigera fält</button>
        </div>
      </div>

      <div class="wheel-sidebar">
        <div class="section-kicker">Välj hjul-tema (${state.wheelPresets.length})</div>
        <div class="preset-chips">
          ${state.wheelPresets
            .map(
              (p, i) => `
              <button class="pill-btn ${i === activePresetIdx ? "active" : ""}" data-wpreset="${i}" style="${
                i === activePresetIdx ? "border-color:var(--c-party);background:rgba(244,63,94,0.2);color:#ffe4e6;" : ""
              }">${esc(p.name)}</button>`
            )
            .join("")}
          <button class="pill-btn" id="btnNewWheelPreset">+ Nytt hjul</button>
        </div>

        <div class="section-kicker" style="margin-top:6px;">Fält på hjulet (${preset.items.length})</div>
        <div style="display:flex;flex-direction:column;gap:5px;max-height:260px;overflow-y:auto;">
          ${preset.items
            .map(
              (item, idx) => `
              <div style="display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:9px;background:rgba(255,255,255,0.04);font-size:12.5px;">
                <span style="width:10px;height:10px;border-radius:50%;background:${WHEEL_COLORS[idx % WHEEL_COLORS.length]};flex-shrink:0;"></span>
                <span style="flex:1;">${esc(item)}</span>
              </div>`
            )
            .join("")}
        </div>
      </div>
    </div>
  `;

  drawWheel();

  document.getElementById("btnSpinWheel").onclick = spinWheel;
  document.getElementById("wheelCanvas").onclick = spinWheel;

  box.querySelectorAll("[data-wpreset]").forEach(btn => {
    btn.onclick = () => {
      if (wheelSpinning) return;
      activePresetIdx = Number(btn.dataset.wpreset);
      wheelResult = "Redo att snurra!";
      renderWheelView();
    };
  });

  document.getElementById("btnEditWheel").onclick = () => {
    openModal({
      title: `Redigera "${preset.name}"`,
      desc: "Skriv ett fält per rad (minst 2 rader).",
      submitLabel: "Spara fält",
      fields: [
        { name: "name", label: "Namn på hjulet", value: preset.name },
        { name: "lines", label: "Fält (en per rad)", type: "textarea", rows: 7, value: preset.items.join("\n") }
      ],
      onSubmit: ({ name, lines }) => {
        const items = lines.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
        if (items.length < 2) {
          showToast("Minst 2 fält krävs på hjulet.");
          return;
        }
        preset.name = name || preset.name;
        preset.items = items;
        saveState();
        emit("party:change");
        renderPartyDeck();
        showToast("Uppdaterade lyckohjulet!");
      }
    });
  };

  document.getElementById("btnNewWheelPreset").onclick = () => {
    openModal({
      title: "Skapa eget lyckohjul",
      desc: "Perfekt för egna namn, lag, eller galna utmaningar.",
      submitLabel: "Skapa hjul",
      fields: [
        { name: "name", label: "Namn", placeholder: "t.ex. Kvällens Deltagare" },
        { name: "lines", label: "Fält (en per rad)", type: "textarea", rows: 6, placeholder: "Deltagare 1\nDeltagare 2\nDeltagare 3\nDeltagare 4" }
      ],
      onSubmit: ({ name, lines }) => {
        const items = lines.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
        if (!name || items.length < 2) {
          showToast("Ange ett namn och minst 2 rader.");
          return;
        }
        state.wheelPresets.push({ id: "w_" + Date.now(), name, items });
        activePresetIdx = state.wheelPresets.length - 1;
        saveState();
        emit("party:change");
        renderPartyDeck();
        showToast(`Skapade hjulet "${name}"!`);
      }
    });
  };
}

function drawWheel() {
  const canvas = document.getElementById("wheelCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const preset = state.wheelPresets[activePresetIdx] || state.wheelPresets[0];
  const items = preset.items;
  const n = items.length;
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const r = cx - 18;
  const arc = (Math.PI * 2) / n;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < n; i++) {
    const start = wheelAngle + i * arc;
    const end = start + arc;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, end);
    ctx.closePath();

    const baseCol = WHEEL_COLORS[i % WHEEL_COLORS.length];
    ctx.fillStyle = i % 2 === 0 ? "#131622" : "#0c0e16";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(255,255,255,0.09)";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, r - 6, start + 0.015, end - 0.015);
    ctx.lineWidth = 12;
    ctx.strokeStyle = baseCol;
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + arc / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#f4f5f9";
    ctx.font = `700 ${n > 9 ? 20 : 24}px "Space Grotesk", sans-serif`;
    const label = items[i].length > 22 ? items[i].slice(0, 20) + "…" : items[i];
    ctx.fillText(label, r - 32, 8);
    ctx.restore();
  }

  ctx.beginPath();
  ctx.arc(cx, cy, 52, 0, Math.PI * 2);
  ctx.fillStyle = "#090b10";
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#f43f5e";
  ctx.stroke();

  ctx.fillStyle = "#f4f5f9";
  ctx.font = `700 18px "JetBrains Mono", monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("SPIN", cx, cy);
}

function getWinningIndex() {
  const preset = state.wheelPresets[activePresetIdx] || state.wheelPresets[0];
  const n = preset.items.length;
  const arc = (Math.PI * 2) / n;
  const norm = ((-Math.PI / 2 - wheelAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
  return Math.floor(norm / arc) % n;
}

function spinWheel() {
  if (wheelSpinning) return;
  wheelSpinning = true;
  wheelVel = 0.34 + Math.random() * 0.24;
  lastSliceIndex = getWinningIndex();
  const banner = document.getElementById("wheelResultBanner");
  if (banner) banner.textContent = "Snurrar…";

  function tickFrame() {
    wheelAngle += wheelVel;
    wheelVel *= 0.986;

    const curIdx = getWinningIndex();
    if (curIdx !== lastSliceIndex) {
      lastSliceIndex = curIdx;
      playTick(540 + wheelVel * 900);
    }

    drawWheel();

    if (wheelVel > 0.0022) {
      requestAnimationFrame(tickFrame);
    } else {
      wheelSpinning = false;
      const preset = state.wheelPresets[activePresetIdx] || state.wheelPresets[0];
      wheelResult = `★ ${preset.items[getWinningIndex()]}`;
      const b = document.getElementById("wheelResultBanner");
      if (b) b.textContent = wheelResult;
      playFanfare();
    }
  }
  requestAnimationFrame(tickFrame);
}

/* ================= KORTLEKEN ================= */
function renderCardsView() {
  const box = document.getElementById("partyTabContent");
  if (!deckOrder.length || deckCursor >= deckOrder.length) reshuffleDeck();

  const cardObj = deckOrder[deckCursor] || { text: "Lägg till kort i denna lek!", deckName: "Kortlek", color: "#f43f5e", timer: 0 };
  const totalAll = state.partyDecks.reduce((s, d) => s + d.cards.length, 0);
  const currentDeck = activeDeckIdx >= 0 ? state.partyDecks[activeDeckIdx] : null;
  const defaultSec = cardObj.timer || 15;

  const allCardsSource =
    activeDeckIdx === -1
      ? getAllCardsPool()
      : (currentDeck?.cards || []).map((c, cardIdx) => ({
          text: c,
          deckName: currentDeck.name,
          color: currentDeck.color,
          timer: currentDeck.timer || 0,
          deckIdx: activeDeckIdx,
          cardIdx
        }));

  const qLower = (cardSearch || "").trim().toLowerCase();
  const visibleOverviewCards = qLower
    ? allCardsSource.filter(c => `${c.text} ${c.deckName}`.toLowerCase().includes(qLower))
    : allCardsSource;

  box.innerHTML = `
    <div class="deck-selector-row">
      <div class="preset-chips">
        <button class="pill-btn" data-pdeck="-1" style="${
          activeDeckIdx === -1 ? "border-color:#f43f5e;background:rgba(244,63,94,0.22);color:#fff;" : ""
        }">⚡ Alla kort (Kaosmix) <span class="mono muted-xs">${totalAll}</span></button>
        ${state.partyDecks
          .map(
            (d, i) => `
            <button class="pill-btn" data-pdeck="${i}" style="${
              i === activeDeckIdx ? `border-color:${d.color};background:rgba(255,255,255,0.12);color:#fff;` : ""
            }">${esc(d.name)} <span class="mono muted-xs">${d.cards.length}</span></button>`
          )
          .join("")}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="pill-btn" data-cview="single" style="${
          cardViewMode === "single" ? "border-color:#f43f5e;background:rgba(244,63,94,0.22);color:#fff;" : ""
        }">🃏 Kortläge</button>
        <button class="pill-btn" data-cview="all" style="${
          cardViewMode === "all" ? "border-color:#f43f5e;background:rgba(244,63,94,0.22);color:#fff;" : ""
        }">📋 Visa alla (${allCardsSource.length})</button>
        ${currentDeck ? `<button class="pill-btn" id="btnAddCard">+ Lägg till kort</button>` : ""}
        <button class="pill-btn" id="btnNewDeck">+ Ny kortlek</button>
      </div>
    </div>

    ${
      cardViewMode === "all"
        ? `
        <div class="overview-toolbar">
          <input class="overview-search" id="partyCardSearch" type="text" placeholder="Sök bland alla ${allCardsSource.length} festkort…" value="${esc(cardSearch)}" />
          <span class="mono muted-xs">Visar ${visibleOverviewCards.length} av ${allCardsSource.length} kort</span>
        </div>
        <div class="cards-overview-grid">
          ${
            visibleOverviewCards.length
              ? visibleOverviewCards
                  .map(
                    (c, idx) => `
                    <div class="card-overview-item" style="--item-accent:${c.color}" data-open-deck="${c.deckIdx}" data-open-card="${c.cardIdx}">
                      <div class="card-overview-meta">
                        <span class="mono" style="color:${c.color};font-weight:700;">${esc(c.deckName)} • #${idx + 1}</span>
                        <button class="icon-btn sm danger" data-del-deck="${c.deckIdx}" data-del-card="${c.cardIdx}" title="Ta bort kort">✕</button>
                      </div>
                      <div class="card-overview-text">${esc(c.text)}</div>
                    </div>`
                  )
                  .join("")
              : `<div class="muted-xs" style="padding:14px;">Inga festkort matchar "${esc(cardSearch)}".</div>`
          }
        </div>
      `
        : `
        <div class="card-arena">
          <div class="party-card-3d flip-pop" id="partyCardEl">
            <div class="party-card-inner" style="border-color:${cardObj.color}66;">
              <div class="party-card-cat" style="color:${cardObj.color};">
                <span>${esc(cardObj.deckName)}</span>
                <span class="mono">KORT ${deckCursor + 1} / ${deckOrder.length}</span>
              </div>
              <div class="party-card-text">${esc(cardObj.text)}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--muted);">
                <span>Klicka på kortet för nästa</span>
                <span class="mono">BOMBA PARTY DECK</span>
              </div>
            </div>
          </div>

          <!-- BUILT-IN CARD TIMER + TEAM QUICK POINTS -->
          <div class="party-card-toolbar">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <button class="pill-btn" id="btnCardTimerStart">⏱ Starta ${defaultSec}s timer</button>
              <button class="icon-btn sm" data-ct="5">5s</button>
              <button class="icon-btn sm" data-ct="15">15s</button>
              <button class="icon-btn sm" data-ct="30">30s</button>
              <span class="mono" id="cardTimerBadge" style="font-size:16px;font-weight:700;color:var(--theme-accent-text);min-width:44px;text-align:center;">
                ${cardTimerLeft > 0 ? cardTimerLeft + "s" : "—"}
              </span>
            </div>

            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              ${state.teams
                .map((t, i) => `<button class="pill-btn sm" data-party-pt="${i}">+1p ${esc(t.name)} (${t.score})</button>`)
                .join("")}
            </div>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <button class="btn-ghost" id="btnPrevCard">← Föregående</button>
            <button class="btn-primary" id="btnNextCard" style="padding:12px 26px;">Nästa kort →</button>
            <button class="btn-ghost" id="btnShuffleDeck">↻ Blanda om</button>
          </div>
        </div>
      `
    }
  `;

  box.querySelectorAll("[data-cview]").forEach(btn => {
    btn.onclick = () => {
      stopCardTimer();
      cardViewMode = btn.dataset.cview;
      renderCardsView();
    };
  });

  if (cardViewMode === "all") {
    const searchEl = document.getElementById("partyCardSearch");
    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        cardSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderCardsView();
        const nextEl = document.getElementById("partyCardSearch");
        if (nextEl) {
          nextEl.focus();
          nextEl.setSelectionRange(pos, pos);
        }
      });
    }

    box.querySelectorAll("[data-del-card]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const dIdx = Number(btn.dataset.delDeck);
        const cIdx = Number(btn.dataset.delCard);
        if (!state.partyDecks[dIdx]) return;
        state.partyDecks[dIdx].cards.splice(cIdx, 1);
        saveState();
        emit("party:change");
        reshuffleDeck();
        renderPartyDeck();
        showToast("Tog bort festkortet.");
      };
    });

    box.querySelectorAll("[data-open-card]").forEach(item => {
      item.onclick = (e) => {
        if (e.target.closest("[data-del-card]")) return;
        const dIdx = Number(item.dataset.openDeck);
        const cIdx = Number(item.dataset.openCard);
        const matchIdx = deckOrder.findIndex(x => x.deckIdx === dIdx && x.cardIdx === cIdx);
        if (matchIdx >= 0) deckCursor = matchIdx;
        cardViewMode = "single";
        renderCardsView();
      };
    });
  } else {
    const startCardTimer = (sec) => {
      stopCardTimer();
      cardTimerLeft = sec;
      const badge = document.getElementById("cardTimerBadge");
      if (badge) badge.textContent = `${cardTimerLeft}s`;
      playBeep(true);
      cardTimerId = setInterval(() => {
        cardTimerLeft -= 1;
        const b = document.getElementById("cardTimerBadge");
        if (b) b.textContent = cardTimerLeft > 0 ? `${cardTimerLeft}s` : "TID!";
        if (cardTimerLeft <= 3 && cardTimerLeft > 0) playBeep(false);
        if (cardTimerLeft <= 0) {
          stopCardTimer();
          playAirhorn();
        }
      }, 1000);
    };

    document.getElementById("btnCardTimerStart").onclick = () => startCardTimer(defaultSec);
    box.querySelectorAll("[data-ct]").forEach(b => {
      b.onclick = () => startCardTimer(Number(b.dataset.ct));
    });

    box.querySelectorAll("[data-party-pt]").forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.partyPt);
        if (state.teams[idx]) {
          state.teams[idx].score += 1;
          saveState();
          playCorrect();
          emit("teams:change");
          renderCardsView();
        }
      };
    });

    const nextCard = () => {
      stopCardTimer();
      cardTimerLeft = 0;
      playTick(680);
      deckCursor += 1;
      if (deckCursor >= deckOrder.length) {
        reshuffleDeck();
        showToast("Blandade om kortleken!");
      }
      renderCardsView();
    };

    document.getElementById("partyCardEl").onclick = nextCard;
    document.getElementById("btnNextCard").onclick = nextCard;
    document.getElementById("btnPrevCard").onclick = () => {
      stopCardTimer();
      cardTimerLeft = 0;
      deckCursor = (deckCursor - 1 + deckOrder.length) % deckOrder.length;
      renderCardsView();
    };
    document.getElementById("btnShuffleDeck").onclick = () => {
      reshuffleDeck();
      cardTimerLeft = 0;
      renderCardsView();
      showToast("Kortleken omblandad!");
    };
  }

  box.querySelectorAll("[data-pdeck]").forEach(btn => {
    btn.onclick = () => {
      activeDeckIdx = Number(btn.dataset.pdeck);
      cardTimerLeft = 0;
      reshuffleDeck();
      renderCardsView();
    };
  });

  const addBtn = document.getElementById("btnAddCard");
  if (addBtn && currentDeck) {
    addBtn.onclick = () => {
      openModal({
        title: `Nytt kort till "${currentDeck.name}"`,
        desc: "Lägg till ett internt skämt, en fråga eller en utmaning.",
        submitLabel: "Spara kort",
        fields: [{ name: "text", label: "Korttext", type: "textarea", rows: 3, placeholder: "Skriv ditt eget kort här…" }],
        onSubmit: ({ text }) => {
          if (!text) return;
          currentDeck.cards.push(text);
          saveState();
          emit("party:change");
          deckOrder.splice(deckCursor + 1, 0, {
            text,
            deckName: currentDeck.name,
            color: currentDeck.color,
            timer: currentDeck.timer || 0,
            deckIdx: activeDeckIdx,
            cardIdx: currentDeck.cards.length - 1
          });
          deckCursor += 1;
          renderPartyDeck();
          showToast("Nytt kort tillagt!");
        }
      });
    };
  }

  document.getElementById("btnNewDeck").onclick = () => {
    openModal({
      title: "Skapa egen kortlek",
      desc: "Skriv ett kort per rad. Sparas direkt i din webbläsare.",
      submitLabel: "Skapa kortlek",
      fields: [
        { name: "name", label: "Namn på kortlek", placeholder: "t.ex. Interna Skämt" },
        { name: "lines", label: "Kort (ett per rad)", type: "textarea", rows: 6, placeholder: "Kort 1\nKort 2\nKort 3" }
      ],
      onSubmit: ({ name, lines }) => {
        const cards = lines.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
        if (!name || !cards.length) {
          showToast("Ange ett namn och minst 1 kort.");
          return;
        }
        state.partyDecks.push({ id: "deck_" + Date.now(), name, color: "#f43f5e", timer: 0, cards });
        activeDeckIdx = state.partyDecks.length - 1;
        saveState();
        emit("party:change");
        reshuffleDeck();
        renderPartyDeck();
        showToast(`Skapade kortleken "${name}"!`);
      }
    });
  };
}
