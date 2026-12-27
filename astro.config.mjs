import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  build: { inlineStylesheets: "always" },
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
