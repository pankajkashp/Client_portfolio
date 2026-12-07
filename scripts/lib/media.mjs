import { execFile } from "node:child_process";
import { promisify } from "node:util";
import ffmpegPath from "ffmpeg-static";

const run = promisify(execFile);

export const ffmpeg = (args) => run(ffmpegPath, ["-hide_banner", "-loglevel", "error", "-y", ...args], { maxBuffer: 1 << 26 });

export const probe = async (file) => {
  const stderr = await run(ffmpegPath, ["-hide_banner", "-i", file], { maxBuffer: 1 << 24 }).then(
    (r) => r.stderr,
    (e) => e.stderr ?? "",
  );
  const size = stderr.match(/Video:.*?(\d{2,5})x(\d{2,5})/);
  const dur = stderr.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const rotated = /rotation of -?90|rotate\s*:\s*-?90/.test(stderr);
  const w = size ? Number(size[1]) : 0;
  const h = size ? Number(size[2]) : 0;
  return {
    width: rotated ? h : w,
    height: rotated ? w : h,
    duration: dur ? Number(dur[1]) * 3600 + Number(dur[2]) * 60 + Number(dur[3]) : 0,
  };
};

export const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

export const parseArgs = (argv) => {
  const out = {};
  for (const a of argv) {
    if (!a.startsWith("--")) continue;
    const [k, v = "true"] = a.slice(2).split("=");
    out[k] = v;
  }
  return out;
};
