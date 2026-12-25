const HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "public, max-age=300"
};

const YT_HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  "Accept-Language": "sv-SE,sv;q=0.9,en;q=0.8",
  "Cookie": "SOCS=CAESEwgDEgk0ODE3Nzk3MjQaAmVuIAEaBgiA_LyaBg"
};

function decodeXml(str = "") {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

async function searchYouTube(query, limit = 12, newestFirst = false) {
  const res = await fetch("https://www.youtube.com/youtubei/v1/search?prettyPrint=false", {
    method: "POST",
    headers: {
      ...YT_HEADERS,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      context: {
        client: {
          clientName: "WEB",
          clientVersion: "2.20251201.00.00",
          hl: "sv",
          gl: "SE"
        }
      },
      query,
      params: newestFirst ? "CAISAhAB" : "EgIQAQ=="
    })
  });

  if (!res.ok) throw new Error(`YouTube HTTP ${res.status}`);
  const data = await res.json();

  const sections =
    data?.contents?.twoColumnSearchResultsRenderer?.primaryContents?.sectionListRenderer?.contents || [];

  const items = [];
  for (const section of sections) {
    const entries = section?.itemSectionRenderer?.contents || [];
    for (const entry of entries) {
      const v = entry?.videoRenderer;
      if (!v || !v.videoId) continue;

      const title = v.title?.runs?.map(r => r.text).join("") || v.title?.simpleText || "Okänd titel";
      const channel =
        v.ownerText?.runs?.[0]?.text ||
        v.longBylineText?.runs?.[0]?.text ||
        "YouTube";
      const duration = v.lengthText?.simpleText || "";
      const published = v.publishedTimeText?.simpleText || "";
      const thumb = `https://i.ytimg.com/vi/${v.videoId}/mqdefault.jpg`;

      items.push({
        id: v.videoId,
        videoId: v.videoId,
        title,
        artist: channel,
        channel,
        duration,
        published,
        thumb,
        thumbnail: thumb
      });

      if (items.length >= limit) break;
    }
    if (items.length >= limit) break;
  }

  return items;
}

async function resolveChannelId(input) {
  const clean = (input || "").trim();
  if (/^UC[a-zA-Z0-9_-]{22}$/.test(clean)) return clean;

  const urlMatch = clean.match(/channel\/(UC[a-zA-Z0-9_-]{22})/);
  if (urlMatch) return urlMatch[1];

  const handleMatch = clean.match(/@[a-zA-Z0-9._-]+/);
  if (!handleMatch) return null;

  const res = await fetch(`https://www.youtube.com/${handleMatch[0]}`, {
    headers: YT_HEADERS
  });
  if (!res.ok) return null;

  const html = await res.text();
  const idMatch =
    html.match(/"externalId":"(UC[a-zA-Z0-9_-]{22})"/) ||
    html.match(/"channelId":"(UC[a-zA-Z0-9_-]{22})"/);
  return idMatch ? idMatch[1] : null;
}

async function fetchChannelRss(channelId, limit = 15) {
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, {
    headers: YT_HEADERS
  });
  if (!res.ok) throw new Error(`RSS HTTP ${res.status}`);

  const xml = await res.text();
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) || [];
  const items = [];

  for (const entry of entries) {
    const id = (entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/) || [])[1];
    if (!id) continue;

    const title = decodeXml((entry.match(/<title>([^<]+)<\/title>/) || [])[1] || "");
    const author = decodeXml((entry.match(/<name>([^<]+)<\/name>/) || [])[1] || "Kanal");
    const published = ((entry.match(/<published>([^<]+)<\/published>/) || [])[1] || "").slice(0, 10);
    const thumb = `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;

    items.push({
      id,
      videoId: id,
      title,
      artist: author,
      channel: author,
      duration: "",
      published,
      thumb,
      thumbnail: thumb
    });

    if (items.length >= limit) break;
  }

  return items;
}

export async function onRequest(context) {
  const { request } = context;

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: HEADERS });
  }

  if (request.method !== "GET") {
    return new Response(
      JSON.stringify({ ok: false, error: "Method Not Allowed" }),
      { status: 405, headers: HEADERS }
    );
  }

  const url = new URL(request.url);
  const p = url.searchParams;
  const limit = Math.min(Math.max(parseInt(p.get("limit") || "12", 10) || 12, 1), 25);
  const mode = (p.get("mode") || p.get("type") || "").toLowerCase();
  const q = (p.get("q") || p.get("query") || "").trim();
  const channelParam = (
    p.get("channelId") ||
    p.get("channel") ||
    p.get("handle") ||
    p.get("feed") ||
    ""
  ).trim();

  try {
    let items = [];

    if (channelParam || mode === "channel" || mode === "tv") {
      const target = channelParam || q;
      const channelId = await resolveChannelId(target);

      if (channelId) {
        try {
          items = await fetchChannelRss(channelId, limit);
        } catch (_) {
          items = [];
        }
      }

      if (items.length === 0 && target) {
        items = await searchYouTube(target, limit, true);
      }
    } else if (q) {
      items = await searchYouTube(q, limit, mode === "latest");
    } else {
      return new Response(
        JSON.stringify({ ok: false, error: "Saknar parametern ?q= eller ?channel=" }),
        { status: 400, headers: HEADERS }
      );
    }

    return new Response(
      JSON.stringify({ ok: true, items, results: items, videos: items }),
      { status: 200, headers: HEADERS }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: err.message || "Sökningen misslyckades", items: [] }),
      { status: 500, headers: HEADERS }
    );
  }
}
