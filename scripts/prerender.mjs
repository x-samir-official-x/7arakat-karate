#!/usr/bin/env node
/**
 * Static prerender for Vercel.
 *
 * After `vite build`, this script invokes the SSR worker entry with a fake
 * Request("/") and writes the rendered HTML to `dist/client/index.html`.
 * That file is what Vercel serves as a plain static page — no Cloudflare
 * Worker, no edge function, just static HTML + the existing client bundle.
 */
import { writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = dirname(fileURLToPath(import.meta.url)) + "/..";
const serverEntry = join(root, "dist/server/index.js");
const clientDir = join(root, "dist/client");

if (!existsSync(serverEntry)) {
  console.error("[prerender] Missing dist/server/index.js — run `vite build` first.");
  process.exit(1);
}

const mod = await import(pathToFileURL(serverEntry).href);
const handler = mod.default ?? mod.fetch;
if (!handler || typeof handler.fetch !== "function" && typeof handler !== "function") {
  console.error("[prerender] Server entry has no fetch handler.");
  process.exit(1);
}

const fetchFn = typeof handler === "function" ? handler : handler.fetch.bind(handler);

const routes = ["/"];

for (const path of routes) {
  const req = new Request("http://localhost" + path, { method: "GET" });
  const res = await fetchFn(req, {}, { waitUntil() {}, passThroughOnException() {} });
  if (!res || !res.ok) {
    console.error(`[prerender] ${path} → ${res?.status ?? "no response"}`);
    process.exit(1);
  }
  const html = await res.text();
  const outPath = path === "/" ? join(clientDir, "index.html") : join(clientDir, path.replace(/^\//, ""), "index.html");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, "utf8");
  console.log(`[prerender] ${path} → ${outPath} (${html.length} bytes)`);
}

console.log("[prerender] Done.");