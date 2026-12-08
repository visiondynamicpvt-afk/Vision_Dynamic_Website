import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowLeft, ArrowRight, Facebook, Instagram, Linkedin, Mail, Sparkles } from "lucide-react";
import { team } from "@/lib/site-data";
import { SmartImage } from "./SmartImage";

const EASE = [0.22, 1, 0.36, 1] as const;
const CATEGORIES = ["All", ...Array.from(new Set(team.map((member) => member.category)))] as const;

function getCircularOffset(index: number, active: number, total: number): number {
  if (total <= 1) return 0;
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function TeamSection({ standalone = false }: { standalone?: boolean } = {}) {
  const reduced = useReducedMotion();
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isUltraShort, setIsUltraShort] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const filtered = filter === "All" ? team : team.filter((member) => member.category === filter);

  const safeIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;
  const activeMember = filtered[safeIndex] ?? team[0];
  const hasMultiple = filtered.length > 1;
  const scrollEnabled = !isUltraShort && hasMultiple;

  useEffect(() => {
    const mqShort = window.matchMedia("(max-height: 520px)");
    const mqTablet = window.matchMedia("(max-width: 1024px)");
    const mqMobile = window.matchMedia("(max-width: 639px)");
    const update = () => {
      setIsUltraShort(mqShort.matches);
      setIsTablet(mqTablet.matches);
      setIsMobile(mqMobile.matches);
    };
    update();
    mqShort.addEventListener("change", update);
    mqTablet.addEventListener("change", update);
    mqMobile.addEventListener("change", update);
    return () => {
      mqShort.removeEventListener("change", update);
      mqTablet.removeEventListener("change", update);
      mqMobile.removeEventListener("change", update);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.25,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!scrollEnabled || window.innerHeight <= 520) return;
    const next = Math.min(
      filtered.length - 1,
      Math.max(0, Math.round(latest * (filtered.length - 1))),
    );
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  if (!activeMember) return null;

  const activeNum = String(safeIndex + 1).padStart(2, "0");
  const totalNum = String(filtered.length).padStart(2, "0");
  const Heading = standalone ? "h1" : "h2";

  const jumpToMember = (index: number) => {
    if (filtered.length === 0) return;
    const clamped = ((index % filtered.length) + filtered.length) % filtered.length;
    setActiveIndex(clamped);
    if (!scrollEnabled || !runwayRef.current) return;
    const rect = runwayRef.current.getBoundingClientRect();
    const runwayTop = rect.top + window.scrollY;
    const scrollable = Math.max(0, runwayRef.current.offsetHeight - window.innerHeight);
    const ratio = filtered.length > 1 ? clamped / (filtered.length - 1) : 0;
    window.scrollTo({
      top: runwayTop + ratio * scrollable,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const changeFilter = (nextFilter: string) => {
    setFilter(nextFilter);
    setActiveIndex(0);
    if (!isUltraShort && runwayRef.current) {
      const rect = runwayRef.current.getBoundingClientRect();
      if (rect.top < 0) {
        window.scrollTo({
          top: rect.top + window.scrollY,
          behavior: reduced ? "auto" : "smooth",
        });
      }
    }
  };

  const step = (delta: number) => {
    if (!hasMultiple) return;
    jumpToMember(safeIndex + delta);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  };

  const runwayStyle = scrollEnabled
    ? ({ "--team-runway-vh": `${Math.max(210, filtered.length * 54)}vh` } as CSSProperties)
    : undefined;

  return (
    <section
      className="section people-section team-studio-section"
      aria-labelledby="team-showcase-title"
    >
      <div
        ref={runwayRef}
        className={`team-runway${scrollEnabled ? " is-scrollable" : ""}`}
        style={runwayStyle}
      >
        <div className="team-sticky-frame">
          <div className="container">
            <div className="team-studio-head">
              <div>
                <div className="eyebrow">The people behind the possibilities</div>
                <Heading id="team-showcase-title" className="section-title">
                  Different minds.
                  <br />
                  One shared <span className="gradient-text">vision.</span>
                </Heading>
              </div>
              <p className="team-studio-lead">
                Led by <strong>Rajnish Chaudhary</strong> (CEO &amp; Founder) and{" "}
                <strong>Pratik Chaudhary</strong> (Co-Founder &amp; Lead Full Stack Developer), our{" "}
                {team.length} specialists at Vision Dynamic Pvt. Ltd. build and ship every launch.{" "}
                {standalone && (
                  <>
                    Explore our{" "}
                    <Link to="/about" className="underline underline-offset-4">
                      company story
                    </Link>{" "}
                    or{" "}
                    <Link to="/work" className="underline underline-offset-4">
                      selected work
                    </Link>
                    .
                  </>
                )}
              </p>
            </div>

            <div className="team-studio-toolbar">
              <div className="team-filter-bar" role="group" aria-label="Filter team by department">
                {CATEGORIES.map((category) => {
                  const isSelected = filter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isSelected}
                      className={`team-filter-pill${isSelected ? " is-active" : ""}`}
                      onClick={() => changeFilter(category)}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="team-filter-bg"
                          className="team-filter-pill-bg"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        />
                      )}
                      <span className="team-filter-pill-label">{category}</span>
                    </button>
                  );
                })}
              </div>

              <div className="team-studio-nav">
                <div className="team-counter" aria-label={`Member ${activeNum} of ${totalNum}`}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.strong
                      key={`${filter}-${activeNum}`}
                      initial={reduced ? false : { y: 6, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={reduced ? { opacity: 1 } : { y: -6, opacity: 0 }}
                      transition={{ duration: 0.2, ease: EASE }}
                    >
                      {activeNum}
                    </motion.strong>
                  </AnimatePresence>
                  <span>/ {totalNum}</span>
                </div>
                <div className="team-nav-arrows">
                  <button
                    type="button"
                    className="team-arrow-btn"
                    aria-label="Previous team member"
                    disabled={!hasMultiple}
                    onClick={() => step(-1)}
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="team-arrow-btn"
                    aria-label="Next team member"
                    disabled={!hasMultiple}
                    onClick={() => step(1)}
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>

            <div
              className="team-stage-grid"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              aria-label="Interactive team showcase. Use left and right arrow keys to browse members."
            >
              {/* Left: Curved 3D Editorial Portrait Arc */}
              <div
                className="team-arc-stage"
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current === null || !hasMultiple) return;
                  const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                  const delta = endX - touchStartX.current;
                  touchStartX.current = null;
                  if (Math.abs(delta) > 36) {
                    step(delta < 0 ? 1 : -1);
                  }
                }}
              >
                <div className="team-arc-track">
                  {filtered.map((person, index) => {
                    const offset = getCircularOffset(index, safeIndex, filtered.length);
                    const abs = Math.abs(offset);
                    const isVisible = isMobile ? abs <= 1 : abs <= 2;
                    const isActive = offset === 0;
                    const spreadX = isMobile ? 64 : isTablet ? 82 : 102;
                    const spreadY = isMobile ? 12 : 18;
                    const spreadRot = isMobile ? 5.5 : 6.5;

                    return (
                      <motion.button
                        key={person.name}
                        id={standalone ? person.id : undefined}
                        type="button"
                        className={`team-arc-card${isActive ? " is-active" : ""}`}
                        aria-label={`Spotlight ${person.name}, ${person.role}`}
                        aria-pressed={isActive}
                        onClick={() => jumpToMember(index)}
                        initial={false}
                        animate={
                          reduced
                            ? {
                                x: isActive ? 0 : offset * (spreadX - 10),
                                y: abs * 10,
                                scale: isActive ? 1 : abs === 1 ? 0.88 : 0.76,
                                opacity: isVisible ? (isActive ? 1 : abs === 1 ? 0.75 : 0.35) : 0,
                              }
                            : {
                                x: offset * spreadX,
                                y: abs * spreadY,
                                rotate: offset * spreadRot,
                                scale: isActive ? 1 : abs === 1 ? 0.87 : 0.75,
                                opacity: isVisible ? (isActive ? 1 : abs === 1 ? 0.82 : 0.4) : 0,
                              }
                        }
                        {...(!isActive && isVisible && !reduced
                          ? { whileHover: { y: abs * spreadY - 8, opacity: 0.95 } }
                          : {})}
                        transition={{
                          type: "spring",
                          stiffness: 240,
                          damping: 26,
                          mass: 0.85,
                        }}
                        style={{
                          zIndex: 30 - abs * 10,
                          pointerEvents: isVisible ? "auto" : "none",
                        }}
                      >
                        <SmartImage
                          asset={person.asset}
                          initials={person.initials}
                          className="team-arc-photo"
                          width={520}
                          height={680}
                        />
                        <div className="team-arc-scrim" aria-hidden="true" />
                        <div className="team-arc-caption">
                          <span className="team-arc-badge">{person.category}</span>
                          <strong>{person.name}</strong>
                          <span>{person.role}</span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Synchronized Dark Studio Dossier */}
              <div className="team-dossier contrast-section">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.article
                    key={activeMember.name}
                    className="team-dossier-inner"
                    initial={reduced ? false : { y: 14, opacity: 0.2 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduced ? { opacity: 1 } : { y: -12, opacity: 0.2 }}
                    transition={{ duration: 0.28, ease: EASE }}
                  >
                    <div className="team-dossier-top">
                      <span className="team-dossier-kicker">
                        <Sparkles size={13} aria-hidden="true" />
                        {activeMember.category} · {activeNum}
                      </span>
                      <span className="team-dossier-initials" aria-hidden="true">
                        {activeMember.initials}
                      </span>
                    </div>

                    <div className="team-dossier-identity">
                      <h3>{activeMember.name}</h3>
                      <p className="team-dossier-role">
                        {activeMember.role} · {activeMember.company}
                      </p>
                    </div>

                    <blockquote className="team-dossier-quote">“{activeMember.quote}”</blockquote>

                    <div className="team-dossier-skills">
                      <span className="team-dossier-sublabel">Core focus</span>
                      <div className="team-dossier-tags">
                        {activeMember.specialties.map((tag) => (
                          <span key={tag} className="team-dossier-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {(activeMember.email ||
                      activeMember.linkedin ||
                      activeMember.instagram ||
                      activeMember.facebook) && (
                      <div className="team-dossier-links">
                        {activeMember.email && (
                          <a
                            href={`mailto:${activeMember.email}`}
                            className="team-social-pill"
                            aria-label={`Email ${activeMember.name}`}
                          >
                            <Mail size={15} aria-hidden="true" />
                            <span>Email</span>
                          </a>
                        )}
                        {activeMember.linkedin && (
                          <a
                            href={activeMember.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="team-social-pill"
                            aria-label={`${activeMember.name} on LinkedIn`}
                          >
                            <Linkedin size={15} aria-hidden="true" />
                            <span>LinkedIn</span>
                          </a>
                        )}
                        {activeMember.instagram && (
                          <a
                            href={activeMember.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="team-social-icon"
                            aria-label={`${activeMember.name} on Instagram`}
                          >
                            <Instagram size={15} />
                          </a>
                        )}
                        {activeMember.facebook && (
                          <a
                            href={activeMember.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="team-social-icon"
                            aria-label={`${activeMember.name} on Facebook`}
                          >
                            <Facebook size={15} />
                          </a>
                        )}
                      </div>
                    )}
                  </motion.article>
                </AnimatePresence>
              </div>
            </div>

            {/* Scroll progress beam */}
            {hasMultiple && (
              <div className="team-scroll-track" aria-hidden="true">
                {reduced || !scrollEnabled ? (
                  <motion.div
                    className="team-scroll-fill"
                    animate={{
                      scaleX: filtered.length > 1 ? (safeIndex + 1) / filtered.length : 1,
                    }}
                    transition={{ duration: reduced ? 0 : 0.28, ease: EASE }}
                  />
                ) : (
                  <motion.div className="team-scroll-fill" style={{ scaleX: smoothProgress }} />
                )}
              </div>
            )}

            {/* Quick-Jump Avatar Roster */}
            <div className="team-roster-strip" role="group" aria-label="Jump to team member">
              {filtered.map((person, index) => {
                const isSelected = index === safeIndex;
                const firstName = person.name.split(" ")[0];
                return (
                  <button
                    key={person.name}
                    type="button"
                    aria-pressed={isSelected}
                    className={`team-roster-pill${isSelected ? " is-active" : ""}`}
                    onClick={() => jumpToMember(index)}
                  >
                    <SmartImage
                      asset={person.asset}
                      initials={person.initials}
                      className="team-roster-avatar"
                      width={48}
                      height={48}
                    />
                    <span className="team-roster-name">{firstName}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
