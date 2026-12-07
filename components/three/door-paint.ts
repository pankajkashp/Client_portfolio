import { CanvasTexture, SRGBColorSpace } from "three";
import type { DoorKind } from "@/components/doors/door-looks";
import { cssVar, palette } from "./palette";

type Ctx = CanvasRenderingContext2D;

const rgb = (h: string): [number, number, number] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];

const toHex = (c: [number, number, number]) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

export const mixHex = (a: string, b: string, t: number): string => {
  const x = rgb(a);
  const y = rgb(b);
  return toHex([0, 1, 2].map((i) => x[i] + (y[i] - x[i]) * t) as [number, number, number]);
};

const { ink, paper, brass, rec, steel } = palette;

export const frameColor: Record<DoorKind, string> = {
  cinema: mixHex(ink, brass, 0.3),
  lab: mixHex(ink, steel, 0.22),
  deco: mixHex(ink, brass, 0.55),
  theatre: mixHex(ink, brass, 0.2),
  lacquer: mixHex(ink, brass, 0.7),
};

const W = 256;
const H = 560;

const texture = (w: number, h: number, draw: (ctx: Ctx) => void): CanvasTexture => {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx);
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
};

const leaf = (ctx: Ctx, edge: string, mid: string) => {
  const g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, edge);
  g.addColorStop(0.45, mid);
  g.addColorStop(1, edge);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
};

