import { useSyncExternalStore } from "react";

const noop = () => () => undefined;

export const useClientValue = <T,>(read: () => T, fallback: T, subscribe: (cb: () => void) => () => void = noop): T =>
  useSyncExternalStore(subscribe, read, () => fallback);
