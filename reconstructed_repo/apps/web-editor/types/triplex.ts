// in apps/web-editor/src/types/triplex.ts
import { type FGEnvironment } from "@triplex/lib/types";
import {
  type ReconciledTriplexConfig,
  type TriplexPorts,
} from "@triplex/server";

export interface TriplexObject {
  env: {
    config: ReconciledTriplexConfig;
    externalIP: string;
    fgEnvironmentOverride: FGEnvironment;
    ports: TriplexPorts;
  };
  initialState: {
    exportName: string;
    path: string;
  };
  isTelemetryEnabled: boolean;
  sessionId: string;
  userId: string;
  version: string;
}

declare global {
  interface Window {
    triplex: TriplexObject;
  }
}