const plate = (ctx: Ctx, number: string, y: number, inked: boolean) => {
  ctx.fillStyle = inked ? "rgba(233,226,211,0.45)" : "rgba(12,11,10,0.45)";
  ctx.fillRect(W / 2 - 24, y, 48, 24);
  ctx.strokeStyle = inked ? "rgba(12,11,10,0.6)" : "rgba(200,150,62,0.8)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(W / 2 - 24, y, 48, 24);
  ctx.fillStyle = inked ? ink : brass;
  ctx.font = `500 14px ${cssVar("--nf-mono", "monospace")}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(number, W / 2, y + 13);
};

const glass = (ctx: Ctx, x: number, y: number, w: number, h: number) => {
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, "rgba(233,226,211,0.2)");
  g.addColorStop(0.55, "rgba(12,11,10,0.9)");
  g.addColorStop(1, "rgba(12,11,10,0.95)");
  ctx.fillStyle = g;
};

const cinema = (ctx: Ctx, number: string) => {
  leaf(ctx, mixHex(ink, rec, 0.2), mixHex(ink, rec, 0.36));
  ctx.save();
  ctx.beginPath();
  ctx.rect(26, 232, 204, 240);
  ctx.clip();
  ctx.fillStyle = "rgba(12,11,10,0.25)";
  ctx.fillRect(26, 232, 204, 240);
  ctx.strokeStyle = "rgba(12,11,10,0.5)";
  ctx.lineWidth = 1;
  for (let k = -260; k < 260; k += 20) {
    ctx.beginPath();
    ctx.moveTo(26 + k, 232);
    ctx.lineTo(26 + k + 240, 472);
    ctx.moveTo(230 - k, 232);
    ctx.lineTo(230 - k - 240, 472);
    ctx.stroke();
  }
  ctx.fillStyle = brass;
  for (let yy = 232; yy <= 472; yy += 20) for (let xx = 26 + ((yy - 232) / 20) % 2 * 10; xx <= 230; xx += 20) {
    ctx.beginPath();
    ctx.arc(xx, yy, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle = "rgba(12,11,10,0.6)";
  ctx.strokeRect(26, 232, 204, 240);
  glass(ctx, 72, 74, 112, 112);
  ctx.beginPath();
  ctx.arc(128, 130, 54, 0, Math.PI * 2);
  ctx.fill();
  const ring = ctx.createLinearGradient(70, 70, 186, 190);
  ring.addColorStop(0, paper);
  ring.addColorStop(0.3, brass);
  ring.addColorStop(1, mixHex(ink, brass, 0.6));
  ctx.strokeStyle = ring;
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.strokeStyle = "rgba(233,226,211,0.25)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(128, 130, 40, Math.PI * 1.1, Math.PI * 1.45);
  ctx.stroke();
  const kick = ctx.createLinearGradient(0, 505, 0, H);
  kick.addColorStop(0, mixHex(ink, brass, 0.75));
  kick.addColorStop(1, mixHex(ink, brass, 0.45));
  ctx.fillStyle = kick;
  ctx.fillRect(0, 505, W, H - 505);
  plate(ctx, number, 14, false);
};

const lab = (ctx: Ctx, number: string) => {
  leaf(ctx, mixHex(ink, steel, 0.28), mixHex(ink, steel, 0.48));
  for (const y of [44, 206, 390]) {
    ctx.fillStyle = "rgba(12,11,10,0.25)";
    ctx.fillRect(14, y, W - 28, 20);
    ctx.fillStyle = "rgba(12,11,10,0.55)";
    ctx.fillRect(14, y, W - 28, 1.5);
    ctx.fillRect(14, y + 18.5, W - 28, 1.5);
    ctx.fillStyle = "rgba(233,226,211,0.5)";
    for (let x = 22; x < W - 14; x += 12) {
      ctx.beginPath();
      ctx.arc(x, y + 10, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  glass(ctx, 72, 82, 112, 96);
  ctx.fillRect(72, 82, 112, 96);
  ctx.strokeStyle = "rgba(138,133,124,0.4)";
  ctx.lineWidth = 1;
  for (let x = 72; x <= 184; x += 9) {
    ctx.beginPath();
    ctx.moveTo(x, 82);
    ctx.lineTo(x, 178);
    ctx.stroke();
  }
  for (let y = 82; y <= 178; y += 9) {
    ctx.beginPath();
    ctx.moveTo(72, y);
    ctx.lineTo(184, y);
    ctx.stroke();
  }
  ctx.strokeStyle = mixHex(ink, steel, 0.6);
  ctx.lineWidth = 6;
  ctx.strokeRect(72, 82, 112, 96);
  ctx.fillStyle = "rgba(233,226,211,0.55)";
  ctx.font = `500 12px ${cssVar("--nf-mono", "monospace")}`;
  ctx.textAlign = "center";
  ctx.fillText(`STUDIO · ${number}`, W / 2, 520);
  plate(ctx, number, 12, false);
};

const deco = (ctx: Ctx, number: string) => {
  const cream = mixHex(ink, mixHex(brass, paper, 0.82), 0.8);
  leaf(ctx, mixHex(ink, cream, 0.88), cream);
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.moveTo(20, 128);
  ctx.arc(128, 128, 108, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = brass;
  ctx.lineWidth = 2;
  for (let a = Math.PI; a <= Math.PI * 2 + 0.001; a += Math.PI / 12) {
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.lineTo(128 + Math.cos(a) * 106, 128 + Math.sin(a) * 106);
    ctx.stroke();
  }
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.arc(128, 128, 22, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(128, 128, 108, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.stroke();
  for (const y of [168, 350]) {
    ctx.strokeStyle = "rgba(12,11,10,0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(36, y, 184, 160);
    ctx.strokeStyle = "rgba(12,11,10,0.18)";
    ctx.lineWidth = 1;
    ctx.strokeRect(44, y + 8, 168, 144);
    ctx.fillStyle = "rgba(233,226,211,0.18)";
    ctx.fillRect(37, y + 1, 182, 2);
  }
  ctx.fillStyle = "rgba(12,11,10,0.25)";
  ctx.fillRect(0, 532, W, 28);
  plate(ctx, number, 136, true);
};

const grain = (ctx: Ctx) => {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let x = 0; x < W; x += 3) {
    ctx.strokeStyle = `rgba(12,11,10,${0.04 + rnd() * 0.14})`;
    ctx.lineWidth = 1 + rnd();
    ctx.beginPath();
    for (let y = 0; y <= H; y += 20) ctx.lineTo(x + Math.sin(y * 0.02 + x) * 1.6, y);
    ctx.stroke();
  }
};

const theatre = (ctx: Ctx, number: string) => {
  leaf(ctx, mixHex(ink, brass, 0.24), mixHex(ink, brass, 0.4));
  grain(ctx);
  const pw = 103;
  const ph = 152;
  for (let r = 0; r < 3; r += 1)
    for (let c = 0; c < 2; c += 1) {
      const x = 18 + c * (pw + 14);
      const y = 44 + r * (ph + 14);
      ctx.fillStyle = "rgba(12,11,10,0.1)";
      ctx.fillRect(x, y, pw, ph);
      ctx.fillStyle = "rgba(233,226,211,0.12)";
      ctx.fillRect(x, y, pw, 3);
      ctx.fillRect(x, y, 3, ph);
      ctx.fillStyle = "rgba(12,11,10,0.45)";
      ctx.fillRect(x, y + ph - 3, pw, 3);
      ctx.fillRect(x + pw - 3, y, 3, ph);
      ctx.strokeStyle = "rgba(12,11,10,0.25)";
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 10, y + 10, pw - 20, ph - 20);
    }
  plate(ctx, number, 10, false);
};

const lacquer = (ctx: Ctx, number: string) => {
  leaf(ctx, ink, mixHex(ink, paper, 0.07));
  ctx.strokeStyle = "rgba(200,150,62,0.7)";
  ctx.lineWidth = 2;
  ctx.strokeRect(15, 15, W - 30, H - 30);
  ctx.strokeStyle = "rgba(200,150,62,0.25)";
  ctx.lineWidth = 1;
  ctx.strokeRect(21, 21, W - 42, H - 42);
  ctx.fillStyle = "rgba(200,150,62,0.4)";
  ctx.fillRect(W / 2 - 0.5, 21, 1, H - 42);
  ctx.strokeStyle = "rgba(200,150,62,0.85)";
  ctx.lineWidth = 2;
  for (const y of [212, 256, 300]) {
    ctx.beginPath();
    ctx.moveTo(84, y);
    ctx.lineTo(128, y + 40);
    ctx.lineTo(172, y);
    ctx.stroke();
  }
  plate(ctx, number, 34, false);
};

const painters: Record<DoorKind, (ctx: Ctx, number: string) => void> = { cinema, lab, deco, theatre, lacquer };

export const paintLeaf = (kind: DoorKind, number: string): CanvasTexture => texture(W, H, (ctx) => painters[kind](ctx, number));

export const paintInterior = (seed: number): CanvasTexture =>
  texture(128, 280, (ctx) => {
    ctx.fillStyle = "#151311";
    ctx.fillRect(0, 0, 128, 280);
    const g = ctx.createRadialGradient(64 + ((seed * 37) % 40) - 20, 200, 4, 64, 200, 170);
    g.addColorStop(0, "rgba(200,150,62,0.85)");
    g.addColorStop(0.5, "rgba(200,150,62,0.25)");
    g.addColorStop(1, "rgba(12,11,10,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 280);
    ctx.fillStyle = "rgba(12,11,10,0.9)";
    ctx.beginPath();
    ctx.ellipse(64, 280, 22, 120, 0, Math.PI, Math.PI * 2);
    ctx.fill();
  });

export const paintSpill = (): CanvasTexture =>
  texture(128, 128, (ctx) => {
    const g = ctx.createRadialGradient(64, 0, 0, 64, 0, 128);
    g.addColorStop(0, "rgba(200,150,62,0.9)");
    g.addColorStop(0.6, "rgba(200,150,62,0.2)");
    g.addColorStop(1, "rgba(200,150,62,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  });
