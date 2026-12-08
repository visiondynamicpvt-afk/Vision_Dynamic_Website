import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  HeartHandshake,
  PenTool,
  Rocket,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const EASE = [0.22, 1, 0.36, 1] as const;

const processStages = [
  {
    num: "01",
    name: "Discover",
    tagline: "Listen first. Find the right problem.",
    phase: "Phase 01 · Alignment",
    icon: Compass,
    summary:
      "We unpack your business goals, audience, and constraints before writing a single line of code so every decision has a clear purpose.",
    deliverables: [
      "Stakeholder workshop & goal mapping",
      "Technical architecture & scope roadmap",
      "Timeline, milestones & success metrics",
    ],
    outcome: "A clear roadmap with zero guesswork.",
  },
  {
    num: "02",
    name: "Design",
    tagline: "Shape an experience that feels right.",
    phase: "Phase 02 · Visual System",
    icon: PenTool,
    summary:
      "We turn strategy into clean visual systems, interactive prototypes, and responsive layouts that make your brand feel unmistakable.",
    deliverables: [
      "Wireframes & clickable prototypes",
      "Brand UI kit & typography system",
      "Desktop, tablet & mobile states",
    ],
    outcome: "Approved visuals you can click through before build starts.",
  },
  {
    num: "03",
    name: "Develop",
    tagline: "Build with precision and purpose.",
    phase: "Phase 03 · Engineering",
    icon: Code2,
    summary:
      "Our frontend and backend engineers build fast, maintainable software with clean architecture, smooth motion, and real-device QA.",
    deliverables: [
      "Modern React / TypeScript & cloud backend",
      "CMS, API & third-party integrations",
      "Automated testing & speed tuning",
    ],
    outcome: "Production-grade code that is fast, secure, and extensible.",
  },
  {
    num: "04",
    name: "Deploy",
    tagline: "Launch confidently, without surprises.",
    phase: "Phase 04 · Go-Live",
    icon: Rocket,
    summary:
      "We handle staging previews, domain & SSL setup, SEO metadata, analytics, and zero-downtime deployment so launch day feels effortless.",
    deliverables: [
      "Staging review & pre-flight checklist",
      "Edge CDN, SSL & DNS cutover",
      "SEO structured data & analytics",
    ],
    outcome: "A smooth, stress-free launch with live monitoring.",
  },
  {
    num: "05",
    name: "Support",
    tagline: "Stay alongside you as you grow.",
    phase: "Phase 05 · Ongoing Care",
    icon: HeartHandshake,
    summary:
      "Launch is just the beginning. We stay on hand for 24/7 technical support, security updates, performance monitoring, and new features.",
    deliverables: [
      "24/7 technical support & uptime care",
      "Security patches & maintenance",
      "Iterative growth & feature sprints",
    ],
    outcome: "A dependable technical partner for your next chapter.",
  },
] as const;

type ProcessStage = (typeof processStages)[number];

