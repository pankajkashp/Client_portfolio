import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { bindPageVisibility, canAutoPreview, createVideoController, type PlayableVideo } from "../lib/video-controller.ts";

const fakeVideo = (opts: { webm?: boolean; failPlay?: boolean } = {}) => {
  const log: string[] = [];
  const el: PlayableVideo & { log: string[] } = {
    log,
    src: "",
    paused: true,
    muted: false,
    play() {
      log.push("play");
      if (opts.failPlay) return Promise.reject(new Error("blocked"));
      this.paused = false;
      return Promise.resolve();
    },
    pause() {
      log.push("pause");
      this.paused = true;
    },
    load() {
      log.push("load");
    },
    removeAttribute(name: string) {
      log.push(`remove:${name}`);
      if (name === "src") this.src = "";
    },
    canPlayType: () => (opts.webm ? "probably" : ""),
  };
  return el;
};

const sources = { mp4: "/a.mp4", webm: "/a.webm" };

describe("video controller", () => {
  it("plays one video and mutes it", async () => {
    const c = createVideoController();
    const v = fakeVideo();
    assert.equal(await c.request("a", v, sources), true);
    assert.equal(c.activeId(), "a");
    assert.equal(v.muted, true);
    assert.equal(v.paused, false);
    assert.equal(v.src, "/a.mp4");
  });

  it("prefers webm when supported", async () => {
    const c = createVideoController();
    const v = fakeVideo({ webm: true });
    await c.request("a", v, sources);
    assert.equal(v.src, "/a.webm");
  });

  it("pauses and unloads the previous video, never two at once", async () => {
    const c = createVideoController();
    const a = fakeVideo();
    const b = fakeVideo();
    await c.request("a", a, sources);
    await c.request("b", b, { mp4: "/b.mp4" });
    assert.equal(a.paused, true);
    assert.equal(a.src, "");
    assert.deepEqual(a.log.slice(-3), ["pause", "remove:src", "load"]);
    assert.equal(b.paused, false);
    assert.equal(c.activeId(), "b");
    assert.equal([a, b].filter((v) => !v.paused).length, 1);
  });

  it("survives fast hover across many cards", async () => {
    const c = createVideoController();
    const vids = Array.from({ length: 12 }, () => fakeVideo());
    await Promise.all(vids.map((v, i) => c.request(`v${i}`, v, sources)));
    assert.equal(vids.filter((v) => !v.paused).length, 1);
    assert.equal(c.activeId(), "v11");
  });

  it("releases on blocked autoplay", async () => {
    const c = createVideoController();
    const v = fakeVideo({ failPlay: true });
    assert.equal(await c.request("a", v, sources), false);
    assert.equal(c.activeId(), null);
  });

  it("release only affects the active id", async () => {
    const c = createVideoController();
    const v = fakeVideo();
    await c.request("a", v, sources);
    c.release("other");
    assert.equal(c.activeId(), "a");
    c.release("a");
    assert.equal(c.activeId(), null);
    assert.equal(v.src, "");
  });

  it("notifies subscribers", async () => {
    const c = createVideoController();
    const seen: Array<string | null> = [];
    const off = c.subscribe((id) => seen.push(id));
    await c.request("a", fakeVideo(), sources);
    c.release("a");
    off();
    await c.request("b", fakeVideo(), sources);
    assert.deepEqual(seen, ["a", null]);
  });

  it("pauses when the tab is hidden", async () => {
    const c = createVideoController();
    const v = fakeVideo();
    await c.request("a", v, sources);
    const handlers: Array<() => void> = [];
    const doc = {
      visibilityState: "visible" as DocumentVisibilityState,
      addEventListener: (_: string, fn: () => void) => handlers.push(fn),
      removeEventListener: () => undefined,
    };
    bindPageVisibility(c, doc as unknown as Document);
    doc.visibilityState = "hidden";
    handlers.forEach((fn) => fn());
    assert.equal(v.paused, true);
  });
});

describe("canAutoPreview", () => {
  it("blocks on reduced motion, saveData and slow networks", () => {
    assert.equal(canAutoPreview({ reducedMotion: false }), true);
    assert.equal(canAutoPreview({ reducedMotion: true }), false);
    assert.equal(canAutoPreview({ reducedMotion: false, connection: { saveData: true } }), false);
    assert.equal(canAutoPreview({ reducedMotion: false, connection: { effectiveType: "2g" } }), false);
    assert.equal(canAutoPreview({ reducedMotion: false, connection: { effectiveType: "3g" } }), true);
    assert.equal(canAutoPreview({ reducedMotion: false, connection: { effectiveType: "4g" } }), true);
  });
  it("claim stops the active preview and keeps one owner", async () => {
    const c = createVideoController();
    const v = fakeVideo();
    await c.request("preview", v, sources);
    const stops: string[] = [];
    c.claim("player", () => stops.push("player"));
    assert.equal(c.activeId(), "player");
    assert.ok(v.log.includes("remove:src"));
    await c.request("preview-2", fakeVideo(), sources);
    assert.deepEqual(stops, ["player"]);
    assert.equal(c.activeId(), "preview-2");
  });
});
