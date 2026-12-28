import { isLowData } from "./env";
import { loadYouTube } from "./youtube-api";

const hosts = ["https://www.youtube-nocookie.com", "https://i.ytimg.com"];
let warmed = false;

export const warmYouTube = () => {
  if (warmed || isLowData()) return;
  warmed = true;
  hosts.forEach((href) => {
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = href;
    document.head.appendChild(link);
  });
  loadYouTube().catch(() => {
    warmed = false;
  });
};
