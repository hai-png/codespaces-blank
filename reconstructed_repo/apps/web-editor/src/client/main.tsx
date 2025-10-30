import { init, setTag } from "@sentry/react";
import { AppRoot } from "@triplex/editor-next/features/app-root";
import { SceneContextProvider } from "@triplex/editor-next/features/app-root/context";
import { AuthenticationProvider } from "@triplex/editor-next/features/authentication/provider";
import { EnsureAuthenticated } from "@triplex/editor-next/features/invariants/ensure-authenticated";
import { EnsureCodeValidity } from "@triplex/editor-next/features/invariants/ensure-code-validity";
import { preloadSubscription } from "@triplex/editor-next/hooks/ws";
import "@triplex/editor-next/styles.css";
import { initFeatureGates } from "@triplex/lib/fg";
import { LoadingLogo } from "@triplex/lib/loader";
import "@triplex/lib/themes/base.css";
import "@triplex/lib/themes/code.css";
import { TelemetryProvider } from "@triplex/ux";
import { Suspense } from "react";
import { createRoot } from "react-dom/client";
import { EnsureDependencies } from "./components/EnsureDependencies.jsx";
import { RootErrorBoundary } from "./components/RootErrorBoundary.jsx";
import "./styles.css";

if (window.triplex.isTelemetryEnabled) {
  init({
    dsn: "https://cae61a2a840cbbe7f17e240c99ad0346@o4507990276177920.ingest.us.sentry.io/4507990321725440",
    enabled: window.triplex.isTelemetryEnabled,
    environment: window.triplex.env.fgEnvironmentOverride,
  });
  setTag("name", "web-editor-client");
}

preloadSubscription("/scene/:path/:exportName/props", window.triplex.initialState);

async function bootstrap() {
  await initFeatureGates({
    environment: window.triplex.env.fgEnvironmentOverride,
    overrides: { ...window.triplex.env.config.experimental },
    userId: window.triplex.userId,
  });

  createRoot(document.getElementById("root")!).render(
    <TelemetryProvider
      engagementDurationStrategy="polling"
      isTelemetryEnabled={window.triplex.isTelemetryEnabled}
      secretKey="xzT0UQNnSMa1Z3KW8k6oWw"
      sessionId={window.triplex.sessionId}
      trackingId="G-EC2Q4TXGD0"
      userId={window.triplex.userId}
      version={window.triplex.version}
    >
      <RootErrorBoundary>
        <Suspense fallback={<LoadingLogo position="splash" variant="fill" />}>
          <AuthenticationProvider>
            <EnsureAuthenticated>
              <SceneContextProvider>
                <EnsureDependencies>
                  <EnsureCodeValidity>
                    <AppRoot />
                  </EnsureCodeValidity>
                </EnsureDependencies>
              </SceneContextProvider>
            </EnsureAuthenticated>
          </AuthenticationProvider>
        </Suspense>
      </RootErrorBoundary>
    </TelemetryProvider>,
  );
}

bootstrap();