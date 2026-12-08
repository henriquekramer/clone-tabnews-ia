import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { resolve } from "node:path";

const SERVER_READY_TIMEOUT_MS = 30_000;
const SERVER_READY_POLL_INTERVAL_MS = 200;
const NEXT_BIN = resolve(import.meta.dirname, "..", "node_modules", ".bin", "next");

let server;

// Pede ao sistema operacional uma porta livre para não conflitar com um
// `npm run dev` ou `npm start` que já esteja rodando na 3000.
function getFreePort() {
  return new Promise((resolvePort, reject) => {
    const probe = createServer();
    probe.unref();
    probe.on("error", reject);
    probe.listen(0, () => {
      const { port } = probe.address();
      probe.close(() => resolvePort(port));
    });
  });
}

async function waitForServer(baseUrl, child) {
  const deadline = Date.now() + SERVER_READY_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`O servidor encerrou antes de ficar pronto (código ${child.exitCode}).`);
    }

    try {
      await fetch(baseUrl);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, SERVER_READY_POLL_INTERVAL_MS));
    }
  }

  throw new Error(`O servidor não respondeu em ${SERVER_READY_TIMEOUT_MS / 1000}s.`);
}

export async function setup(project) {
  const port = await getFreePort();
  const baseUrl = `http://localhost:${port}`;

  // `detached` coloca o servidor em um grupo de processos próprio, para que o
  // teardown consiga encerrar também os processos filhos que o Next criar.
  server = spawn(NEXT_BIN, ["start", "--port", String(port)], {
    detached: true,
    stdio: ["ignore", "ignore", "inherit"],
  });

  try {
    await waitForServer(baseUrl, server);
  } catch (error) {
    await teardown();
    throw error;
  }

  project.provide("baseUrl", baseUrl);
}

export async function teardown() {
  if (!server || server.exitCode !== null) return;

  const exited = new Promise((r) => server.once("exit", r));
  process.kill(-server.pid, "SIGTERM");
  await exited;
}
