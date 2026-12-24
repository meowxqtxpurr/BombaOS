// BombaOS v5.1 — Toast, In-OS Glass Modals & Spotlight Command Palette (350+ Track Aware)

import { LIBRARY } from "./data.js";
import { state, esc, trackThumb, extractYouTubeId, getContentTotals } from "./store.js";

/* ================= TOAST ================= */
export function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 3000);
}

/* ================= IN-OS GLASS MODAL ================= */
export function openModal({ title, desc = "", fields = [], submitLabel = "Spara", onSubmit }) {
  const backdrop = document.getElementById("modalBackdrop");
  const modal = document.getElementById("glassModal");

  const fieldsHtml = fields
    .map(f => {
      if (f.type === "textarea") {
        return `
          <div class="field-group">
            <label class="field-label" for="mf_${esc(f.name)}">${esc(f.label)}</label>
            <textarea class="field-textarea" id="mf_${esc(f.name)}" rows="${f.rows || 4}" placeholder="${esc(f.placeholder || "")}">${esc(f.value || "")}</textarea>
          </div>`;
      }
      if (f.type === "select") {
        return `
          <div class="field-group">
            <label class="field-label" for="mf_${esc(f.name)}">${esc(f.label)}</label>
            <select class="field-select" id="mf_${esc(f.name)}">
              ${(f.options || []).map(o => `<option value="${esc(o.value)}" ${o.value === f.value ? "selected" : ""}>${esc(o.label)}</option>`).join("")}
            </select>
          </div>`;
      }
      return `
        <div class="field-group">
          <label class="field-label" for="mf_${esc(f.name)}">${esc(f.label)}</label>
          <input class="field-input" id="mf_${esc(f.name)}" type="${esc(f.type || "text")}" value="${esc(f.value || "")}" placeholder="${esc(f.placeholder || "")}" />
        </div>`;
    })
    .join("");

  modal.innerHTML = `
    <div class="modal-title">${esc(title)}</div>
    ${desc ? `<div class="modal-desc">${esc(desc)}</div>` : ""}
    <form id="glassModalForm" style="display:flex;flex-direction:column;gap:12px;">
      ${fieldsHtml}
      <div class="modal-actions">
        <button type="button" class="btn-ghost" id="modalCancelBtn">Avbryt</button>
        <button type="submit" class="btn-primary">${esc(submitLabel)}</button>
      </div>
    </form>
  `;

  backdrop.classList.add("open");

  const firstInput = modal.querySelector("input, textarea, select");
  if (firstInput) setTimeout(() => firstInput.focus(), 30);

  document.getElementById("modalCancelBtn").onclick = closeModal;
  backdrop.onclick = (e) => { if (e.target === backdrop) closeModal(); };

  document.getElementById("glassModalForm").onsubmit = (e) => {
    e.preventDefault();
    const values = {};
    for (const f of fields) {
      const el = document.getElementById(`mf_${f.name}`);
      values[f.name] = el ? el.value.trim() : "";
    }
    closeModal();
    if (onSubmit) onSubmit(values);
  };
}

export function closeModal() {
  document.getElementById("modalBackdrop")?.classList.remove("open");
}

/* ================= SPOTLIGHT COMMAND PALETTE (Ctrl+K) ================= */
let spotItems = [];
let spotSelected = 0;
let spotTimer = null;
let spotCallbacks = {};

export function initSpotlight(callbacks) {
  spotCallbacks = callbacks;
  const backdrop = document.getElementById("spotlightBackdrop");
  const input = document.getElementById("spotlightInput");

  document.getElementById("btnSpotlight").onclick = openSpotlight;
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeSpotlight();
  });

  input.addEventListener("input", () => handleSpotlightQuery(input.value.trim()));

  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSpotlight();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (spotItems.length) {
        spotSelected = (spotSelected + 1) % spotItems.length;
        highlightSpotRow();
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (spotItems.length) {
        spotSelected = (spotSelected - 1 + spotItems.length) % spotItems.length;
        highlightSpotRow();
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      const chosen = spotItems[spotSelected];
      if (!chosen) return;
      executeSpotItem(chosen, e.shiftKey);
    }
  });
}

export function openSpotlight() {
  const backdrop = document.getElementById("spotlightBackdrop");
  const input = document.getElementById("spotlightInput");
  backdrop.classList.add("open");
  input.value = "";
  handleSpotlightQuery("");
  setTimeout(() => input.focus(), 25);
}

