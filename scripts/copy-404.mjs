import { copyFile } from "node:fs/promises";

// GitHub Pages serves 404.html for unknown paths. The app itself is an SPA, so
// a copy of index.html lets deep project URLs boot the router.
await copyFile(
  new URL("../dist/index.html", import.meta.url),
  new URL("../dist/404.html", import.meta.url),
);
