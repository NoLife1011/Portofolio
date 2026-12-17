import { createServer } from "vite";
import { createPreviewServer } from "./preview.mjs";

// Test-only host. Both servers close through their APIs instead of shell process-tree kills.
const preview = createPreviewServer();
let development;
let stopping;

function stop() {
  stopping ??= (async () => {
    await starting.catch(() => {});
    try {
      await development?.close();
    } finally {
      if (preview.listening) {
        await new Promise((resolve, reject) => {
          preview.close((error) => (error ? reject(error) : resolve()));
          preview.closeAllConnections();
        });
      }
      if (process.connected) process.disconnect();
    }
  })();
  return stopping;
}

process.on("message", (message) => {
  if (message === "stop") void stop();
});
process.once("disconnect", () => void stop());

async function start() {
  await new Promise((resolve, reject) => {
    preview.once("error", reject);
    preview.listen(4173, "127.0.0.1", resolve);
  });
  development = await createServer({
    server: { host: "127.0.0.1", port: 5173, strictPort: true, open: false },
    clearScreen: false,
  });
  await development.listen();
}

const starting = start();
try {
  await starting;
  if (!stopping && process.connected) process.send("ready");
} catch (error) {
  if (process.connected)
    process.send({
      error: error instanceof Error ? error.message : String(error),
    });
  process.exitCode = 1;
  await stop();
}
