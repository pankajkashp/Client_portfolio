import { BufferAttribute, BufferGeometry, LinearFilter, ShaderMaterial, SRGBColorSpace, TextureLoader, Vector2, Vector3, type Texture } from "three";
import { mix, palette } from "./palette";

const vertex = `
uniform sampler2D map;
uniform sampler2D relief;
uniform vec3 light;
uniform vec3 low;
uniform vec3 mid;
uniform vec3 high;
uniform vec2 mouse;
uniform float time;
uniform float form;
uniform float pitch;
uniform float scale;
attribute vec3 seed;
varying vec3 vColor;
varying float vFade;
float rain(float speed, float shift) {
  float gap = fract(uv.y + time * speed + shift);
  return pow(1.0 - gap, 7.0);
}
void main() {
  vec4 c = texture2D(map, uv);
  vec4 r = texture2D(relief, uv);
  vec3 n = normalize(r.rgb * 2.0 - 1.0);
  float body = step(0.5, c.a);
  float lum = pow(dot(c.rgb, vec3(0.72, 0.2, 0.08)), 0.4545);
  vec4 soft = textureLod(map, uv, 4.0);
  float around = pow(dot(soft.rgb / max(soft.a, 0.05), vec3(0.72, 0.2, 0.08)), 0.4545);
  lum = clamp(lum + (lum - around) * 0.65, 0.0, 1.0);
  float lit = max(dot(n, normalize(light)), 0.0);
  float tone = (smoothstep(0.14, 0.9, lum) * (0.66 + 0.5 * lit) + 0.16 * lit) * mix(0.66, 1.0, smoothstep(0.34, 0.5, uv.y));
  float drop = rain(0.05 + seed.x * 0.09, seed.y);

  vec3 p = position;
  p.z += body * (r.b - 0.62) * 0.95 - (1.0 - body) * 0.35;
  vec2 away = p.xy - mouse;
  float near = body * exp(-dot(away, away) * 9.0);
  p.z += near * 0.3;
  p.xy += normalize(away + 0.0001) * near * 0.05;
  p += (vec3(seed.x, seed.y, seed.z) - 0.5) * vec3(0.5, 0.9, 2.2) * form;

  float glow = drop * 0.55 + near * 0.4;
  float size = mix(0.34, 1.12, clamp(tone, 0.0, 1.0)) + glow * 0.22;
  vColor = mix(mix(low, mid, smoothstep(0.0, 0.42, tone)), high, smoothstep(0.38, 0.85, tone));
  vColor = mix(vColor, high, glow * 0.7);
  float side = smoothstep(0.0, 0.12, uv.x) * smoothstep(1.0, 0.88, uv.x) * smoothstep(1.0, 0.85, uv.y);
  float stray = step(0.62, seed.z) * drop * side;
  size = mix(stray * 0.55, size, body);
  vColor = mix(mid * stray, vColor, body);
  vFade = smoothstep(0.02, 0.24, uv.y);
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = size * pitch * scale * projectionMatrix[1][1] / -view.z;
  if (size < 0.06 || vFade < 0.02) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`;

const fragment = `
varying vec3 vColor;
varying float vFade;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.36, d);
  if (a < 0.05) discard;
  gl_FragColor = vec4(vColor, a * vFade);
  #include <colorspace_fragment>
}`;

export const loadPortrait = async (photo: string, shape: string): Promise<{ map: Texture; relief: Texture }> => {
  const loader = new TextureLoader();
  const [map, relief] = await Promise.all([loader.loadAsync(photo), loader.loadAsync(shape)]);
  map.colorSpace = SRGBColorSpace;
  map.premultiplyAlpha = true;
  relief.generateMipmaps = false;
  relief.minFilter = LinearFilter;
  return { map, relief };
};

const noise = (n: number) => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};

export const dotGrid = (width: number, height: number, cols: number): BufferGeometry => {
  const rows = Math.round((cols * height) / width);
  const position = new Float32Array(cols * rows * 3);
  const uv = new Float32Array(cols * rows * 2);
  const seed = new Float32Array(cols * rows * 3);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      const u = (x + 0.5) / cols;
      const v = (y + 0.5) / rows;
      position.set([(u - 0.5) * width, (v - 0.5) * height, 0], i * 3);
      uv.set([u, v], i * 2);
      seed.set([noise(x), noise(x + 400), noise(x + 900)], i * 3);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(position, 3));
  g.setAttribute("uv", new BufferAttribute(uv, 2));
  g.setAttribute("seed", new BufferAttribute(seed, 3));
  return g;
};

export const dotMaterial = (map: Texture, relief: Texture, pitch: number) =>
  new ShaderMaterial({
    transparent: true,
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: {
      map: { value: map },
      relief: { value: relief },
      light: { value: new Vector3(0.5, 0.5, 0.9) },
      low: { value: mix(palette.ink, palette.brass, 0.6) },
      mid: { value: mix(palette.brass, palette.paper, 0.08) },
      high: { value: mix(palette.paper, palette.brass, 0.04) },
      mouse: { value: new Vector2(99, 99) },
      time: { value: 0 },
      form: { value: 1 },
      pitch: { value: pitch },
      scale: { value: 1 },
    },
  });
