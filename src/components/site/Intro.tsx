import { useCallback, useEffect, useRef, useState } from "react";
import { assets, introVideo } from "@/lib/assets";
import { SmartImage } from "./SmartImage";
let introFilmPlayed = false;

export function Intro({ afterBrandPreloader = false }: { afterBrandPreloader?: boolean } = {}) {
  const [stage, setStage] = useState<"splash" | "handoff" | "film" | "closing" | "done">(() =>
    afterBrandPreloader ? (introFilmPlayed ? "done" : "film") : "splash",
  );
  const [logoLoaded, setLogoLoaded] = useState(false);
  const logoReadyAt = useRef<number | null>(null);
  const requestFilm = useRef<() => void>(() => {});
  const video = useRef<HTMLVideoElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const started = useRef(false);
  const closing = useRef(false);
  const reveal = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    if (afterBrandPreloader) {
      introFilmPlayed = true;
    }
    setStage("closing");
    document.body.classList.remove("locked");
    timers.current.push(
      setTimeout(() => {
        document.body.classList.add("revealed");
        video.current?.pause();
        setStage("done");
      }, 1700),
    );
  }, [afterBrandPreloader]);
  useEffect(() => {
    if (afterBrandPreloader && introFilmPlayed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage("done");
      return;
    }
    const activeTimers = timers.current;
    document.body.classList.add("locked");
    const film = video.current;
    const init = performance.now();
    let preloaderReady =
      !afterBrandPreloader || Boolean((window as Window & { __bpLeaving?: boolean }).__bpLeaving);
    const play = () => {
      if (started.current || closing.current) return;
      if (afterBrandPreloader && !preloaderReady) return;
      if (!afterBrandPreloader && logoReadyAt.current === null && performance.now() - init < 5000)
        return;
      started.current = true;
      const delay = afterBrandPreloader
        ? 0
        : Math.max(0, 4200 - (performance.now() - (logoReadyAt.current ?? init)));
      activeTimers.push(
        setTimeout(() => {
          if (film) {
            film.muted = true;
            film.defaultMuted = true;
            film.playbackRate = 2;
            if (film.currentTime > 0.05) film.currentTime = 0;
            film.play().catch(reveal);
            activeTimers.push(
              setTimeout(() => {
                if (film.readyState < 2) reveal();
              }, 2600),
            );
          }
        }, delay),
      );
    };
    const onPreloaderLeaving = () => {
      preloaderReady = true;
      play();
    };
    requestFilm.current = () => {
      if (film && film.readyState >= 2) play();
    };
    const playing = () => {
      if (!film || !started.current) return;
      if (!afterBrandPreloader) {
        setStage("handoff");
        activeTimers.push(setTimeout(() => setStage("film"), 650));
      }
      film.playbackRate = 2;
      if (Number.isFinite(film.duration))
        activeTimers.push(
          setTimeout(reveal, Math.max(300, ((film.duration - film.currentTime - 0.45) / 2) * 1000)),
        );
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") reveal();
    };
    const syncRate = () => {
      if (film) film.playbackRate = 2;
    };
    film?.addEventListener("loadeddata", play);
    film?.addEventListener("canplay", play);
    film?.addEventListener("playing", playing);
    film?.addEventListener("play", syncRate);
    film?.addEventListener("ended", reveal);
    film?.addEventListener("error", play);
    document.addEventListener("keydown", key);
    if (afterBrandPreloader) {
      window.addEventListener("brand-preloader:leaving", onPreloaderLeaving);
      if (preloaderReady) play();
      activeTimers.push(setTimeout(onPreloaderLeaving, 5000));
    }
    activeTimers.push(setTimeout(play, 5000), setTimeout(reveal, 14000));
    if (film && film.readyState >= 2) play();
    return () => {
      requestFilm.current = () => {};
      activeTimers.forEach(clearTimeout);
      document.body.classList.remove("locked");
      document.removeEventListener("keydown", key);
      if (afterBrandPreloader) {
        window.removeEventListener("brand-preloader:leaving", onPreloaderLeaving);
      }
      film?.removeEventListener("loadeddata", play);
      film?.removeEventListener("canplay", play);
      film?.removeEventListener("playing", playing);
      film?.removeEventListener("play", syncRate);
      film?.removeEventListener("ended", reveal);
      film?.removeEventListener("error", play);
    };
  }, [reveal, afterBrandPreloader]);
  if (stage === "done") return null;
  return (
    <>
      <div className={`intro ${stage === "closing" ? "closing" : ""}`}>
        <video
          ref={video}
          src={introVideo}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
        />
        <div className="intro-veil" />
        {afterBrandPreloader && stage !== "closing" && (
          <button type="button" className="intro-skip" onClick={reveal}>
            Skip intro
          </button>
        )}
      </div>
      {(stage === "splash" || stage === "handoff") && (
        <div
          className={`splash ${logoLoaded ? "splash-ready" : ""} ${stage === "handoff" ? "splash-handoff" : ""}`}
        >
          <div className="splash-identity" role="status" aria-label="Vision Dynamic is loading">
            <div
              className="splash-mark"
              onLoadCapture={() => {
                if (logoReadyAt.current !== null) return;
                logoReadyAt.current = performance.now();
                setLogoLoaded(true);
                requestFilm.current();
              }}
            >
              <SmartImage
                asset={assets.logo}
                className="brand-logo"
                width={1024}
                height={1024}
                eager
              />
              <span className="splash-shine" aria-hidden="true">
                <SmartImage
                  asset={assets.logo}
                  className="brand-logo"
                  width={1024}
                  height={1024}
                  eager
                />
              </span>
            </div>
            <h2>VISION DYNAMIC</h2>
            <p>Digital & Software Studio · Kathmandu</p>
            <div className="splash-track" aria-hidden="true">
              <div className="splash-fill" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
