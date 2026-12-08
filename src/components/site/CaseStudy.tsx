import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SmartImage } from "./SmartImage";
import { assets } from "@/lib/assets";

export function CaseStudy() {
  return (
    <main className="content-page case-study-page">
      <header className="container page-header">
        <Button asChild variant="ghost" className="case-back">
          <Link to="/work">
            <ArrowLeft /> Selected work
          </Link>
        </Button>
        <div className="eyebrow">Hospitality / Web Development</div>
        <h1>
          Hotel Grill Durbar<span className="studio-period">.</span>
        </h1>
        <p className="page-introduction">A digital welcome, built around the guest experience.</p>
      </header>
      <section className="case-cover-band">
        <div className="container">
          <SmartImage
            asset={assets.project}
            className="case-cover"
            width={1440}
            height={960}
            eager
          />
        </div>
      </section>
      <section className="section">
        <div className="container case-overview">
          <aside className="case-facts">
            <div>
              <small>CLIENT</small>
              <strong>Hotel Grill Durbar</strong>
            </div>
            <div>
              <small>SECTOR</small>
              <strong>Hospitality</strong>
            </div>
            <div>
              <small>DELIVERED</small>
              <strong>Website & backend integration</strong>
            </div>
            <div>
              <small>TECHNOLOGY</small>
              <strong>React JS · Firebase · Tailwind CSS · JavaScript</strong>
            </div>
            <Button asChild variant="brand">
              <a
                href="https://0d132039.hotelgrilldurbar.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit live website <ArrowUpRight />
              </a>
            </Button>
          </aside>
          <div className="case-narrative">
            <article>
              <span className="eyebrow">01 / The brief</span>
              <h2>A fresh digital welcome.</h2>
              <p>
                Present Hotel Grill Durbar online with a modern website that connects guests with
                their next stay.
              </p>
            </article>
            <article>
              <span className="eyebrow">02 / The approach</span>
              <h2>Design and engineering, together.</h2>
              <p>
                A React-based website with Firebase integration and real-time data management,
                styled with Tailwind CSS.
              </p>
            </article>
            <article>
              <span className="eyebrow">03 / The delivery</span>
              <h2>A connected hospitality experience.</h2>
              <p>
                The delivered website combines the hotel’s online presentation with backend
                integration. Explore the live site to see the experience.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section project-cta contrast-section">
        <div className="container">
          <div className="eyebrow">Your next project</div>
          <h2 className="section-title">What can we build for you?</h2>
          <Button asChild variant="brand" size="lg">
            <Link to="/contact">
              Start a conversation <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
