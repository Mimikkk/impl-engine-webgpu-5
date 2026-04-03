import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@nimir/engine-core": path.resolve(root, "workspace/libs/engine/src/index.ts"),
      "@nimir/engine-react": path.resolve(root, "workspace/libs/react/src/index.ts"),
    },
  },
  test: {
    include: ["workspace/**/*.test.ts", "workspace/**/*.spec.ts"],
    environment: "node",
  },
});