function ProcessStageCard({
  stage,
  index,
  total,
  isActive,
  scrollYProgress,
  reduced,
  cardRef,
}: {
  stage: ProcessStage;
  index: number;
  total: number;
  isActive: boolean;
  scrollYProgress: MotionValue<number>;
  reduced: boolean | null;
  cardRef: (el: HTMLElement | null) => void;
}) {
  const Icon = stage.icon;
  const start = index / total;
  const end = Math.min(1, (index + 1.1) / total);
  const targetScale = 1 - Math.min(0.05, (total - 1 - index) * 0.01);
  const scale = useTransform(scrollYProgress, [start, end], [1, reduced ? 1 : targetScale]);

  return (
    <motion.article
      ref={cardRef}
      className={`pj-card${isActive ? " is-active" : ""}`}
      style={
        {
          "--pj-index": index,
          scale: reduced ? 1 : scale,
        } as MotionStyle
      }
    >
      <div className="pj-card-top">
        <div className="pj-card-kicker">
          <span className="pj-card-icon" aria-hidden="true">
            <Icon size={18} strokeWidth={1.9} />
          </span>
          <span className="pj-card-num">{stage.num}</span>
          <span className="pj-card-phase">{stage.phase}</span>
        </div>
        <span className="pj-card-ghost" aria-hidden="true">
          {stage.num}
        </span>
      </div>

      <h3 className="pj-card-title">
        {stage.name} <span>— {stage.tagline}</span>
      </h3>
      <p className="pj-card-summary">{stage.summary}</p>

      <ul className="pj-card-list">
        {stage.deliverables.map((item) => (
          <li key={item}>
            <CheckCircle2 size={15} aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="pj-card-outcome">
        <span>Outcome</span>
        <strong>{stage.outcome}</strong>
      </div>
    </motion.article>
  );
}

export function ProcessSection() {
  const reduced = useReducedMotion();
  const stackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start 140px", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.25,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(
      processStages.length - 1,
      Math.max(0, Math.round(latest * (processStages.length - 1))),
    );
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const jumpToStage = (index: number) => {
    const clamped = Math.max(0, Math.min(processStages.length - 1, index));
    setActiveIndex(clamped);
    const target = cardRefs.current[clamped];
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
    }
  };

  const activeNum = `0${activeIndex + 1}`;
  const totalNum = `0${processStages.length}`;

  return (
    <section
      className="section process engineering-process pj-section contrast-section"
      aria-labelledby="process-journey-title"
    >
      <div className="container pj-layout">
        {/* Left Sticky Rail */}
        <div className="pj-rail">
          <div className="eyebrow">From possibility to launch</div>
          <h2 id="process-journey-title" className="section-title">
            Good work starts
            <br />
            with a clear <span className="gradient-text">process.</span>
          </h2>
          <p className="pj-rail-copy">
            One connected team. Five considered stages. From understanding the challenge to
            supporting what comes next.
          </p>

          <div className="pj-rail-counter" aria-label={`Stage ${activeNum} of ${totalNum}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.strong
                key={activeNum}
                initial={reduced ? false : { y: 6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={reduced ? { opacity: 1 } : { y: -6, opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
              >
                {activeNum}
              </motion.strong>
            </AnimatePresence>
            <span>/ {totalNum}</span>
            <span className="pj-rail-active-name">· {processStages[activeIndex]?.name}</span>
          </div>

          <div className="pj-steps-nav" role="group" aria-label="Jump to process stage">
            <div className="pj-steps-track" aria-hidden="true">
              {reduced ? (
                <motion.div
                  className="pj-steps-fill"
                  animate={{ scaleY: (activeIndex + 1) / processStages.length }}
                  transition={{ duration: 0 }}
                />
              ) : (
                <motion.div className="pj-steps-fill" style={{ scaleY: smoothProgress }} />
              )}
            </div>

            {processStages.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx < activeIndex;
              return (
                <button
                  key={stage.num}
                  type="button"
                  aria-pressed={isActive}
                  className={`pj-step-btn${isActive ? " is-active" : ""}${isPassed ? " is-passed" : ""}`}
                  onClick={() => jumpToStage(idx)}
                >
                  <span className="pj-step-num">{stage.num}</span>
                  <span className="pj-step-name">{stage.name}</span>
                </button>
              );
            })}
          </div>

          <div className="pj-rail-cta">
            <Button variant="brand" asChild>
              <Link to="/contact">
                Start at Stage 01
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>

        {/* Right Scrollable Stage Stack */}
        <div className="pj-stack" ref={stackRef}>
          {processStages.map((stage, index) => (
            <ProcessStageCard
              key={stage.num}
              stage={stage}
              index={index}
              total={processStages.length}
              isActive={index === activeIndex}
              scrollYProgress={scrollYProgress}
              reduced={reduced}
              cardRef={(el) => {
                cardRefs.current[index] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
