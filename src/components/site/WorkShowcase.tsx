import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Globe,
  Layers,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects, type ProjectItem } from "@/lib/site-data";
import { SmartImage } from "./SmartImage";

const EASE = [0.22, 1, 0.36, 1] as const;
const FILTERS = ["All", "Live", "In Progress"] as const;
type FilterOption = (typeof FILTERS)[number];

function ProjectVisual({ project }: { project: ProjectItem }) {
  const isOngoing = project.status === "In Progress";

  if (project.asset) {
    const inner = (
      <>
        <div className="work-card-chrome">
          <div className="work-chrome-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="work-chrome-url">
            {isOngoing ? (
              <Clock size={12} aria-hidden="true" />
            ) : (
              <Globe size={12} aria-hidden="true" />
            )}
            <span>{project.domain}</span>
          </div>
          <span className={`work-status-chip${isOngoing ? " is-ongoing" : " is-live"}`}>
            <span className="work-status-dot" aria-hidden="true" />
            {project.status}
          </span>
        </div>
        <div className="work-card-media">
          <SmartImage asset={project.asset} className="work-card-image" width={960} height={600} />
        </div>
      </>
    );

    if (project.caseStudyTo) {
      return (
        <Link
          to={project.caseStudyTo}
          className="work-card-stage"
          aria-label={`Read the ${project.title} case study`}
        >
          {inner}
        </Link>
      );
    }

    return <div className="work-card-stage">{inner}</div>;
  }

  return (
    <div className="work-card-stage is-blueprint" aria-label={`${project.title} build in progress`}>
      <div className="work-card-chrome">
        <div className="work-chrome-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="work-chrome-url">
          <Clock size={12} aria-hidden="true" />
          <span>{project.domain}</span>
        </div>
        <span className={`work-status-chip${isOngoing ? " is-ongoing" : " is-live"}`}>
          <span className="work-status-dot" aria-hidden="true" />
          {project.status}
        </span>
      </div>

      <div className="work-blueprint-stage">
        <div className="work-blueprint-grid" aria-hidden="true" />
        <div className="work-blueprint-center">
          <span className="work-blueprint-kicker">
            <Sparkles size={12} aria-hidden="true" />
            Active Studio Build
          </span>
          <span className="work-blueprint-wordmark">{project.title}</span>
          <span className="work-blueprint-sub">
            {project.sector} · {project.category}
          </span>
        </div>

        {project.milestones && (
          <ol className="work-milestone-rail" aria-label="Project build milestones">
            {project.milestones.map((step) => (
              <li key={step.label} className={`work-milestone is-${step.state}`}>
                <span className="work-milestone-dot" aria-hidden="true" />
                <span>{step.label}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

export function WorkSection({ standalone = false }: { standalone?: boolean } = {}) {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<FilterOption>("All");
  const Heading = standalone ? "h1" : "h2";

  const liveCount = projects.filter((p) => p.status === "Live").length;
  const ongoingCount = projects.filter((p) => p.status === "In Progress").length;
  const visibleProjects =
    filter === "All" ? projects : projects.filter((project) => project.status === filter);

  return (
    <section
      className="section work-section portfolio-section contrast-section"
      aria-labelledby="selected-work-title"
    >
      <div className="container">
        <div className="work-showcase-head">
          <div>
            <div className="eyebrow">Selected work</div>
            <Heading id="selected-work-title" className="section-title">
              Ideas made <span className="gradient-text">real.</span>
            </Heading>
          </div>

          <div className="work-head-right">
            <div className="work-summary-pills" aria-label="Project portfolio summary">
              <span className="work-summary-pill">
                <span className="work-status-dot is-live" aria-hidden="true" />
                <strong>{String(liveCount).padStart(2, "0")}</strong> Live
              </span>
              <span className="work-summary-pill">
                <span className="work-status-dot is-ongoing" aria-hidden="true" />
                <strong>{String(ongoingCount).padStart(2, "0")}</strong> Ongoing
              </span>
            </div>

            {!standalone && (
              <Button variant="ghost" asChild>
                <Link to="/work">
                  Explore our work
                  <ArrowUpRight />
                </Link>
              </Button>
            )}
          </div>
        </div>

        <div className="work-filter-row">
          <div className="work-filter-bar" role="group" aria-label="Filter projects by status">
            {FILTERS.map((option) => {
              const isSelected = filter === option;
              const count =
                option === "All" ? projects.length : option === "Live" ? liveCount : ongoingCount;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={isSelected}
                  className={`work-filter-pill${isSelected ? " is-active" : ""}`}
                  onClick={() => setFilter(option)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="work-filter-bg"
                      className="work-filter-pill-bg"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="work-filter-pill-label">
                    {option}
                    <small>{count}</small>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="work-filter-note">
            Shipped launches and active client builds crafted by our Kathmandu team.
          </p>
        </div>

        <div className="work-cards-grid">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.id}
              className={`work-project-card${project.status === "In Progress" ? " is-ongoing" : ""}`}
              initial={reduced ? false : { opacity: 0.25, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, delay: reduced ? 0 : index * 0.08, ease: EASE }}
            >
              <ProjectVisual project={project} />

              <div className="work-card-body">
                <div className="work-card-meta">
                  <span className="work-card-num">{project.num}</span>
                  <span className="work-sector-pill">
                    {project.sector} · {project.category}
                  </span>
                  <span className="work-year-tag">{project.year}</span>
                </div>

                <h3 className="work-card-title">{project.title}</h3>
                <p className="work-card-summary">{project.summary}</p>

                <ul className="work-card-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="work-stack-pills">
                  {project.stack.map((tech) => (
                    <span key={tech} className="work-stack-pill">
                      <Layers size={12} aria-hidden="true" />
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="work-card-footer">
                  {project.caseStudyTo ? (
                    <Button variant="brand" size="sm" asChild>
                      <Link to={project.caseStudyTo}>
                        View Case Study
                        <ArrowUpRight />
                      </Link>
                    </Button>
                  ) : (
                    <Button variant="brand" size="sm" asChild>
                      <Link to="/contact">
                        Build Something Similar
                        <ArrowRight />
                      </Link>
                    </Button>
                  )}

                  {project.liveUrl ? (
                    <Button variant="ghost" size="sm" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        Visit Live Site
                        <ArrowUpRight />
                      </a>
                    </Button>
                  ) : (
                    <span className="work-ongoing-caption">
                      <Clock size={13} aria-hidden="true" />
                      Continuing development
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="work-next-banner">
          <div className="work-next-copy">
            <span className="work-next-num">
              {String(projects.length + 1).padStart(2, "0")} · Next Slot Open
            </span>
            <strong>Ready to bring your next product to life?</strong>
            <span>
              From hospitality platforms to custom full-stack builds, let’s scope it together.
            </span>
          </div>
          <Button variant="brand" asChild>
            <Link to="/contact">
              Start a Project
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
