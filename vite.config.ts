// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { createRequire } from "node:module";

import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Solana libraries import the Node "buffer" builtin. The browser/worker build
// otherwise replaces it with an empty stub, so `Buffer` ends up undefined and the
// page crashes with "can't access property 'from'". Force it to the JS polyfill.
const require = createRequire(import.meta.url);
const bufferPolyfill = require.resolve("buffer/index.js");

const forceBufferPolyfill = {
  name: "force-buffer-polyfill",
  enforce: "pre" as const,
  // Dev pre-bundles `buffer` correctly on its own; forcing the raw CJS file there
  // breaks named-export interop. Only needed for the production bundle.
  apply: "build" as const,
  resolveId(id: string) {
    if (id === "buffer" || id === "node:buffer") return bufferPolyfill;
    return null;
  },
};

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  plugins: [forceBufferPolyfill],
  vite: {
    define: {
      global: "globalThis",
    },
  },
});

