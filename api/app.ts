import express from "express";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const child = spawn(process.execPath, [path.join(dir, "worker.cjs")], {
  env: { ...process.env, PORT: "3001" },
  stdio: "inherit",
});
child.on("exit", (code) => console.log("worker exit", code));

export const app = express();
app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.get("/api/sub", async (_req, res) => {
  try {
    const r = await fetch("http://127.0.0.1:3001/sub");
    res.status(r.status).type("text/plain").send(await r.text());
  } catch {
    res.status(503).send("starting");
  }
});
