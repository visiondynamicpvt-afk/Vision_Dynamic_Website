import { useEffect, useRef, useState, type CSSProperties } from "react";
import { choreograph, DEFAULT_PRELOADER_DURATION, validateLogoLayers } from "@/lib/brand-animation";

export type BrandPreloaderProps = {
  src?: string;
  duration?: number;
  hold?: number;
  exit?: number;
  onComplete?: () => void;
};

type Phase = "active" | "leaving" | "done";

const FETCH_TIMEOUT_MS = 2500;
const FAILSAFE_BUFFER_MS = 3000;
const DEFAULT_SRC = "/assets/brand-logo-preloader.svg";

export function BrandPreloader({
  src = DEFAULT_SRC,
  duration = DEFAULT_PRELOADER_DURATION,
  hold = 250,
  exit = 400,
  onComplete,
}: BrandPreloaderProps) {
  const [phase, setPhase] = useState<Phase>("active");
  const stageRef = useRef<HTMLDivElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const html = document.documentElement;
    let cancelled = false;
    let leaveTimer: ReturnType<typeof setTimeout> | undefined;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;
    const controller = new AbortController();

    const notifyLeaving = () => {
      if (typeof window !== "undefined") {
        (window as Window & { __bpLeaving?: boolean }).__bpLeaving = true;
        window.dispatchEvent(new CustomEvent("brand-preloader:leaving"));
      }
    };

    const finishImmediately = (warning?: string) => {
      if (cancelled) return;
      if (warning) console.warn(`[BrandPreloader] ${warning}`);
      html.classList.remove("brand-preloading");
      notifyLeaving();
      setPhase("done");
      onCompleteRef.current?.();
    };

    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      finishImmediately();
      return () => {
        cancelled = true;
        html.classList.remove("brand-preloading");
      };
    }

    html.classList.add("brand-preloading");

    const timeoutTimer: ReturnType<typeof setTimeout> = setTimeout(() => {
      controller.abort();
      finishImmediately(`Timed out fetching logo SVG after ${FETCH_TIMEOUT_MS}ms (${src}).`);
    }, FETCH_TIMEOUT_MS);

    (async () => {
      try {
        const response = await fetch(src, { signal: controller.signal });
        if (timeoutTimer !== undefined) clearTimeout(timeoutTimer);
        if (cancelled) return;

        if (!response.ok) {
          finishImmediately(
            `Failed to fetch logo SVG (${response.status} ${response.statusText}).`,
          );
          return;
        }

        const svgText = await response.text();
        if (cancelled) return;

        const parser = new DOMParser();
        const doc = parser.parseFromString(svgText, "image/svg+xml");
        const parsedSvg = doc.querySelector("svg");

        if (!parsedSvg || doc.querySelector("parsererror")) {
          finishImmediately(`Invalid SVG markup returned from ${src}.`);
          return;
        }

        const svg = document.importNode(parsedSvg, true) as SVGSVGElement;
        svg.removeAttribute("width");
        svg.removeAttribute("height");

        const validation = validateLogoLayers(svg);
        if (!validation.valid) {
          finishImmediately(
            `Logo SVG is missing required layer IDs: ${validation.missing.join(", ")}.`,
          );
          return;
        }

        const stage = stageRef.current;
        if (!stage || cancelled) return;

        stage.replaceChildren(svg);
        svg.classList.add("bp-armed");
        choreograph(svg, duration);

        leaveTimer = setTimeout(() => {
          if (cancelled) return;
          html.classList.remove("brand-preloading");
          notifyLeaving();
          setPhase("leaving");

          doneTimer = setTimeout(() => {
            if (cancelled) return;
            setPhase("done");
            onCompleteRef.current?.();
          }, exit);
        }, duration + hold);
      } catch (error) {
        if (timeoutTimer !== undefined) clearTimeout(timeoutTimer);
        if (cancelled) return;
        const message = error instanceof Error ? error.message : String(error);
        finishImmediately(`Error loading logo SVG (${src}): ${message}`);
      }
    })();

    return () => {
      cancelled = true;
      controller.abort();
      if (timeoutTimer !== undefined) clearTimeout(timeoutTimer);
      if (leaveTimer !== undefined) clearTimeout(leaveTimer);
      if (doneTimer !== undefined) clearTimeout(doneTimer);
      html.classList.remove("brand-preloading");
    };
  }, [src, duration, hold, exit]);

  if (phase === "done") return null;

  const overlayStyle = {
    "--bp-exit": `${exit}ms`,
    "--bp-failsafe-delay": `${duration + hold + FAILSAFE_BUFFER_MS}ms`,
  } as CSSProperties;

  return (
    <div
      className={`brand-preloader${phase === "leaving" ? " is-leaving" : ""}`}
      style={overlayStyle}
      role="status"
      aria-live="polite"
      aria-label="Vision Dynamic is loading"
      data-phase={phase}
    >
      <div ref={stageRef} className="brand-preloader-stage" />
    </div>
  );
}
