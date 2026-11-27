import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import solid from "@solidjs/vite-plugin";
import { fileRoutes } from "filesystem-routing/vite";
import { prerender } from "prerender-crawler/vite";
import { defineConfig, type Plugin } from "vite";

// "" in production (custom domain). Set BASE_PATH only for a test build served under a sub-path.
const basePath = (process.env.BASE_PATH || "").replace(/\/+$/, "");
const routesDir = fileURLToPath(new URL("./src/routes", import.meta.url));

// Every page that gets a static HTML file: the static route modules in
// src/routes (the 404 page is written separately, below).
function staticRoutes(): string[] {
  return readdirSync(routesDir, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".tsx") && !file.includes("["))
    .map((file) => "/" + file.replace(/\.tsx$/, "").replace(/(^|\/)index$/, ""))
    .map((route) => (route.length > 1 ? route.replace(/\/$/, "") : route));
}

const pages = staticRoutes().map((route) => ({
  path: basePath + route,
  filename: route === "/" ? "index.html" : `${route.slice(1)}/index.html`,
}));

// The crawl still follows links, but only to check them: a link to anything
// that is not one of the pages above (or a file) fails the build.
const unknownLinks = new Set<string>();

// Every page is a full reload whose CSS inline-css.mjs has inlined, so nothing
// needs CSS loaded at runtime. Vite's preload helper does not know that: when
// the page's route chunk is imported it finds no matching <link> and fetches
// all that CSS again. This drops the CSS files from the helper's dependency
// lists (`__vite__mapDeps([…])`), padding with spaces so source maps still line up.
function noRuntimeCss(): Plugin {
  return {
    name: "eltech-no-runtime-css",
    apply: "build",
    applyToEnvironment: (environment) => environment.name === "client",
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        for (const chunk of Object.values(bundle)) {
          if (chunk.type !== "chunk") continue;
          const files = chunk.code.match(/m\.f=(\[[^\]]*\])/)?.[1];
          if (!files) continue;
          const isCss = (JSON.parse(files) as string[]).map((file) => file.endsWith(".css"));
          chunk.code = chunk.code.replace(/__vite__mapDeps\(\[([\d,]*)\]\)/g, (call, list: string) => {
            const kept = list.split(",").filter((index) => !isCss[Number(index)]).join(",");
            return `__vite__mapDeps([${kept}])`.padEnd(call.length, " ");
          });
        }
      },
    },
  };
}

export default defineConfig({
  base: `${basePath}/`,
  resolve: {
    alias: { "~": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  plugins: [
    // `extensions` makes the plugin also compile the `?pick=` route modules
    // the fileRoutes plugin emits (their ids end in a query string).
    // `renderMode: "async"` waits for every <Loading> boundary, so each
    // prerendered page is one complete document (no streamed fallbacks).
    solid({
      start: { clientSetup: "./src/client-setup.ts", renderMode: "async" },
      ssr: true,
      extensions: [".jsx", ".tsx"],
    }),
    fileRoutes({ types: true }),
    noRuntimeCss(),
    prerender({
      mode: "static",
      pages,
      filter(path) {
        if (!/\.[a-z0-9]+$/i.test(path)) unknownLinks.add(path);
        return false;
      },
      integrations: [
        {
          name: "eltech-unknown-links",
          teardown() {
            if (unknownLinks.size) {
              throw new Error(`Links to pages that are not prerendered:\n  ${[...unknownLinks].join("\n  ")}`);
            }
          },
        },
        {
          // The 404 page answers with a real 404 status, which the crawler
          // treats as a broken page, so it is fetched here instead and written
          // as the top-level 404.html that GitHub Pages serves for missing paths.
          name: "eltech-404-page",
          async teardown(context) {
            const response = await context.fetch(`${basePath}/404`);
            if (response.status !== 404) {
              throw new Error(`The 404 page answered ${response.status} instead of 404`);
            }
            context.emitFile({ filename: "404.html", contents: await response.text() });
          },
        },
      ],
    }),
  ],
  server: { port: 3000 },
  build: {
    target: "esnext",
    assetsInlineLimit: 0,
    sourcemap: true,
  },
});
