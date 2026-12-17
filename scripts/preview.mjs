import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { gzipSync } from "node:zlib";
import { pathToFileURL } from "node:url";

// Local static verification server. Production remains Cloudflare Static Assets.
const root = resolve("build/client");
const types = {
  ".xml": "application/xml; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".data": "text/x-script",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

export function createPreviewServer() {
  return createServer(async (request, response) => {
    if (request.method !== "GET" && request.method !== "HEAD") {
      response.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    try {
      const pathname = decodeURIComponent(
        new URL(request.url, "http://localhost").pathname,
      );
      const path = resolve(root, `.${pathname}`);
      if (
        (path !== root && !path.startsWith(root + sep)) ||
        pathname.split("/").some((part) => part.startsWith("."))
      ) {
        response.writeHead(404).end();
        return;
      }
      const candidates = [path, `${path}.html`, resolve(path, "index.html")];
      let file;
      for (const candidate of candidates) {
        try {
          if ((await stat(candidate)).isFile()) {
            file = candidate;
            break;
          }
        } catch (error) {
          if (error.code !== "ENOENT" && error.code !== "ENOTDIR") throw error;
        }
      }
      const status = file ? 200 : 404;
      const contents = await readFile(file ?? resolve(root, "404.html"));
      const contentType =
        types[extname(file ?? "404.html")] ?? "application/octet-stream";
      const acceptsGzip = (request.headers["accept-encoding"] ?? "")
        .split(",")
        .some((encoding) => encoding.trim() === "gzip");
      const compress =
        acceptsGzip && /^(text\/|application\/(json|xml))/.test(contentType);
      const body = compress ? gzipSync(contents) : contents;
      response.writeHead(status, {
        "Content-Type": contentType,
        "Cache-Control": "no-store",
        Vary: "Accept-Encoding",
        "Content-Length": body.length,
        ...(compress ? { "Content-Encoding": "gzip" } : {}),
      });
      response.end(request.method === "HEAD" ? undefined : body);
    } catch (error) {
      response.writeHead(error instanceof URIError ? 400 : 500).end();
    }
  });
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  createPreviewServer().listen(4173, "127.0.0.1", () =>
    console.log("Static preview http://127.0.0.1:4173"),
  );
}
