import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readdirSync, readFileSync, mkdirSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { roadmapData } from "./src/mock/roadmap.mjs";
import { adminData } from "./src/mock/admin-content.mjs";
import { scholarshipPrograms } from "./src/mock/scholarship-programs.mjs";

const mockResponses = new Map([
  ["mock/roadmap.txt", roadmapData],
  ["mock/admin-content.txt", adminData],
  ["mock/scholarship-programs.txt", scholarshipPrograms],
]);

let siteBase = "/";

const legacyPaths = new Map(
  [
    ...["subjects", "challenges", "smart-assistant", "admin-dashboard", "development-roadmap", "scholarships", "level-analysis", "notifications", "sponsorships", "saved-items", "madarik-aniqadh", "personal-profile", "my-study-plan", "madarik-lab", "curriculum-search"].map((name) => [
      "/" + name + ".html",
      "/react/" + name,
    ]),
    ["/Home.html", "/"],
  ],
);

function getHtmlFiles() {
  const staticFiles = readdirSync(".").filter(
    (file) => file.endsWith(".html") && file !== "index.html",
  );
  const redirectFiles = [...legacyPaths.keys()].map((path) => path.slice(1));
  return [...new Set([...staticFiles, ...redirectFiles])];
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "madarik-mock-api",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = new URL(req.url, "http://localhost");
          const base = server.config.base;
          const fileName = url.pathname.slice(base.length);
          if (req.method !== "GET" || !url.pathname.startsWith(base) || !mockResponses.has(fileName)) {
            return next();
          }

          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify(mockResponses.get(fileName)));
        });
      },
      generateBundle() {
        // GitHub Pages serves static files, so emit the same response for each URL.
        for (const [fileName, data] of mockResponses) {
          this.emitFile({ type: "asset", fileName, source: JSON.stringify(data) });
        }
      },
    },
    {
      name: "madarik-html-pages",
      configResolved(config) {
        siteBase = config.base;
      },
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = new URL(req.url, "http://localhost");
          const route = legacyPaths.get(url.pathname);
          if (!route) return next();
          res.writeHead(302, { Location: route + url.search });
          res.end();
        });
      },
      generateBundle() {
        const files = getHtmlFiles();
        files.push(...readdirSync("image").map((file) => "image/" + file));
        for (const fileName of files) {
          const route = legacyPaths.get("/" + fileName);
          const source = route
            ? '<!doctype html><meta charset="utf-8"><script>location.replace(' +
              JSON.stringify(siteBase + route.slice(1)) +
              '+location.search+location.hash)</script><a href="' +
              siteBase + route.slice(1) +
              '">فتح الصفحة</a>'
            : readFileSync(fileName);
          this.emitFile({ type: "asset", fileName, source });
        }
      },
      writeBundle({ dir }) {
        if (siteBase === "/") return;
        // Pages serves files directly, so each React route needs an entry for refreshes.
        const aliases = getHtmlFiles().map(file => file.slice(0, -5).toLowerCase());
        for (const route of [...legacyPaths.values(), ...aliases, "/login", "/register"]) {
          const folder = join(dir, route);
          mkdirSync(folder, { recursive: true });
          copyFileSync(join(dir, "index.html"), join(folder, "index.html"));
        }
      },
    },
  ],
  server: { open: false },
});
