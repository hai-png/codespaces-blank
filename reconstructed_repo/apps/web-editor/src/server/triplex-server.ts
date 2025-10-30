/**
 * Copyright (c) 2022—present Michael Dougall. All rights reserved.
 *
 * This repository utilizes multiple licenses across different directories. To
 * see this files license find the nearest LICENSE file up the source tree.
 */
import type {
  ReconciledTriplexConfig,
  TriplexPorts,
} from "@triplex/server";
import type { FGEnvironment } from "@triplex/lib/types";

interface RendererMeta {
  manifest: any;
  path: string;
  root: string;
}

export async function startTriplexServers({
  config,
  ports,
  renderer,
  userId,
  fgEnvironmentOverride,
}: {
  config: ReconciledTriplexConfig;
  ports: TriplexPorts;
  renderer: RendererMeta;
  userId: string;
  fgEnvironmentOverride: FGEnvironment;
}) {
  console.log(`[Triplex] Starting backend server on port ${ports.server}...`);
  console.log(`[Triplex] Starting frontend server on port ${ports.client}...`);
  console.log(`[Triplex] Starting WebSocket server on port ${ports.ws}...`);

  // Import dynamically to avoid module resolution issues
  const { createServer: createBackendServer } = await import("@triplex/server");
  const { createServer: createClientServer } = await import("@triplex/client");

  const backend = await createBackendServer({
    config,
    fgEnvironmentOverride,
    renderer,
    userId,
  });
  const closeBackend = await backend.listen(ports);

  const client = await createClientServer({
    config,
    fgEnvironmentOverride,
    ports,
    renderer,
    userId,
  });
  const closeClient = await client.listen(ports);

  console.log(`[Triplex] All servers started successfully`);

  return {
    close: async () => {
      console.log(`[Triplex] Closing servers...`);
      await closeClient();
      await closeBackend();
      console.log(`[Triplex] Servers closed`);
    },
  };
}
