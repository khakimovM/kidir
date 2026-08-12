import { defineConfig } from "tsup";

export default defineConfig((options) => ({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  // Never clean in watch mode. Cleaning republishes dist/ from scratch, and the
  // .d.ts lands ~1.5s after the .js — a window where consumers resolve the entry
  // but find no types (TS7016), or nothing at all (TS2307). tsc --watch does not
  // watch node_modules, so it never recovers. A one-shot build still cleans.
  clean: !options.watch,
  sourcemap: true,
}));
