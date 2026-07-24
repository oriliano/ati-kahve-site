import { copyFileSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

mkdirSync("dist/server", { recursive: true });
mkdirSync("dist/.openai", { recursive: true });

copyFileSync(".openai/hosting.json", "dist/.openai/hosting.json");

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

const files = {};
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    if (name === "server" || name === ".openai") continue;
    const absolute = join(dir, name);
    if (statSync(absolute).isDirectory()) {
      walk(absolute);
      continue;
    }
    const path = `/${relative("dist", absolute).split(sep).join("/")}`;
    const extension = name.slice(name.lastIndexOf(".")).toLowerCase();
    files[path] = {
      type: mime[extension] || "application/octet-stream",
      body: readFileSync(absolute).toString("base64")
    };
  }
};
walk("dist");

writeFileSync("dist/server/index.js", `const files = ${JSON.stringify(files)};
const decode = value => {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
};
export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname === "/" ? "/index.html" : url.pathname;
    const file = files[path];
    if (!file) return new Response("Sayfa bulunamadı", { status: 404 });
    return new Response(decode(file.body), {
      headers: {
        "content-type": file.type,
        "cache-control": path === "/index.html" ? "no-cache" : "public, max-age=31536000, immutable"
      }
    });
  }
};
`, "utf8");
