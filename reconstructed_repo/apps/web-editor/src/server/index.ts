/**
 * Copyright (c) 2022—present Michael Dougall. All rights reserved.
 *
 * This repository utilizes multiple licenses across different directories. To
 * see this files license find the nearest LICENSE file up the source tree.
 */
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer as createViteServer } from "vite";
import express from "express";
import getPort from "get-port";
import { startTriplexServers } from "./triplex-server.js";
import type { TriplexObject } from "../../types/triplex.js";

// Get current directory in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Create require for ESM compatibility
const require = createRequire(import.meta.url);

async function bootstrap() {
  // Dynamic imports to avoid module resolution issues
  const { getConfig, resolveProjectCwd, getRendererMeta } = await import("@triplex/server");

  const projectPath = process.env.PROJECT_PATH || process.cwd();
  const triplexProjectCwd = resolveProjectCwd(projectPath);
  
  if (!triplexProjectCwd) {
    console.error(`Error: Could not find a valid Triplex project at or above "${projectPath}".`);
    console.error(`Please ensure the directory contains a triplex.config.js file or Triplex configuration in package.json`);
    process.exit(1);
  }
  
  console.log(`[Server] Found Triplex project at: ${triplexProjectCwd}`);

  const config = getConfig(triplexProjectCwd);
  
  const ports = {
    main: parseInt(process.env.PORT || "3000"),
    server: await getPort({ port: 3151 }),
    client: await getPort({ port: 3050 }),
    ws: await getPort({ port: 3251 }),
  };

  console.log(`[Server] Allocated ports:`, ports);

  const renderer = await getRendererMeta({
    cwd: config.cwd,
    filepath: config.renderer,
    getTriplexClientPkgPath: () => require.resolve("@triplex/client"),
  });
  
  console.log(`[Server] Starting Triplex servers...`);
  
  const { close: closeTriplexServers } = await startTriplexServers({
    config,
    ports,
    renderer,
    userId: "web-editor-user",
    fgEnvironmentOverride: (process.env.FG_ENVIRONMENT_OVERRIDE as any) || "local",
  });
  
  const app = express();
  
  // Resolve paths relative to this file
  const webEditorRoot = resolve(__dirname, "../..");
  const viteConfigPath = join(webEditorRoot, "vite.config.ts");
  const htmlPath = join(webEditorRoot, "src/client/index.html");
  
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "custom",
    configFile: viteConfigPath,
  });
  
  // Use Vite's middleware first
  app.use(vite.middlewares);

  // Only handle HTML requests, not assets
  app.use(async (req, res, next) => {
    // Skip if it's an asset request (has file extension other than .html)
    const url = req.originalUrl.split('?')[0];
    if (url.match(/\.(js|css|png|jpg|jpeg|gif|svg|woff|woff2|ttf|eot|ico|json)$/)) {
      return next();
    }

    try {
      let template = await readFile(htmlPath, "utf-8");
      template = await vite.transformIndexHtml(req.originalUrl, template);

      const triplexObject: TriplexObject = {
        env: {
          config,
          externalIP: "127.0.0.1",
          fgEnvironmentOverride: (process.env.FG_ENVIRONMENT_OVERRIDE as any) || "local",
          ports: { client: ports.client, server: ports.server, ws: ports.ws },
        },
        initialState: {
          exportName: (req.query.exportName as string) || "Scene",
          path: (req.query.path as string) || "src/scene.tsx",
        },
        isTelemetryEnabled: process.env.TELEMETRY_ENABLED !== 'false',
        sessionId: "session-" + Date.now(),
        userId: "web-editor-user",
        version: "1.0.0-web",
      };

      const html = template.replace(
        "<body>",
        `<body><script>window.triplex = ${JSON.stringify(triplexObject)};</script>`
      );

      res.status(200).set({ "Content-Type": "text/html" }).end(html);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      console.error("Error serving HTML:", e);
      next(e);
    }
  });

  const server = app.listen(ports.main, () => {
    console.log(`\n✨ Triplex Web Editor is running!\n`);
    console.log(`   Main app:    http://localhost:${ports.main}`);
    console.log(`   Backend API: http://localhost:${ports.server}`);
    console.log(`   Frontend:    http://localhost:${ports.client}`);
    console.log(`   WebSocket:   ws://localhost:${ports.ws}\n`);
  });

  const gracefulShutdown = async () => {
    console.log("\n[Server] Shutting down gracefully...");
    await closeTriplexServers();
    server.close(() => {
      vite.close();
      console.log("[Server] Shutdown complete");
      process.exit(0);
    });
  };

  process.on("SIGTERM", gracefulShutdown);
  process.on("SIGINT", gracefulShutdown);
}

bootstrap().catch((err) => {
  console.error("❌ Failed to bootstrap Triplex Web Editor:", err);
  process.exit(1);
});
