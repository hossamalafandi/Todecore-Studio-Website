import { useState } from "react";

/** True when the browser reports a WebGL context; evaluated once. */
export function useWebGL(): boolean {
  const [available] = useState(() => {
    if (typeof document === "undefined") return false;
    try {
      const canvas = document.createElement("canvas");
      const context =
        canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      return Boolean(context);
    } catch {
      return false;
    }
  });

  return available;
}
