import { join } from "path";
import { existsSync, statSync } from "fs";

const PORT = Number(process.env.PORT) || 3000;
const DIST_DIR = join(import.meta.dir, "dist");

console.log(`\n======================================================`);
console.log(`🚀 HOPE Web Dev Server (Powered by Bun Runtime)`);
console.log(`Serving from: ${DIST_DIR}`);
console.log(`======================================================\n`);

const server = Bun.serve({
  port: PORT,
  fetch(req) {
    const url = new URL(req.url);
    let pathname = decodeURIComponent(url.pathname);

    if (pathname === "/") pathname = "/index.html";

    let filePath = join(DIST_DIR, pathname);

    // If directory, serve index.html
    if (existsSync(filePath) && statSync(filePath).isDirectory()) {
      filePath = join(filePath, "index.html");
    }

    // Pretty URL fallbacks
    if (!existsSync(filePath)) {
      if (existsSync(filePath + ".html")) {
        filePath = filePath + ".html";
      } else if (existsSync(join(filePath, "index.html"))) {
        filePath = join(filePath, "index.html");
      } else {
        filePath = join(DIST_DIR, "404.html");
      }
    }

    if (existsSync(filePath)) {
      const file = Bun.file(filePath);
      return new Response(file);
    }

    return new Response("Not Found", { status: 404 });
  },
});

console.log(`  ➜ Local:   http://localhost:${server.port}`);
console.log(`  ➜ Network: http://127.0.0.1:${server.port}\n`);
