import { existsSync, statSync } from "node:fs";
import { createReadStream } from "node:fs";
import { mkdir } from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");
const buildScript = path.join(rootDir, "scripts", "build.mjs");

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

function resolvePathname(requestPath) {
  const sanitized = decodeURIComponent(requestPath.split("?")[0]);
  if (sanitized === "/" || sanitized === "") {
    return path.join(publicDir, "index.html");
  }
  return path.join(publicDir, sanitized);
}

function send404(response) {
  response.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify({ success: false, message: "Frontend file not found." }));
}

function sendFile(filePath, response) {
  const extension = path.extname(filePath).toLowerCase();
  const contentType = contentTypes[extension] || "application/octet-stream";
  response.writeHead(200, {
    "Content-Type": contentType,
    "Cache-Control": "no-store",
  });
  createReadStream(filePath).pipe(response);
}

async function runBuild() {
  await mkdir(publicDir, { recursive: true });
  await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [buildScript], {
      cwd: rootDir,
      stdio: "inherit",
    });

    child.once("exit", (code) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(new Error(`Build process exited with code ${code}`));
    });
  });
}

async function startServer() {
  await runBuild();

  const port = Number(process.env.PORT || 5173);
  const server = http.createServer((request, response) => {
    const targetPath = resolvePathname(request.url || "/");
    const fallbackHtml = `${targetPath}.html`;

    if (existsSync(targetPath) && statSync(targetPath).isFile()) {
      sendFile(targetPath, response);
      return;
    }

    if (existsSync(fallbackHtml) && statSync(fallbackHtml).isFile()) {
      sendFile(fallbackHtml, response);
      return;
    }

    send404(response);
  });

  server.listen(port, () => {
    console.log(`Frontend server running at http://localhost:${port}`);
    console.log("Press Ctrl+C to stop.");
  });
}

startServer().catch((error) => {
  console.error("Server failed to start.");
  console.error(error);
  process.exitCode = 1;
});
