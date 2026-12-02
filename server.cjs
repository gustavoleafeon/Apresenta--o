const path = require("node:path");
const express = require("express");
const dotenv = require("dotenv");
const esbuild = require("esbuild");

dotenv.config();

const app = express();
const publicDirectory = path.join(__dirname, "public");
const port = Number(process.env.PORT ?? 3000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("A variável PORT precisa ser uma porta válida.");
}

async function startServer() {
  await esbuild.build({
    entryPoints: [path.join(__dirname, "src/main.ts")],
    bundle: true,
    format: "iife",
    platform: "browser",
    outfile: path.join(publicDirectory, "app.js"),
  });

  app.use(express.static(publicDirectory));

  const server = app.listen(port, "127.0.0.1", () => {
    console.log(`Servidor disponível em http://localhost:${port}`);
  });

  server.on("error", (error) => {
    console.error("Não foi possível iniciar o servidor:", error);
    process.exitCode = 1;
  });
}

startServer().catch((error) => {
  console.error("Falha ao compilar ou iniciar o servidor:", error);
  process.exitCode = 1;
});
