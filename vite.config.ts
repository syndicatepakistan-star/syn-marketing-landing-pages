import { defineConfig, runnerImport, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { copyFile, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, URL } from "node:url";

const alias = { "@": fileURLToPath(new URL("./src", import.meta.url)) };

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Writes one HTML file per landing (`trading.html`, …) with its own title, description,
 * canonical and preview image, plus `sitemap.xml`. Link previews (WhatsApp, Instagram,
 * Discord) do not run JavaScript, so without this every page shares the same tags.
 * If the host ignores `<route>.html`, it keeps serving `index.html` and nothing breaks.
 */
function landingSeoPages(): Plugin {
  return {
    name: "landing-seo-pages",
    apply: "build",
    async writeBundle(options) {
      const outDir = options.dir ?? "dist";
      const load = <T,>(file: string) =>
        runnerImport<T>(file, { configFile: false, resolve: { alias } }).then((r) => r.module);
      const { ALL_PACKS } = await load<typeof import("./src/data/packs")>("./src/data/packs.ts");
      const { packSeo } = await load<typeof import("./src/lib/packSeo")>("./src/lib/packSeo.ts");
      const template = await readFile(path.join(outDir, "index.html"), "utf8");

      const replaceOnce = (html: string, pattern: RegExp, value: string) => {
        if (!pattern.test(html)) throw new Error(`landing-seo-pages: ${pattern} not in index.html`);
        return html.replace(pattern, (_match, before: string, after: string) => before + value + after);
      };

      const urls: string[] = [];
      for (const pack of ALL_PACKS) {
        const seo = packSeo(pack);
        const title = escapeHtml(seo.title);
        const description = escapeHtml(seo.description);
        let html = replaceOnce(template, /(<title>)[^<]*(<\/title>)/, title);
        for (const key of ['property="og:title"', 'name="twitter:title"'])
          html = replaceOnce(html, new RegExp(`(<meta\\s+${key}\\s+content=")[^"]*(")`), title);
        for (const key of ['name="description"', 'property="og:description"', 'name="twitter:description"'])
          html = replaceOnce(html, new RegExp(`(<meta\\s+${key}\\s+content=")[^"]*(")`), description);
        for (const key of ['property="og:image"', 'name="twitter:image"'])
          html = replaceOnce(html, new RegExp(`(<meta\\s+${key}\\s+content=")[^"]*(")`), encodeURI(seo.image));
        html = replaceOnce(html, /(<meta\s+property="og:url"\s+content=")[^"]*(")/, seo.url);
        html = replaceOnce(html, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, seo.url);
        html = replaceOnce(html, /(<link\s+rel="preload"\s+as="image"\s+href=")[^"]*(")/, encodeURI(seo.heroPreload));
        // These describe the default favicon image, not the pack image.
        html = html.replace(/\s*<meta\s+property="og:image:(type|width|height)"[^>]*>/g, "");
        if (!seo.heroPreload.endsWith(".webp")) html = html.replace(/(as="image"[^>]*?)\s+type="image\/webp"/, "$1");
        await writeFile(path.join(outDir, `${new URL(seo.url).pathname.slice(1)}.html`), html);
        urls.push(seo.url);
      }
      const entries = urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n");
      await writeFile(
        path.join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
      );
    },
  };
}

/**
 * The hologram business card is a standalone page in `public/card/`, separate from the React app.
 * The host serves `<name>.html` at `/<name>`, so this copy makes `/card` work without a trailing slash.
 */
function hologramCardPage(): Plugin {
  return {
    name: "hologram-card-page",
    apply: "build",
    async writeBundle(options) {
      const outDir = options.dir ?? "dist";
      await copyFile(path.join(outDir, "card", "index.html"), path.join(outDir, "card.html"));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), landingSeoPages(), hologramCardPage()],
  resolve: { alias },
  server: {
    port: 5174,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/hls.js")) return "hls";
          if (id.includes("node_modules/react-dom")) return "react-dom";
          if (id.includes("node_modules/react-router")) return "router";
          if (id.includes("node_modules/react/")) return "react";
        },
      },
    },
  },
});
