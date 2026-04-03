import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  devToolbar: { enabled: false },
  integrations: [
    starlight({
      title: "Nimir Engine",
      description: "WebGPU engine documentation and examples",
      customCss: ["./src/styles/playground.css"],
      sidebar: [
        { label: "Home", link: "/" },
        {
          label: "Guides",
          items: ["guides/engine-primer"],
        },
        {
          label: "Samples",
          items: ["samples/playground"],
        },
      ],
    }),
    mdx({ optimize: false }),
    react(),
  ],
  vite: {
    resolve: {
      alias: {
        "@nimir/engine-core": path.resolve(root, "../../libs/engine/src/index.ts"),
        "@nimir/engine-react": path.resolve(root, "../../libs/react/src/index.ts"),
      },
    },
    ssr: {
      noExternal: ["@nimir/engine-core", "@nimir/engine-react"],
    },
  },
});
