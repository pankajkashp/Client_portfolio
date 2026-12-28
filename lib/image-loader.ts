type LoaderArgs = { src: string; width: number };

export default function imageLoader({ src, width }: LoaderArgs) {
  return src.replace(/^(\/posters\/.+)-1280\.webp$/, `$1-${width}.webp`);
}
