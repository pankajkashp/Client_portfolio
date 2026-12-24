const cache = new Map<string, Promise<string>>();

const fetchBlob = async (src: string) => {
  const res = await fetch(src);
  if (!res.ok) throw new Error(`${res.status} ${src}`);
  return URL.createObjectURL(await res.blob());
};

export const blobSource = (src: string): Promise<string> => {
  if (!src.startsWith("/")) return Promise.resolve(src);
  const hit = cache.get(src);
  if (hit) return hit;
  const next = fetchBlob(src).catch(() => {
    cache.delete(src);
    return src;
  });
  cache.set(src, next);
  return next;
};
