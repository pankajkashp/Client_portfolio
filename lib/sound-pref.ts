import { useClientValue } from "./use-client-value";

const KEY = "pu-sound";
const EVENT = "pu-sound-change";

export const soundOn = () => typeof window !== "undefined" && window.localStorage.getItem(KEY) === "on";

export const setSound = (on: boolean) => {
  window.localStorage.setItem(KEY, on ? "on" : "off");
  window.dispatchEvent(new Event(EVENT));
};

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
};

export const useSoundOn = () => useClientValue(soundOn, false, subscribe);
