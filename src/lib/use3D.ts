import { useState } from "react";

// 3D sirf badi screen, motion allowed aur WebGL hone par.
export function use3D() {
  const [ok] = useState(() => {
    if (!window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches) return false;
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  });
  return ok;
}
