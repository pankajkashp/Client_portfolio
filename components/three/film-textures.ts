import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";
import { cssVar, palette } from "./palette";

const make = (w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void): CanvasTexture => {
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

export const filmStripTexture = (): CanvasTexture => {
  const tex = make(256, 64, (ctx) => {
    ctx.fillStyle = palette.ink;
    ctx.fillRect(0, 0, 256, 64);
    ctx.fillStyle = "rgba(200,150,62,0.22)";
    ctx.fillRect(0, 14, 256, 36);
    ctx.fillStyle = "rgba(233,226,211,0.08)";
    for (let x = 4; x < 256; x += 64) ctx.fillRect(x, 16, 56, 32);
    ctx.fillStyle = "rgba(233,226,211,0.55)";
    for (let x = 6; x < 256; x += 16) {
      ctx.fillRect(x, 4, 8, 6);
      ctx.fillRect(x, 54, 8, 6);
    }
  });
  tex.wrapS = RepeatWrapping;
  return tex;
};

export const stripeTexture = (): CanvasTexture => {
  const tex = make(256, 32, (ctx) => {
    ctx.fillStyle = palette.ink;
    ctx.fillRect(0, 0, 256, 32);
    ctx.fillStyle = palette.paper;
    for (let x = -32; x < 288; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 32);
      ctx.lineTo(x + 24, 32);
      ctx.lineTo(x + 44, 0);
      ctx.lineTo(x + 20, 0);
      ctx.closePath();
      ctx.fill();
    }
  });
  return tex;
};

export const slateFaceTexture = (): CanvasTexture => {
  const mono = cssVar("--nf-mono", "monospace");
  const display = cssVar("--nf-display", "sans-serif");
  return make(512, 352, (ctx) => {
    ctx.fillStyle = "#151311";
    ctx.fillRect(0, 0, 512, 352);
    ctx.strokeStyle = "rgba(233,226,211,0.55)";
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 14, 484, 324);
    ctx.beginPath();
    ctx.moveTo(14, 118);
    ctx.lineTo(498, 118);
    ctx.moveTo(14, 230);
    ctx.lineTo(498, 230);
    ctx.moveTo(176, 118);
    ctx.lineTo(176, 230);
    ctx.moveTo(337, 118);
    ctx.lineTo(337, 230);
    ctx.stroke();
    ctx.fillStyle = "rgba(233,226,211,0.6)";
    ctx.font = `500 16px ${mono}`;
    ctx.fillText("PROD.", 28, 40);
    ctx.fillText("SCENE", 28, 142);
    ctx.fillText("TAKE", 190, 142);
    ctx.fillText("ROLL", 351, 142);
    ctx.fillText("DIRECTOR", 28, 254);
    ctx.fillText("DATE", 351, 254);
    ctx.fillStyle = palette.paper;
    ctx.font = `800 54px ${display}`;
    ctx.fillText("CUT TO THE FEELING", 28, 98);
    ctx.font = `500 44px ${mono}`;
    ctx.fillText("01", 28, 206);
    ctx.fillText("01", 190, 206);
    ctx.fillStyle = palette.brass;
    ctx.fillText("A001", 351, 206);
    ctx.fillStyle = palette.paper;
    ctx.font = `500 28px ${mono}`;
    ctx.fillText("P. UPADHYAY", 28, 310);
    ctx.fillText("2026", 351, 310);
    ctx.fillStyle = palette.rec;
    ctx.beginPath();
    ctx.arc(474, 38, 8, 0, Math.PI * 2);
    ctx.fill();
  });
};
