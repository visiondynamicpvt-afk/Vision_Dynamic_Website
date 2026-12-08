import { useEffect, useRef, useState } from "react";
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
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/site-data";
import { SmartImage } from "./SmartImage";

type ServiceItem = (typeof services)[number];

function ServiceDeckCard({
  service,
  index,
  total,
  isActive,
  scrollYProgress,
  reduced,
  cardRef,
}: {
  service: ServiceItem;
  index: number;
  total: number;
  isActive: boolean;
  scrollYProgress: MotionValue<number>;
  reduced: boolean | null;
  cardRef: (el: HTMLElement | null) => void;
}) {
  const Icon = service.icon;
  const num = `0${index + 1}`;
  const start = index / total;
  const end = Math.min(1, (index + 1.15) / total);
  const targetScale = 1 - Math.min(0.06, (total - 1 - index) * 0.0085);
  const scale = useTransform(scrollYProgress, [start, end], [1, reduced ? 1 : targetScale]);
  const isDarkCard = index % 2 === 1;

  return (
    <motion.article
      ref={cardRef}
      id={`service-${index + 1}`}
      data-service-index={index}
      className={`deck-card${isDarkCard ? " is-dark" : ""}${isActive ? " is-active" : ""}`}
      style={
        {
          "--stack-index": index,
          scale: reduced ? 1 : scale,
        } as MotionStyle
      }
    >
      <div className="deck-card-bar">
        <div className="deck-card-meta">
          <span className="deck-card-num">{num}</span>
          <span className="deck-card-divider" aria-hidden="true" />
          <span className="deck-card-kicker">{service.name}</span>
        </div>
        <span className="deck-card-icon" aria-hidden="true">
          <Icon size={19} strokeWidth={1.85} />
        </span>
      </div>

      <div className={`deck-card-body${service.preview ? " has-media" : ""}`}>
        <span className="deck-card-ghost" aria-hidden="true">
          {num}
        </span>
        <div className="deck-card-copy">
          <h3 className="deck-card-title">{service.name}</h3>
          <p className="deck-card-description">{service.description}</p>
          <div className="deck-card-deliverables">
            <span className="deck-card-sublabel">Focus areas</span>
            <ul>
              {service.deliverables.map((item) => (
                <li key={item}>
                  <span className="deck-dot" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {service.preview && (
          <div className="deck-card-media">
            <SmartImage
              asset={service.preview}
              className="deck-media-img"
              width={720}
              height={440}
            />
            {service.previewCaption && (
              <span className="deck-media-caption">{service.previewCaption}</span>
            )}
          </div>
        )}
      </div>

      <div className="deck-card-footer">
        <Link to="/contact" className="deck-primary-link">
          Discuss {service.name}
          <ArrowRight size={15} />
        </Link>
        {service.caseStudyTo && (
          <Link to={service.caseStudyTo} className="deck-secondary-link">
            Read case study
            <ArrowUpRight size={15} />
          </Link>
        )}
      </div>
    </motion.article>
  );
}

export function ServicesSection({ standalone = false }: { standalone?: boolean } = {}) {
  const reduced = useReducedMotion();
  const deckRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCompact, setIsCompact] = useState(false);
  const Heading = standalone ? "h1" : "h2";

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 959px)");
    const update = () => {
      setIsCompact(mq.matches);
      if (mq.matches && deckRef.current && deckRef.current.scrollLeft < 24) {
        setActiveIndex(0);
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ["start 120px", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.25,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(
      services.length - 1,
      Math.max(0, Math.round(latest * (services.length - 1))),
    );
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const scrollToService = (index: number) => {
    const clamped = Math.max(0, Math.min(services.length - 1, index));
    setActiveIndex(clamped);
    const deckEl = deckRef.current;
    if (!deckEl) return;
    const behavior: ScrollBehavior = reduced ? "auto" : "smooth";
    const offsetTop = isCompact ? 84 : 120;
    const rect = deckEl.getBoundingClientRect();
    const deckTop = rect.top + window.scrollY;
    const scrollable = Math.max(0, deckEl.offsetHeight - window.innerHeight + offsetTop);
    const ratio = services.length > 1 ? clamped / (services.length - 1) : 0;
    window.scrollTo({ top: deckTop - offsetTop + ratio * scrollable, behavior });
  };

  const activeService = services[activeIndex] ?? services[0];
  if (!activeService) return null;
  const activeNum = `0${activeIndex + 1}`;

  return (
    <section className="section capabilities-section" aria-label="Vision Dynamic services">
      <div className="container capabilities-deck-layout">
        <div className="capabilities-rail">
          <div className="eyebrow">What we do</div>
          <Heading className="section-title">
            Your ambition.
            <br />
            Our <span className="gradient-text">expertise.</span>
          </Heading>
          <p className="capabilities-rail-copy">
            From your first idea to your next big leap. Everything you need to build, launch, and
            grow in a digital world.
          </p>

          <div className="capabilities-progress-box">
            <div className="capabilities-progress-head">
              <div className="capabilities-counter">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.strong
                    key={activeNum}
                    initial={reduced ? false : { y: 8, opacity: 0.25 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduced ? { opacity: 1 } : { y: -8, opacity: 0.25 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {activeNum}
                  </motion.strong>
                </AnimatePresence>
                <span> / 0{services.length}</span>
              </div>
              <span className="capabilities-active-label">{activeService.name}</span>
            </div>
            <div className="capabilities-progress-track" aria-hidden="true">
              {reduced ? (
                <motion.div
                  className="capabilities-progress-fill"
                  animate={{ scaleX: (activeIndex + 1) / services.length }}
                  transition={{ duration: 0 }}
                />
              ) : (
                <motion.div
                  className="capabilities-progress-fill"
                  style={{ scaleX: smoothProgress }}
                />
              )}
            </div>
          </div>

          <div className="capabilities-chapters" role="group" aria-label="Jump to a service">
            {services.map((s, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={s.name}
                  type="button"
                  aria-pressed={isActive}
                  className={`capability-chapter${isActive ? " is-active" : ""}`}
                  onClick={() => scrollToService(index)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-service-chapter"
                      className="capability-chapter-bg"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="capability-chapter-num">0{index + 1}</span>
                  <span className="capability-chapter-name">{s.name}</span>
                </button>
              );
            })}
          </div>

          <div className="capabilities-rail-actions">
            <Button variant="brand" asChild>
              <Link to="/contact">
                Start a Project
                <ArrowRight />
              </Link>
            </Button>
            <div className="capabilities-mobile-controls">
              <button
                type="button"
                className="deck-nav-btn"
                aria-label="Previous service"
                disabled={activeIndex === 0}
                onClick={() => scrollToService(activeIndex - 1)}
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                className="deck-nav-btn"
                aria-label="Next service"
                disabled={activeIndex === services.length - 1}
                onClick={() => scrollToService(activeIndex + 1)}
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="capabilities-stack" ref={deckRef}>
          {services.map((service, index) => (
            <ServiceDeckCard
              key={service.name}
              service={service}
              index={index}
              total={services.length}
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
