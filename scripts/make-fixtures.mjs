import { mkdir } from "node:fs/promises";
import { ffmpeg } from "./lib/media.mjs";

const out = "public/dev-media";
const sizes = { "16x9": [640, 360], "9x16": [360, 640], "1x1": [480, 480] };
const font = "/System/Library/Fonts/Supplemental/Courier New.ttf";

const input = (w, h, seconds) => ["-f", "lavfi", "-i", `gradients=s=${w}x${h}:c0=0x0C0B0A:c1=0xC8963E:c2=0x0C0B0A:c3=0x8A857C:nb_colors=4:speed=0.02:d=${seconds}:r=24`];

const filter = (w, label) => [
  "-vf", `drawtext=fontfile='${font}':text='DEV SAMPLE ${label}':fontcolor=0xE9E2D3:fontsize=${Math.round(w / 18)}:x=(w-tw)/2:y=h*0.42,drawtext=fontfile='${font}':timecode='00\\:00\\:00\\:00':rate=24:fontcolor=0xE9E2D3:fontsize=${Math.round(w / 24)}:x=(w-tw)/2:y=h*0.55`,
];

await mkdir(out, { recursive: true });
for (const [key, [w, h]] of Object.entries(sizes)) {
  await ffmpeg([...input(w, h, 6), ...filter(w, key), "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "30", "-movflags", "+faststart", `${out}/preview-${key}.mp4`]);
  await mkdir(`${out}/hls-${key}`, { recursive: true });
  await ffmpeg([
    ...input(w * 2, h * 2, 14),
    "-f", "lavfi", "-i", "sine=frequency=220:duration=14",
    ...filter(w * 2, key),
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "28", "-c:a", "aac", "-b:a", "64k", "-shortest",
    "-hls_time", "2", "-hls_playlist_type", "vod", "-hls_segment_type", "fmp4", "-hls_fmp4_init_filename", "init.mp4", "-hls_segment_filename", `${out}/hls-${key}/seg-%03d.m4s`,
    `${out}/hls-${key}/index.m3u8`,
  ]);
  console.log(`fixtures ${key} done`);
}
