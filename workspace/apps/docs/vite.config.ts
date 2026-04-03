import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const dir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: dir,
  build: {
    outDir: path.resolve(dir, "dist"),
  },
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@nimir/engine-core": path.resolve(dir, "../../libs/engine/src/index.ts"),
      "@nimir/engine-react": path.resolve(dir, "../../libs/react/src/index.ts"),
    },
  },
});