export function closeSpotlight() {
  document.getElementById("spotlightBackdrop")?.classList.remove("open");
}

function getQuickCommands() {
  const t = getContentTotals();
  return [
    { kind: "cmd", icon: "⚡", title: `Slumpa all musik (${t.songs} låtar)`, sub: `Startar en slumpad mix ur alla ${t.genres} genrer`, run: () => spotCallbacks.shuffleAll?.() },
    { kind: "cmd", icon: "✦", title: `Öppna Party Deck (${t.wheels} Hjul & ${t.cards} Festkort)`, sub: `${t.decks} kortlekar inkl. 5 Sekunder!, Pest eller Kolera & Med Andra Ord`, run: () => spotCallbacks.openParty?.() },
    { kind: "cmd", icon: "🏆", title: `Öppna BombaQuiz (${t.questions} frågor • ${t.quizzes} quiz)`, sub: "Temakategorier, slumpat Mega-Quiz & Quiz Studio", run: () => spotCallbacks.openQuiz?.("classic") },
    { kind: "cmd", icon: "?", title: `Starta Auto-Musikquiz (${t.songs} låtar)`, sub: "Gissa låten från dina genrer eller egna spellistor", run: () => spotCallbacks.openQuiz?.("music") },
    { kind: "cmd", icon: "🎛", title: "Öppna Poängtavla & Soundboard", sub: "Lagpoäng, timer och ljudeffekter", run: () => spotCallbacks.openScoreboard?.() },
    { kind: "cmd", icon: "⚙", title: "Inställningar & Standarddata (synka / återställ)", sub: "Slå ihop nya standardlåtar, quiz och festkort med egna tillägg", run: () => spotCallbacks.openSettings?.() },
    { kind: "cmd", icon: "▣", title: "Växla till Svensk TV-tuner", sub: "Nyhetsmorgon, Efter fem, TV4 & SVT", run: () => spotCallbacks.switchWorkspace?.("tv") },
    { kind: "cmd", icon: "+", title: "Skapa ny spellista", sub: "Spara egna låtfavoriter", run: () => spotCallbacks.createPlaylist?.() },
    { kind: "cmd", icon: "🎬", title: "Växla Cinema-läge i MediaDeck", sub: "Släck ner allt runt videon", run: () => spotCallbacks.toggleCinema?.() }
  ];
}

