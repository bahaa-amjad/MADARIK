import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readdirSync, readFileSync } from "node:fs";

const legacyPaths = new Map(
  [
    ...["subjects", "challenges", "smart-assistant", "admin-dashboard", "development-roadmap", "scholarships", "level-analysis", "notifications", "sponsorships"].map((name) => [
      "/" + name + ".html",
      "/react/" + name,
    ]),
    ["/Home.html", "/"],
  ],
);

export default defineConfig({
  plugins: [
    react(),
    {
      name: "madarik-html-pages",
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
        const files = readdirSync(".").filter(
          (file) => file.endsWith(".html") && file !== "index.html",
        );
        files.push(
          "Sticky-Header.js",
          "saved-items.js",
          "madarik-rescue.js",
          "personal-profile.js",
          ...readdirSync("image").map((file) => "image/" + file),
        );
        for (const fileName of files) {
          const route = legacyPaths.get("/" + fileName);
          const source = route
            ? '<!doctype html><meta charset="utf-8"><script>location.replace(' +
              JSON.stringify(route) +
              '+location.search+location.hash)</script><a href="' +
              route +
              '">فتح الصفحة</a>'
            : readFileSync(fileName);
          this.emitFile({ type: "asset", fileName, source });
        }
      },
    },
  ],
  server: { open: "/" },
});
