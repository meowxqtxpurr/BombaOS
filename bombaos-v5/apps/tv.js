// BombaOS v5.0 — Svensk TV Broadcast Tuner & Channel Manager

import { state, saveState, emit } from "../core/store.js";
import { playTrackList } from "../core/player.js";
import { openModal, showToast } from "../core/modal.js";

export function getChannelSchedule(ch) {
  const now = new Date();
  const curMin = now.getHours() * 60 + now.getMinutes();

  if (!Array.isArray(ch.hours) || ch.hours.length < 2) {
    return { isLive: false, pct: 0, label: "On-demand" };
  }

  const startMin = ch.hours[0] * 60;
  const endMin = ch.hours[1] * 60;
  const fmt = (h) => `${String(h).padStart(2, "0")}:00`;

  if (curMin >= startMin && curMin < endMin) {
    const pct = Math.max(4, Math.min(100, Math.round(((curMin - startMin) / (endMin - startMin)) * 100)));
    return {
      isLive: true,
      pct,
      label: `Sändningspass ${fmt(ch.hours[0])}–${fmt(ch.hours[1])}`
    };
  }

  return {
    isLive: false,
    pct: 0,
    label: `Nästa pass ${fmt(ch.hours[0])}–${fmt(ch.hours[1])}`
  };
}

export async function openTvChannel(ch) {
  if (!ch) return;
  showToast(`Hämtar senaste från ${ch.name}…`);
  try {
    const res = await fetch(`/api/search?mode=latest&q=${encodeURIComponent(ch.query)}&limit=12`);
    const data = await res.json();
    const items = data.items || [];
    if (items.length > 0) {
      playTrackList(items, 0, ch.name, "tv");
      return;
    }
  } catch (_) {}

  playTrackList(
    [{ id: ch.fallbackId, title: `${ch.name} (senaste reserv)`, artist: ch.name }],
    0,
    ch.name,
    "tv"
  );
}

export function openAddChannelModal() {
  openModal({
    title: "Lägg till egen TV-kanal",
    desc: "Kanalen hämtar automatiskt senaste klippen från YouTube via sökord eller @kanalnamn.",
    submitLabel: "Lägg till kanal",
    fields: [
      { name: "name", label: "Kanalnamn", placeholder: "t.ex. SVT Sport eller TV4 Play" },
      { name: "query", label: "YouTube-sökord / @kanal", placeholder: "t.ex. SVT Sport nyheter" },
      { name: "sub", label: "Beskrivning (valfri)", placeholder: "t.ex. Sport • Höjdpunkter" }
    ],
    onSubmit: ({ name, query, sub }) => {
      if (!name || !query) {
        showToast("Fyll i både kanalnamn och sökord.");
        return;
      }
      state.channels.push({
        id: "ch_" + Date.now(),
        name,
        sub: sub || query,
        query,
        hours: [7, 23],
        fallbackId: "C3qDiLqnGNw"
      });
      saveState();
      emit("channels:change");
      showToast(`La till TV-kanalen "${name}"`);
    }
  });
}
