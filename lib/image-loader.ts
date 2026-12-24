type LoaderArgs = { src: string; width: number };

export default function imageLoader({ src, width }: LoaderArgs) {
  return width <= 640 ? src.replace(/^(\/posters\/.+)-1280\.webp$/, "$1-640.webp") : src;
}
