import { z } from "astro/zod";
import catalog from "./src/releases.json" with { type: "json" };
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

const https = z.url({ protocol: /^https$/ });
const releases = z.array(z.object({
  id: z.string().regex(/^\d+$/),
  github: https,
  shanghai: https.optional(),
})).parse(catalog);
if (new Set(releases.map(r => r.id)).size !== releases.length)
  throw new Error("资源序号重复");

export default defineConfig({
  build: { inlineStylesheets: "always" },
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
