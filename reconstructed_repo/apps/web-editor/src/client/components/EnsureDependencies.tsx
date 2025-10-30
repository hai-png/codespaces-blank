/**
 * Copyright (c) 2022—present Michael Dougall. All rights reserved.
 *
 * This repository utilizes multiple licenses across different directories. To
 * see this files license find the nearest LICENSE file up the source tree.
 */
import { LoadingLogo } from "@triplex/lib/loader";
import { type ReactNode, useEffect, useState } from "react";

interface EnsureDependenciesProps {
  children: ReactNode;
}

/**
 * Ensures project dependencies are installed.
 * For web editor, we check if the Triplex client server is accessible.
 */
export function EnsureDependencies({ children }: EnsureDependenciesProps) {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function checkDependencies() {
      try {
        // Check if Triplex servers are running
        const response = await fetch(
          `http://localhost:${window.triplex.env.ports.server}/healthcheck`
        );

        if (response.ok) {
          setIsReady(true);
        } else {
          setError("Triplex servers are not responding");
        }
      } catch (err) {
        setError(
          "Cannot connect to Triplex servers. Make sure they are running."
        );
      }
    }

    checkDependencies();
  }, []);

  if (error) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          padding: "2rem",
          textAlign: "center",
          backgroundColor: "#171717",
          color: "#fff",
        }}
      >
        <h1 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>
          Server Error
        </h1>
        <p>{error}</p>
      </div>
    );
  }

  if (!isReady) {
    return <LoadingLogo position="splash" variant="fill" />;
  }

  return <>{children}</>;
}