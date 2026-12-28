import { Capacitor } from "@capacitor/core";
import { App } from "@capacitor/app";
import { Haptics, ImpactStyle } from "@capacitor/haptics";
import { useEffect, useRef } from "react";

export const native = Capacitor.isNativePlatform();
export const home = import.meta.env.BASE_URL;
export const preview = home + "?demo=1&quick=1";
export function tap() {
  if (native) void Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
}

type Layer = { level: number; close: () => void };
const layers = new Set<Layer>();
function back() {
  const current = [...layers].sort((a, b) => b.level - a.level)[0];
  current?.close();
  return !!current;
}
// One sentinel entry is enough for nested sheets and details on mobile browsers.
function guard() {
  if (!native && layers.size && !history.state?.polilink)
    history.pushState({ polilink: true }, "");
}
export function useBack(active: boolean, level: number, close: () => void) {
  const latest = useRef(close);
  latest.current = close;
  useEffect(() => {
    if (!active) return;
    const layer = { level, close: () => latest.current() };
    layers.add(layer);
    guard();
    return () => {
      layers.delete(layer);
    };
  }, [active, level]);
}
if (native) {
  void App.addListener("backButton", ({ canGoBack }) => {
    if (back()) return;
    if (canGoBack) history.back();
    else void App.minimizeApp();
  });
} else {
  window.addEventListener("popstate", () => {
    if (back()) setTimeout(guard, 0);
    else if (!history.state?.polilink && history.length > 1) history.back();
  });
}
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && back()) e.preventDefault();
});
