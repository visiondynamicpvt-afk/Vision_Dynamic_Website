import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services, team } from "@/lib/site-data";
export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
function MetricIcon({ kind }: { kind: "founded" | "specialists" | "support" | "location" }) {
  switch (kind) {
    case "founded":
      return (
        <svg className="metric-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect
            x="7"
            y="10"
            width="28"
            height="25"
            rx="4"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <path
            d="M7 18h28M15 6v6M27 6v6"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle
            cx="33"
            cy="33"
            r="8.5"
            fill="var(--secondary)"
            stroke="var(--primary)"
            strokeWidth="2.1"
          />
          <path
            d="M33 28.5v4.8l3.2 1.8"
            stroke="var(--primary)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "specialists":
      return (
        <svg className="metric-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="11.5" r="4" stroke="var(--primary)" strokeWidth="2.1" />
          <path
            d="M18.5 21.5c1.3-1.8 3.2-2.8 5.5-2.8s4.2 1 5.5 2.8"
            stroke="var(--primary)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="13" cy="21" r="3.4" stroke="currentColor" strokeWidth="2.1" />
          <circle cx="35" cy="21" r="3.4" stroke="currentColor" strokeWidth="2.1" />
          <circle cx="24" cy="25" r="3.8" stroke="currentColor" strokeWidth="2.1" />
          <path
            d="M7.5 34.5c.7-3.4 2.8-5.5 5.8-5.5 1.7 0 3.1.6 4.2 1.7M40.5 34.5c-.7-3.4-2.8-5.5-5.8-5.5-1.7 0-3.1.6-4.2 1.7M16.5 39c1-4.2 3.8-6.8 7.5-6.8s6.5 2.6 7.5 6.8"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "support":
      return (
        <svg className="metric-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M24 6.5 27.6 8.6l4.1-.4 2.3 3.4 3.9 1.4.6 4.1 2.9 2.9-.9 4 .9 4-2.9 2.9-.6 4.1-3.9 1.4-2.3 3.4-4.1-.4L24 41.5l-3.6-2.1-4.1.4-2.3-3.4-3.9-1.4-.6-4.1-2.9-2.9.9-4-.9-4 2.9-2.9.6-4.1 3.9-1.4 2.3-3.4 4.1.4L24 6.5Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="24" r="11.5" stroke="var(--primary)" strokeWidth="1.9" />
          <text
            x="24"
            y="27"
            textAnchor="middle"
            fill="var(--highlight)"
            fontSize="9.2"
            fontWeight="800"
            fontFamily="var(--font-display)"
          >
            24/7
          </text>
        </svg>
      );
    case "location":
      return (
        <svg className="metric-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M36.5 25a14.5 14.5 0 1 1-13-14.4"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M8 25h28.5M10.5 18.5h15.5M10.5 31.5h23M22 10.6c-4 4-6.2 9-6.2 14.4s2.2 10.4 6.2 14.4c3.6-3.5 5.8-7.9 6.2-12.7"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M34 25.5s7-5.8 7-11.2a7 7 0 1 0-14 0c0 5.4 7 11.2 7 11.2Z"
            fill="var(--secondary)"
            stroke="var(--primary)"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="34" cy="14.3" r="2.3" stroke="var(--primary)" strokeWidth="2" />
        </svg>
      );
  }
}
export function TechMarquee() {
  const serviceNames = services.map((service) => service.name).join(", ");
  return (
    <section className="tech-strip" aria-label="Our services">
      <div className="container">
        <div className="tech-label">
          Our Services · <span>End-to-end digital solutions.</span>
        </div>
      </div>
      <div className="tech-marquee-viewport" aria-label={serviceNames}>
        <div className="tech-marquee-track">
          {[0, 1, 2, 3].map((copy) => (
            <div className="tech-marquee-group" key={copy} aria-hidden={copy !== 0}>
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <span className="tech-pill" key={`${copy}-${service.name}`}>
                    <Icon aria-hidden="true" />
                    <span>{service.name}</span>
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export { ServicesSection } from "./ServicesDeck";
export { WorkSection } from "./WorkShowcase";
export { WhySection } from "./StudioStory";
export { ProcessSection } from "./ProcessJourney";
export { TeamSection } from "./TeamShowcase";
export function ProjectCTA() {
  return (
    <section className="section project-cta contrast-section">
      <div className="container text-center">
        <div className="eyebrow justify-center">Your next chapter</div>
        <h2 className="section-title">
          Let’s build something <span className="gradient-text">meaningful.</span>
        </h2>
        <p className="mt-5 mb-7">Your ideas deserve a partner who sees the possibilities.</p>
        <Button variant="brand" size="lg" asChild>
          <Link to="/contact">
            Start a Project
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const voices = [
    {
      quote:
        "Vision Dynamic transformed our online presence into a fast, modern hospitality platform that guests actually enjoy browsing and booking through.",
      author: "Management Team",
      company: "Hotel Grill Durbar",
      tag: "Hospitality · Web & Backend",
    },
    {
      quote:
        "They communicate clearly at every milestone, sweat the frontend details, and stay responsive long after launch day.",
      author: "Studio Delivery Standard",
      company: "Direct Founder-Led Engineering",
      tag: "Kathmandu · Global Clients",
    },
    {
      quote:
        "Having design, engineering, and 24/7 support under one roof meant zero handoff gaps from initial concept to live deployment.",
      author: "Partner Experience",
      company: "Full-Lifecycle Digital Builds",
      tag: "Design · Build · Support",
    },
  ];

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>(".voice-card");
    const stride = firstCard ? firstCard.offsetWidth + 14 : el.clientWidth * 0.84;
    if (stride <= 0) return;
    const next = Math.min(voices.length - 1, Math.max(0, Math.round(el.scrollLeft / stride)));
    setActiveIndex((prev) => (prev === next ? prev : next));
  };

  const jumpToVoice = (index: number) => {
    const clamped = Math.max(0, Math.min(voices.length - 1, index));
    setActiveIndex(clamped);
    const el = trackRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>(".voice-card");
    const target = cards[clamped];
    if (target) {
      el.scrollTo({
        left: target.offsetLeft - el.offsetLeft,
        behavior: reduced ? "auto" : "smooth",
      });
    }
  };

  return (
    <section className="section voices-section" aria-labelledby="voices-title">
      <div className="container">
        <div className="voices-head">
          <div>
            <div className="eyebrow">Client perspective</div>
            <h2 id="voices-title" className="section-title">
              Built on trust,
              <br />
              measured in <span className="gradient-text">delivery.</span>
            </h2>
          </div>
          <p className="voices-lead">
            Clear communication, thoughtful design, and dependable engineering from kickoff to
            ongoing support.
          </p>
        </div>
        <div ref={trackRef} className="voices-grid" onScroll={handleScroll}>
          {voices.map((item, idx) => (
            <motion.article
              key={item.company}
              className={`voice-card${idx === activeIndex ? " is-active" : ""}`}
              initial={reduced ? false : { opacity: 0.25, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: reduced ? 0 : idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="voice-card-top">
                <span className="voice-tag">{item.tag}</span>
                <span className="voice-num" aria-hidden="true">
                  0{idx + 1}
                </span>
              </div>
              <blockquote>“{item.quote}”</blockquote>
              <div className="voice-author">
                <strong>{item.author}</strong>
                <span>{item.company}</span>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="voices-mobile-nav" aria-label="Browse client perspectives">
          <div className="voices-dots" role="tablist" aria-label="Select testimonial">
            {voices.map((item, idx) => (
              <button
                key={item.company}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`View perspective ${idx + 1}: ${item.company}`}
                className={`voices-dot${idx === activeIndex ? " is-active" : ""}`}
                onClick={() => jumpToVoice(idx)}
              />
            ))}
          </div>
          <div className="voices-arrows">
            <button
              type="button"
              className="voices-arrow-btn"
              aria-label="Previous perspective"
              disabled={activeIndex === 0}
              onClick={() => jumpToVoice(activeIndex - 1)}
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
              className="voices-arrow-btn"
              aria-label="Next perspective"
              disabled={activeIndex === voices.length - 1}
              onClick={() => jumpToVoice(activeIndex + 1)}
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustMetrics() {
  const facts: Array<{
    kind: "founded" | "specialists" | "support" | "location";
    value: string;
    plus?: boolean;
    label: string;
  }> = [
    { kind: "founded", value: "2022", label: "Year founded" },
    { kind: "specialists", value: String(team.length), plus: true, label: "Dedicated specialists" },
    { kind: "support", value: "24/7", label: "Technical support" },
    { kind: "location", value: "Nepal", label: "Home. Global perspective." },
  ];
  return (
    <section className="trust-metrics" aria-label="Vision Dynamic at a glance">
      <div className="container metrics-grid">
        {facts.map((fact) => (
          <div className="metric" key={fact.label}>
            <MetricIcon kind={fact.kind} />
            <strong>
              {fact.value}
              {fact.plus && <span className="metric-plus">+</span>}
            </strong>
            <span className="metric-label">{fact.label}</span>
          </div>
        ))}
      </div>
      <span className="metrics-divider-ring" aria-hidden="true" />
    </section>
  );
}
