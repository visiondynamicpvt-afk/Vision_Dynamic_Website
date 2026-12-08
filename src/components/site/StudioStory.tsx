import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { benefits, team } from "@/lib/site-data";
import { SmartImage } from "./SmartImage";

const EASE = [0.22, 1, 0.36, 1] as const;

export function WhySection({ standalone = false }: { standalone?: boolean } = {}) {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const Heading = standalone ? "h1" : "h2";

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });
  const leftPortraitY = useTransform(smooth, [0, 1], [16, -16]);
  const rightPortraitY = useTransform(smooth, [0, 1], [-10, 20]);

  const founders = team.slice(0, 2);

  return (
    <section
      ref={sectionRef}
      className="section studio-story-section"
      aria-labelledby="studio-story-title"
    >
      <div className="container">
        <div className="story-heading">
          <div>
            <div className="eyebrow">Rooted in Kathmandu. Reaching the world.</div>
            <Heading id="studio-story-title" className="section-title">
              A small studio.
              <br />A world of <span className="gradient-text">possibility.</span>
            </Heading>
          </div>
          <p className="story-introduction">
            Founded in 2022 by <strong>Rajnish Chaudhary</strong> (CEO &amp; Founder) and{" "}
            <strong>Pratik Chaudhary</strong> (Co-Founder &amp; Lead Full Stack Developer), Vision
            Dynamic Pvt. Ltd. brings thoughtful design and serious engineering together — partnering
            with you from the first conversation to everything that comes next.
          </p>
        </div>

        <div className="story-body">
          <div className="story-people">
            <div className="story-portraits">
              {founders.map((person, index) => (
                <motion.figure
                  key={person.name}
                  id={person.id}
                  className={`story-person${index === 1 ? " is-offset" : ""}`}
                  style={reduced ? {} : { y: index === 0 ? leftPortraitY : rightPortraitY }}
                  initial={false}
                  {...(!reduced ? { whileInView: { opacity: 1 } } : {})}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.08, ease: EASE }}
                >
                  <div className="story-person-frame">
                    <span className="story-person-badge" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <SmartImage
                      asset={person.asset}
                      initials={person.initials}
                      className="story-person-image"
                      width={520}
                      height={650}
                    />
                  </div>
                  <figcaption>
                    <strong>{person.name}</strong>
                    <span>
                      {person.role} · {person.company}
                    </span>
                  </figcaption>
                </motion.figure>
              ))}
            </div>

            <div className="story-origin">
              <span>
                <span className="story-origin-dot" aria-hidden="true" />
                <MapPin size={13} aria-hidden="true" />
                Kathmandu, Nepal
              </span>
              <span>
                Independent studio <span aria-hidden="true">/</span> Est. 2022{" "}
                <span aria-hidden="true">/</span> {team.length} specialists
              </span>
            </div>
          </div>

          <motion.div
            className="story-purpose"
            initial={false}
            {...(!reduced ? { whileInView: { y: 0, opacity: 1 } } : {})}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <span className="story-purpose-label">Our purpose</span>
            <p>
              Bridge <span>imagination</span> and reality through digital experiences built with
              care.
            </p>
            <div className="story-signature" aria-hidden="true">
              <span>Thoughtful design</span>
              <span className="story-signature-plus">+</span>
              <span>Serious engineering</span>
            </div>
            <div className="story-purpose-actions">
              <Button variant="brand" asChild>
                <Link to="/team">
                  Meet the people <ArrowUpRight />
                </Link>
              </Button>
              {!standalone && (
                <Button variant="ghost" asChild>
                  <Link to="/about">
                    Our story <ArrowUpRight />
                  </Link>
                </Button>
              )}
            </div>
          </motion.div>
        </div>

        <div className="story-values" aria-label="Why teams work with Vision Dynamic">
          {benefits.map((benefit, index) => (
            <motion.article
              className="story-value"
              key={benefit.name}
              initial={false}
              {...(!reduced ? { whileHover: { y: -3 } } : {})}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <div className="story-value-top">
                <div className="story-value-symbol">
                  <benefit.icon aria-hidden="true" />
                </div>
                <span className="story-value-number" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>
              <h3>{benefit.name}</h3>
              <p>{benefit.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
