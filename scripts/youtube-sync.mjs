import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";

const DATA = "data/projects.json";
const LINKS = "assets-src/videos/links.txt";

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/\.(mp4|mov|m4v|mkv)$/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const listId = (input) => {
  try {
    return new URL(input).searchParams.get("list") ?? input;
  } catch {
    return input;
  }
};

const videoId = (input) => {
  const m = input.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return m ? m[1] : /^[\w-]{11}$/.test(input) ? input : null;
};

const walk = (node, found) => {
  if (Array.isArray(node)) node.forEach((n) => walk(n, found));
  else if (node && typeof node === "object") {
    const r = node.playlistVideoRenderer;
    if (r?.videoId) found.push({ id: r.videoId, title: r.title?.runs?.map((x) => x.text).join("") ?? r.title?.simpleText ?? "" });
    const l = node.lockupViewModel;
    if (l?.contentId && l.contentType === "LOCKUP_CONTENT_TYPE_VIDEO")
      found.push({ id: l.contentId, title: l.metadata?.lockupMetadataViewModel?.title?.content ?? "" });
    Object.values(node).forEach((v) => walk(v, found));
  }
};

const fromPlaylist = async (input) => {
  const res = await fetch(`https://www.youtube.com/playlist?list=${encodeURIComponent(listId(input))}&hl=en`, {
    headers: { "accept-language": "en", "user-agent": "Mozilla/5.0 portfolio-sync" },
  });
  if (!res.ok) throw new Error(`playlist fetch failed: ${res.status}`);
  const html = await res.text();
  const m = html.match(/var ytInitialData = (\{.+?\});<\/script>/s);
  if (!m) throw new Error("playlist data not found. Is the playlist Unlisted or Public?");
  const found = [];
  walk(JSON.parse(m[1]), found);
  return found;
};

const fromLinks = async () => {
  if (!existsSync(LINKS)) return [];
  return (await readFile(LINKS, "utf8"))
    .split("\n")
    .map((line) => line.split("="))
    .filter((parts) => parts.length >= 2)
    .map(([name, ...rest]) => ({ title: name.trim(), id: videoId(rest.join("=").trim()) }))
    .filter((v) => v.id);
};

const input = process.argv[2];
const videos = input ? await fromPlaylist(input) : await fromLinks();
if (!videos.length) {
  console.error("yt: no videos found. Usage: npm run yt -- <playlist link>");
  process.exit(1);
}

const data = JSON.parse(await readFile(DATA, "utf8"));
const byId = new Map(data.projects.map((p) => [p.id, p]));
const unmatched = [];
let linked = 0;
for (const v of videos) {
  const project = byId.get(slug(v.title));
  if (!project) {
    unmatched.push(v.title);
    continue;
  }
  project.video = { kind: "youtube", id: v.id };
  linked += 1;
}

await writeFile(DATA, `${JSON.stringify(data, null, 2)}\n`);
const missing = data.projects.filter((p) => !p.video).map((p) => p.id);
console.log(`yt: ${linked} linked, ${videos.length} on YouTube`);
if (unmatched.length) console.log(`yt: no project for: ${unmatched.join(", ")}`);
if (missing.length) console.log(`yt: still without video: ${missing.join(", ")}`);
