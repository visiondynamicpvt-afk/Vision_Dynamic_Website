import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Rocket, UsersRound, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Intro } from "@/components/site/Intro";
import { SmartImage } from "@/components/site/SmartImage";
import {
  TechMarquee,
  ServicesSection,
  WorkSection,
  TestimonialsSection,
  WhySection,
  ProcessSection,
  TeamSection,
  TrustMetrics,
} from "@/components/site/Sections";
import { ContactSection } from "@/components/site/Forms";
import { pageHead } from "@/lib/seo";
import { assets } from "@/lib/assets";
import { team } from "@/lib/site-data";
const description =
  "Vision Dynamic delivers cutting-edge web design, software development, and digital marketing services. Elevate your business nationally and internationally with us.";
export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead("Vision Dynamic | Top Digital Agency & Web Design Company in Nepal", description),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["Organization", "LocalBusiness"],
              "@id": "https://visiondynamic.com.np/#organization",
              name: "Vision Dynamic Pvt. Ltd.",
              url: "https://visiondynamic.com.np",
              logo: "https://visiondynamic.com.np/assets/logo.png",
              foundingDate: "2022",
              telephone: "+9779811130151",
              email: "info@visiondynamic.com.np",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Putalishadak",
                addressLocality: "Kathmandu",
                addressCountry: "NP",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 27.702183,
                longitude: 85.3219886,
              },
            },
            { "@type": "WebSite", name: "Vision Dynamic", url: "https://visiondynamic.com.np" },
          ],
        }),
      },
    ],
  }),
  component: Home,
});
function Home() {
  return (
    <>
      <Intro afterBrandPreloader />
      <main>
        <section className="reference-hero" aria-labelledby="hero-title">
          <SmartImage
            asset={assets.hero}
            className="reference-hero-art reference-hero-art-desktop"
            width={1920}
            height={1080}
            eager
          />
          <SmartImage
            asset={assets.heroMobile}
            className="reference-hero-art reference-hero-art-mobile"
            width={900}
            height={1600}
            eager
          />
          <div className="container reference-hero-content">
            <span className="reference-hero-label">
              Digital Studio <span aria-hidden="true">·</span> Kathmandu, Nepal
            </span>
            <h1 id="hero-title">
              Digital experiences,
              <br />
              <span className="hero-headline-line">
                built with <span className="hero-headline-accent">purpose</span>
                <span className="studio-period">.</span>
              </span>
            </h1>
            <p className="reference-hero-capabilities">
              <span>Web Design</span>
              <span aria-hidden="true">·</span>
              <span>Software Development</span>
              <span aria-hidden="true">·</span>
              <span>Digital Marketing</span>
            </p>
            <p className="reference-hero-subtitle">
              <span>
                We partner with founders and growing teams to design, build, and support websites,
                software, and marketing that move real businesses forward — from the first
                conversation to life after launch.
              </span>
            </p>
            <div className="reference-hero-buttons">
              <Button variant="brand" size="lg" asChild>
                <Link to="/contact">
                  Start Your Project
                  <ArrowRight />
                </Link>
              </Button>
              <Button variant="glass" size="lg" asChild>
                <Link to="/services">
                  Explore Services
                  <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="reference-hero-trust">
              <span>
                <Rocket size={23} aria-hidden="true" />
                <span>
                  Founded
                  <br />
                  2022
                </span>
              </span>
              <span>
                <UsersRound size={23} aria-hidden="true" />
                <span>
                  {team.length}+<br />
                  Specialists
                </span>
              </span>
              <span>
                <Globe2 size={23} aria-hidden="true" />
                <span>
                  Clients
                  <br />
                  worldwide
                </span>
              </span>
            </div>
          </div>
          <div className="reference-hero-caption">Form meets function.</div>
          <div className="reference-hero-scroll-hint" aria-hidden="true">
            <ArrowDown size={15} strokeWidth={1.75} />
            <span>Scroll to explore</span>
          </div>
        </section>
        <TrustMetrics />
        <TechMarquee />
        <ServicesSection />
        <WorkSection />
        <TestimonialsSection />
        <WhySection />
        <ProcessSection />
        <TeamSection />
        <ContactSection />
      </main>
    </>
  );
}
