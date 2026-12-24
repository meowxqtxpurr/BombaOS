// BombaOS v5.0 — Party Deck App (BombaWheel Physics Canvas + 3D Kortleken + Custom Decks)

import { state, saveState, esc, setAccent } from "../core/store.js";
import { openWindow, toggleTvFullscreen } from "../core/windows.js";
import { openModal, showToast } from "../core/modal.js";
import { playTick, playFanfare } from "../core/sound.js";

const WHEEL_COLORS = [
  "#f43f5e", "#f59e0b", "#8b5cf6", "#10b981",
  "#38bdf8", "#ec4899", "#eab308", "#6366f1"
];

let activeTab = "wheel"; // 'wheel' | 'cards'
let activePresetIdx = 0;
let wheelAngle = 0;
let wheelVel = 0;
let wheelSpinning = false;
let wheelResult = "Klicka på hjulet eller tryck SNURRA!";
let lastSliceIndex = -1;

let activeDeckIdx = 0;
let deckOrder = [];
let deckCursor = 0;

export function initPartyDeck() {
  const tvBtn = document.getElementById("btnPartyTvMode");
  if (tvBtn) {
    tvBtn.onclick = () => toggleTvFullscreen("party", tvBtn);
  }
  reshuffleDeck();
  renderPartyDeck();
}

export function openPartyDeck(tab = "wheel") {
  activeTab = tab;
  setAccent("party");
  openWindow("party");
  renderPartyDeck();
}

function reshuffleDeck() {
  const deck = state.partyDecks[activeDeckIdx] || state.partyDecks[0];
  if (!deck) return;
  deckOrder = deck.cards.map((_, i) => i).sort(() => Math.random() - 0.5);
  deckCursor = 0;
}

function renderPartyDeck() {
  const root = document.getElementById("partyWindowBody");
  if (!root) return;

  root.innerHTML = `
    <div class="app-tabs">
      <button class="app-tab ${activeTab === "wheel" ? "active" : ""}" data-ptab="wheel">🎡 BombaWheel (Lyckohjul)</button>
      <button class="app-tab ${activeTab === "cards" ? "active" : ""}" data-ptab="cards">🃏 Kortleken (Festkort)</button>
    </div>
    <div id="partyTabContent"></div>
  `;

  root.querySelectorAll("[data-ptab]").forEach(btn => {
    btn.onclick = () => {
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
        <div class="section-kicker">Välj hjul-tema</div>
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
        renderWheelView();
        showToast("Uppdaterade lyckohjulet!");
      }
    });
  };

  document.getElementById("btnNewWheelPreset").onclick = () => {
    openModal({
      title: "Skapa eget lyckohjul",
      desc: "Perfekt för egna namn, lag, drinker eller galna utmaningar.",
      submitLabel: "Skapa hjul",
      fields: [
        { name: "name", label: "Namn", placeholder: "t.ex. Kvällens Deltagare" },
        { name: "lines", label: "Fält (en per rad)", type: "textarea", rows: 6, placeholder: "Anton\nMichael\nMatilda\nRobin" }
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
        renderWheelView();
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

    // Rich dark tinted segments with bright outer rim
    const baseCol = WHEEL_COLORS[i % WHEEL_COLORS.length];
    ctx.fillStyle = i % 2 === 0 ? "#131622" : "#0c0e16";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(255,255,255,0.09)";
    ctx.stroke();

    // Colored outer accent band
    ctx.beginPath();
    ctx.arc(cx, cy, r - 6, start + 0.015, end - 0.015);
    ctx.lineWidth = 12;
    ctx.strokeStyle = baseCol;
    ctx.stroke();

    // Label
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + arc / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#f4f5f9";
    ctx.font = `700 ${n > 10 ? 20 : 25}px "Space Grotesk", sans-serif`;
    const label = items[i].length > 22 ? items[i].slice(0, 20) + "…" : items[i];
    ctx.fillText(label, r - 32, 9);
    ctx.restore();
  }

  // Center brushed titanium hub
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
  // Pointer sits at top (-PI/2)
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
  const deck = state.partyDecks[activeDeckIdx] || state.partyDecks[0];
  if (!deckOrder.length || deckCursor >= deckOrder.length) reshuffleDeck();
  const cardText = deck.cards[deckOrder[deckCursor]] || "Lägg till kort i denna lek!";

  box.innerHTML = `
    <div class="deck-selector-row">
      <div class="preset-chips">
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
        <button class="pill-btn" id="btnAddCard">+ Lägg till kort</button>
        <button class="pill-btn" id="btnNewDeck">+ Ny kortlek</button>
      </div>
    </div>

    <div class="card-arena">
      <div class="party-card-3d flip-pop" id="partyCardEl">
        <div class="party-card-inner" style="border-color:${deck.color}66;">
          <div class="party-card-cat" style="color:${deck.color};">
            <span>${esc(deck.name)}</span>
            <span class="mono">KORT ${deckCursor + 1} / ${deck.cards.length}</span>
          </div>
          <div class="party-card-text">${esc(cardText)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--muted);">
            <span>Klicka på kortet för nästa</span>
            <span class="mono">BOMBA PARTY DECK</span>
          </div>
        </div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
        <button class="btn-ghost" id="btnPrevCard">← Föregående</button>
        <button class="btn-primary" id="btnNextCard" style="padding:12px 26px;">Nästa kort →</button>
        <button class="btn-ghost" id="btnShuffleDeck">↻ Blanda om</button>
      </div>
    </div>
  `;

  const nextCard = () => {
    playTick(680);
    deckCursor += 1;
    if (deckCursor >= deckOrder.length) {
      reshuffleDeck();
      showToast(`Blandade om "${deck.name}"!`);
    }
    renderCardsView();
  };

  document.getElementById("partyCardEl").onclick = nextCard;
  document.getElementById("btnNextCard").onclick = nextCard;
  document.getElementById("btnPrevCard").onclick = () => {
    deckCursor = (deckCursor - 1 + deckOrder.length) % deckOrder.length;
    renderCardsView();
  };
  document.getElementById("btnShuffleDeck").onclick = () => {
    reshuffleDeck();
    renderCardsView();
    showToast("Kortleken omblandad!");
  };

  box.querySelectorAll("[data-pdeck]").forEach(btn => {
    btn.onclick = () => {
      activeDeckIdx = Number(btn.dataset.pdeck);
      reshuffleDeck();
      renderCardsView();
    };
  });

  document.getElementById("btnAddCard").onclick = () => {
    openModal({
      title: `Nytt kort till "${deck.name}"`,
      desc: "Lägg till ett internt skämt, en fråga eller en utmaning.",
      submitLabel: "Spara kort",
      fields: [{ name: "text", label: "Korttext", type: "textarea", rows: 3, placeholder: "Skriv ditt eget kort här…" }],
      onSubmit: ({ text }) => {
        if (!text) return;
        deck.cards.push(text);
        saveState();
        deckOrder.splice(deckCursor + 1, 0, deck.cards.length - 1);
        deckCursor += 1;
        renderCardsView();
        showToast("Nytt kort tillagt!");
      }
    });
  };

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
        state.partyDecks.push({ id: "deck_" + Date.now(), name, color: "#f43f5e", cards });
        activeDeckIdx = state.partyDecks.length - 1;
        saveState();
        reshuffleDeck();
        renderCardsView();
        showToast(`Skapade kortleken "${name}"!`);
      }
    });
  };
}
