import { lazy, Suspense } from "react";
import { ClientOnly } from "@tanstack/react-router";
const Scene = lazy(() => import("./Scene"));
export function SceneView({ globe = false }: { globe?: boolean }) {
  return (
    <ClientOnly
      fallback={
        <div className="scene-fallback">
          <div className="static-lens" />
        </div>
      }
    >
      <Suspense
        fallback={
          <div className="scene-fallback">
            <div className="static-lens" />
          </div>
        }
      >
        <Scene globe={globe} />
      </Suspense>
    </ClientOnly>
  );
}
