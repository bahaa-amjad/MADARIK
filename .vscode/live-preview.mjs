import { createServer, connect } from "node:net";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { createServer as createViteServer } from "vite";

// Live Server passes its own URL when the Go Live button is pressed.
const url = new URL(process.argv[2]);
if (url.protocol !== "http:" || !["127.0.0.1", "localhost"].includes(url.hostname)) {
  throw new Error("Expected a local Live Server URL");
}
const home = url.origin + "/";
const workspaceId = createHash("sha256").update(process.cwd().toLowerCase()).digest("hex").slice(0, 16);
const pipe = "\\\\.\\pipe\\madarik-live-" + workspaceId + "-" + url.port;
const lock = createServer(socket => socket.end());
function openHome() {
  spawn("explorer.exe", [home], { stdio: "ignore", windowsHide: true }).unref();
}
lock.on("error", error => {
  if (error.code !== "EADDRINUSE") throw error;
  openHome();
});
lock.listen(pipe, async () => {
  const preview = await createViteServer({
    server: { host: "127.0.0.1", port: 5184, strictPort: true, open: false,
      ws: { host: "127.0.0.1", clientPort: 5184 } },
    plugins: [{
      name: "madarik-live-header",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          return html.replace(
            /<script src="\.\/Sticky-Header\.js" defer><\/script>/g,
            '<script type="module" src="/src/header-entry.jsx"></script>'
          );
        },
      },
    }],
  });
  await preview.listen();
  openHome();
  // Stop watching this workspace when the user stops Live Server.
  const timer = setInterval(() => {
    const probe = connect(Number(url.port), url.hostname);
    probe.on("connect", () => probe.end());
    probe.on("error", async () => {
      clearInterval(timer);
      await preview.close();
      lock.close();
    });
  }, 2500);
});
