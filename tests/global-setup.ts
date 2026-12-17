import { fork } from "node:child_process";
import { fileURLToPath } from "node:url";

export default async function setup() {
  // Native Node avoids conflicts between Playwright's ESM loader and Vite's config loader.
  const child = fork(
    fileURLToPath(new URL("../scripts/e2e-servers.mjs", import.meta.url)),
    { stdio: ["ignore", "inherit", "inherit", "ipc"], execArgv: [] },
  );
  const exited = new Promise<void>((resolve, reject) => {
    child.once("error", reject);
    child.once("exit", (code) =>
      code === 0
        ? resolve()
        : reject(new Error(`E2E servers exited with code ${code}.`)),
    );
  });
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function teardown() {
    if (child.connected) child.send("stop");
    try {
      await Promise.race([
        exited,
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => {
            child.kill();
            reject(new Error("E2E servers did not close within 15 seconds."));
          }, 15_000);
        }),
      ]);
    } finally {
      clearTimeout(timer);
    }
  }

  try {
    await Promise.race([
      new Promise<void>((resolve, reject) => {
        child.on("message", (message) => {
          if (message === "ready") resolve();
          else if (typeof message === "object" && message && "error" in message)
            reject(new Error(String(message.error)));
        });
        timer = setTimeout(
          () => reject(new Error("E2E server startup timed out.")),
          30_000,
        );
      }),
      exited.then(() => {
        throw new Error("E2E servers exited before readiness.");
      }),
    ]);
    return teardown;
  } catch (error) {
    clearTimeout(timer);
    try {
      await teardown();
    } catch (cleanupError) {
      throw new AggregateError(
        [error, cleanupError],
        "E2E startup and cleanup failed.",
      );
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}