function handleSpotlightQuery(q) {
  clearTimeout(spotTimer);
  spotSelected = 0;

  if (!q) {
    spotItems = getQuickCommands();
    renderSpotlightList([{ label: "Snabbkommandon", items: spotItems }], false);
    return;
  }

  const directId = extractYouTubeId(q);
  if (directId) {
    const directItem = {
      kind: "track",
      track: { id: directId, title: `YouTube (${directId})`, artist: "Direktlänk" },
      queryLabel: "Direktlänk"
    };
    spotItems = [directItem];
    renderSpotlightList([{ label: "YouTube-länk upptäckt", items: spotItems }], false);
    return;
  }

  const ql = q.toLowerCase();
  const cmdMatches = getQuickCommands().filter(c => (c.title + " " + c.sub).toLowerCase().includes(ql));
  const allLocalMatches = LIBRARY.filter(t => `${t.title} ${t.artist} ${t.genre} ${t.album || ""}`.toLowerCase().includes(ql));
  const localMatches = allLocalMatches
    .slice(0, 40)
    .map(track => ({ kind: "track", track, queryLabel: `Sök: ${q}` }));

  const channelMatches = state.channels
    .filter(ch => (ch.name + " " + (ch.sub || "")).toLowerCase().includes(ql))
    .map(ch => ({ kind: "tv", channel: ch }));

  const groups = [];
  if (cmdMatches.length) groups.push({ label: "Kommandon", items: cmdMatches });
  if (channelMatches.length) groups.push({ label: "Svensk TV", items: channelMatches });
  if (localMatches.length) {
    const localLabel =
      allLocalMatches.length > localMatches.length
        ? `I ditt bibliotek (visar ${localMatches.length} av ${allLocalMatches.length} träffar)`
        : `I ditt bibliotek (${allLocalMatches.length} av ${LIBRARY.length} låtar)`;
    groups.push({ label: localLabel, items: localMatches });
  }

  spotItems = groups.flatMap(g => g.items);
  renderSpotlightList(groups, true);

  spotTimer = setTimeout(async () => {
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&limit=8`);
      const data = await res.json();
      const remote = (data.items || []).map(track => ({ kind: "track", track, queryLabel: `Sök: ${q}` }));
      const nextGroups = [...groups];
      if (remote.length) nextGroups.push({ label: "YouTube-resultat", items: remote });
      spotItems = nextGroups.flatMap(g => g.items);
      renderSpotlightList(nextGroups, false, remote.length === 0);
    } catch (_) {
      renderSpotlightList(groups, false, true);
    }
  }, 300);
}

function renderSpotlightList(groups, loadingRemote, emptyRemote = false) {
  const container = document.getElementById("spotlightResults");
  let idx = 0;
  let html = "";

  for (const g of groups) {
    html += `<div class="spot-group">${esc(g.label)}</div>`;
    for (const item of g.items) {
      const myIdx = idx++;
      if (item.kind === "cmd") {
        html += `
          <div class="spot-row ${myIdx === spotSelected ? "selected" : ""}" data-spot-idx="${myIdx}">
            <div class="spot-thumb">${esc(item.icon)}</div>
            <div style="min-width:0;">
              <div class="spot-title">${esc(item.title)}</div>
              <div class="spot-sub">${esc(item.sub)}</div>
            </div>
            <span class="kbd">↵</span>
          </div>`;
      } else if (item.kind === "tv") {
        html += `
          <div class="spot-row ${myIdx === spotSelected ? "selected" : ""}" data-spot-idx="${myIdx}">
            <div class="spot-thumb">▣</div>
            <div style="min-width:0;">
              <div class="spot-title">${esc(item.channel.name)}</div>
              <div class="spot-sub">${esc(item.channel.sub || item.channel.query)}</div>
            </div>
            <span class="pill-btn sm">TV</span>
          </div>`;
      } else if (item.kind === "track") {
        const t = item.track;
        html += `
          <div class="spot-row ${myIdx === spotSelected ? "selected" : ""}" data-spot-idx="${myIdx}">
            <img class="spot-thumb" src="${trackThumb(t)}" alt="" loading="lazy" />
            <div style="min-width:0;">
              <div class="spot-title">${esc(t.title)}</div>
              <div class="spot-sub">${esc(t.artist || t.channel || "")}${t.duration ? " • " + esc(t.duration) : ""}</div>
            </div>
            <div class="spot-actions">
              <button class="icon-btn sm" data-spot-act="play" data-spot-idx="${myIdx}" title="Spela nu">▶</button>
              <button class="icon-btn sm" data-spot-act="queue" data-spot-idx="${myIdx}" title="Lägg i spelkö">+ Kö</button>
            </div>
          </div>`;
      }
    }
  }

  if (loadingRemote) {
    html += `<div class="spot-group">Söker på YouTube…</div>`;
  } else if (emptyRemote && spotItems.length === 0) {
    html += `<div style="padding:14px 12px;font-size:12.5px;color:var(--muted);">Inga träffar ännu. Klistra in en YouTube-länk eller kontrollera att <code>/api/search</code> körs på Netlify.</div>`;
  }

  container.innerHTML = html;

  container.querySelectorAll(".spot-row").forEach(row => {
    row.addEventListener("click", (e) => {
      const actBtn = e.target.closest("[data-spot-act]");
      const i = Number(row.dataset.spotIdx);
      const item = spotItems[i];
      if (!item) return;
      if (actBtn && actBtn.dataset.spotAct === "queue") {
        executeSpotItem(item, true);
      } else {
        executeSpotItem(item, false);
      }
    });
  });
}

function highlightSpotRow() {
  const rows = document.querySelectorAll("#spotlightResults .spot-row");
  rows.forEach((r, i) => {
    r.classList.toggle("selected", i === spotSelected);
    if (i === spotSelected) r.scrollIntoView({ block: "nearest" });
  });
}

function executeSpotItem(item, asQueue) {
  if (item.kind === "cmd") {
    closeSpotlight();
    item.run();
  } else if (item.kind === "tv") {
    closeSpotlight();
    spotCallbacks.openTvChannel?.(item.channel);
  } else if (item.kind === "track") {
    if (asQueue) {
      spotCallbacks.enqueueTrack?.(item.track);
    } else {
      closeSpotlight();
      spotCallbacks.playSingleTrack?.(item.track, item.queryLabel);
    }
  }
}
