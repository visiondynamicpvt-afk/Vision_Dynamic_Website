import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NotFound() {
  return (
    <main className="not-found">
      <div className="globe-scene" aria-hidden="true">
        <svg className="not-found-orbit" viewBox="0 0 220 220" fill="none">
          <circle
            cx="110"
            cy="110"
            r="72"
            stroke="var(--border)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          <ellipse
            cx="110"
            cy="110"
            rx="72"
            ry="28"
            stroke="var(--primary)"
            strokeWidth="1.5"
            strokeOpacity="0.65"
            transform="rotate(-24 110 110)"
          />
          <ellipse
            cx="110"
            cy="110"
            rx="72"
            ry="28"
            stroke="var(--foreground)"
            strokeWidth="1.2"
            strokeOpacity="0.3"
            transform="rotate(34 110 110)"
          />
          <circle cx="110" cy="110" r="36" stroke="var(--primary)" strokeWidth="1.6" />
          <circle cx="176" cy="82" r="5" fill="var(--primary)" />
          <circle cx="48" cy="138" r="3.5" fill="var(--foreground)" fillOpacity="0.55" />
        </svg>
      </div>
      <h1>404</h1>
      <h2>A little off the map.</h2>
      <p>This page has moved, or never made it into our orbit.</p>
      <Button asChild variant="brand">
        <Link to="/">
          <ArrowLeft />
          Back to Home
        </Link>
      </Button>
    </main>
  );
}
