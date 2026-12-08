import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ArrowUp,
  Menu,
  X,
  MessageCircle,
  Linkedin,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { assets } from "@/lib/assets";
import { services } from "@/lib/site-data";
import { SmartImage } from "./SmartImage";
import { BrandPreloader } from "./BrandPreloader";
import Lenis from "lenis";
const navigation = [
  { name: "Home", to: "/" },
  { name: "Services", to: "/services" },
  { name: "Work", to: "/work" },
  { name: "About", to: "/about" },
  { name: "Team", to: "/team" },
  { name: "Careers", to: "/careers" },
  { name: "Contact", to: "/contact" },
] as const;
function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" className="brand" aria-label="Vision Dynamic home" onClick={onClick}>
      <SmartImage asset={assets.logo} className="brand-logo" width={80} height={80} eager />
      <span className="brand-name">
        Vision Dynamic<small>INNOVATION. BUILT TOGETHER.</small>
      </span>
    </Link>
  );
}
export function SiteShell({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [consent, setConsent] = useState<"accepted" | "declined" | null>(null);
  const [cookieReady, setCookieReady] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = useLocation({ select: (l) => l.pathname });
  const scrollToHero = (immediate = false) => {
    const instant = immediate || Boolean(reduced);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: instant, force: true });
    }
    window.scrollTo({ top: 0, behavior: instant ? "auto" : "smooth" });
  };
  const handleHomeClick = () => {
    setMenu(false);
    if (pathname === "/") {
      scrollToHero(false);
    } else {
      window.requestAnimationFrame(() => scrollToHero(true));
    }
  };
  useEffect(() => {
    setMenu(false);
  }, [pathname]);
  useEffect(() => {
    if (!menu) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        menuButtonRef.current?.focus();
      }
      if (event.key !== "Tab") return;
      const links = Array.from(menuRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
      const first = links[0];
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        menuButtonRef.current?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        menuButtonRef.current?.focus();
      } else if (document.activeElement === menuButtonRef.current) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    };
    const resize = () => {
      if (window.innerWidth >= 1024) setMenu(false);
    };
    document.addEventListener("keydown", keydown);
    window.addEventListener("resize", resize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", keydown);
      window.removeEventListener("resize", resize);
    };
  }, [menu]);
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 35);
      const el = document.querySelector<HTMLElement>(".scroll-progress");
      if (el)
        el.style.transform = `scaleX(${window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)})`;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    setConsent(
      localStorage.getItem("vision-cookie-consent") === "accepted"
        ? "accepted"
        : localStorage.getItem("vision-cookie-consent") === "declined"
          ? "declined"
          : null,
    );
    setCookieReady(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return () => window.removeEventListener("scroll", update);
    const lenis = new Lenis({ duration: 1.05, autoRaf: true });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
      window.removeEventListener("scroll", update);
    };
  }, []);
  useEffect(() => {
    if (consent !== "accepted" || document.getElementById("vision-analytics")) return;
    const script = document.createElement("script");
    script.id = "vision-analytics";
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=G-3C926Z8ZKC";
    document.head.appendChild(script);
    const config = document.createElement("script");
    config.textContent =
      "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-3C926Z8ZKC');";
    document.head.appendChild(config);
  }, [consent]);
  function choose(value: "accepted" | "declined") {
    localStorage.setItem("vision-cookie-consent", value);
    setConsent(value);
    if (value === "declined" && document.getElementById("vision-analytics"))
      window.location.reload();
  }
  return (
    <>
      <BrandPreloader duration={1250} hold={150} exit={320} />
      <a className="skip-to-content" href="#main-content">
        Skip to content
      </a>
      <div className="scroll-progress" />
      <header
        className={`navbar ${pathname === "/" ? "reference-navbar" : ""} ${scrolled ? "scrolled" : ""} ${menu ? "menu-open" : ""}`}
      >
        <div className="container nav-inner">
          <Brand onClick={handleHomeClick} />
          <nav className="nav-links" aria-label="Main navigation">
            {navigation.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={n.to === "/" ? handleHomeClick : undefined}
                className={
                  pathname === n.to || (n.to === "/work" && pathname.startsWith("/work/"))
                    ? "active"
                    : ""
                }
                aria-current={
                  pathname === n.to || (n.to === "/work" && pathname.startsWith("/work/"))
                    ? "page"
                    : undefined
                }
              >
                {n.name}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <Button asChild variant="brand" className="quote-button">
              <Link to="/contact">
                Get a Quote <ArrowUpRight />
              </Link>
            </Button>
            <Button
              ref={menuButtonRef}
              className="mobile-toggle"
              variant="ghost"
              size="icon"
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              aria-controls="mobile-navigation"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {menu && (
          <motion.nav
            id="mobile-navigation"
            ref={menuRef}
            className="mobile-menu"
            aria-label="Mobile navigation"
            initial={reduced ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-menu-inner">
              <div className="mobile-menu-list">
                {navigation.map((n, index) => {
                  const isActive =
                    pathname === n.to || (n.to === "/work" && pathname.startsWith("/work/"));
                  return (
                    <Link
                      key={n.to}
                      to={n.to}
                      onClick={n.to === "/" ? handleHomeClick : undefined}
                      className={`mobile-menu-link${isActive ? " is-active" : ""}`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <span className="mobile-menu-num">0{index + 1}</span>
                      <span className="mobile-menu-label">{n.name}</span>
                      <ArrowUpRight size={16} className="mobile-menu-arrow" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>

              <div className="mobile-menu-cta">
                <Button asChild variant="brand" size="lg" className="w-full justify-center">
                  <Link to="/contact">
                    Get a Quote <ArrowUpRight />
                  </Link>
                </Button>
              </div>

              <div className="mobile-menu-footer">
                <div className="mobile-menu-contacts">
                  <a href="mailto:info@visiondynamic.com.np">
                    <Mail size={14} aria-hidden="true" />
                    <span>info@visiondynamic.com.np</span>
                  </a>
                  <a href="tel:+9779811130151">
                    <Phone size={14} aria-hidden="true" />
                    <span>+977-981-1130151</span>
                  </a>
                </div>
                <div className="mobile-menu-socials">
                  <a
                    href="https://www.linkedin.com/company/vision-dynamic-pvt-ltd/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Vision Dynamic on LinkedIn"
                  >
                    <Linkedin size={16} />
                  </a>
                  <a
                    href="https://www.facebook.com/VisionDynamic/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Vision Dynamic on Facebook"
                  >
                    <Facebook size={16} />
                  </a>
                  <a
                    href="https://www.instagram.com/vision.dynamic/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Vision Dynamic on Instagram"
                  >
                    <Instagram size={16} />
                  </a>
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      <div id="main-content" tabIndex={-1} className="site-content">
        {children}
      </div>
      <footer className="footer footer-light">
        <div className="container">
          <div className="footer-signoff">
            <div className="footer-signoff-copy">
              <span>Vision Dynamic · Digital & Software Studio</span>
              <Link to="/contact" className="footer-signoff-link">
                Your next idea.
                <br />
                Our next <span className="gradient-text">collaboration.</span>
              </Link>
            </div>
            <div className="footer-signoff-action">
              <Button variant="brand" size="lg" asChild>
                <Link to="/contact">
                  Start a Project
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </div>
          <div className="footer-grid">
            <div className="footer-brand-col">
              <Brand onClick={handleHomeClick} />
              <p>
                A digital & software studio in Kathmandu. Turning bold ideas into experiences that
                make a difference.
              </p>
              <div className="footer-socials">
                <a
                  href="https://www.linkedin.com/company/vision-dynamic-pvt-ltd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Vision Dynamic on LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin size={17} />
                </a>
                <a
                  href="https://www.facebook.com/VisionDynamic/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Vision Dynamic on Facebook"
                  title="Facebook"
                >
                  <Facebook size={17} />
                </a>
                <a
                  href="https://www.instagram.com/vision.dynamic/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Vision Dynamic on Instagram"
                  title="Instagram"
                >
                  <Instagram size={17} />
                </a>
              </div>
            </div>
            <div>
              <h3>Explore</h3>
              <div className="footer-links">
                {navigation
                  .filter((n) => n.to !== "/")
                  .map((n) => (
                    <Link to={n.to} key={n.to}>
                      {n.name}
                    </Link>
                  ))}
              </div>
            </div>
            <div>
              <h3>What we do</h3>
              <div className="footer-links">
                {services.map((service, index) => (
                  <Link to="/services" hash={`service-${index + 1}`} key={service.name}>
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="footer-contact-col">
              <h3>Say hello</h3>
              <div className="footer-links footer-contact-links">
                <a href="mailto:info@visiondynamic.com.np">
                  <Mail size={15} aria-hidden="true" />
                  <span>info@visiondynamic.com.np</span>
                </a>
                <a href="tel:+9779811130151">
                  <Phone size={15} aria-hidden="true" />
                  <span>+977-981-1130151</span>
                </a>
                <a
                  href="https://maps.app.goo.gl/5dUB3AmYJLApYsxz5"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin size={15} aria-hidden="true" />
                  <span>
                    Contact office: Putalishadak, Kathmandu
                    <br />
                    Regd. office: Balaju-16, Kathmandu
                  </span>
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © 2022–{new Date().getFullYear()} Vision Dynamic Pvt. Ltd. All rights reserved.
            </span>
            <div className="legal-links">
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms-of-service">Terms of Service</Link>
              <Link to="/cookie-policy">Cookie Policy</Link>
              <Button
                variant="link"
                className="cookie-preferences-button"
                onClick={() => setConsent(null)}
              >
                Cookie preferences
              </Button>
            </div>
          </div>
        </div>
      </footer>
      <div className="floating-actions">
        {scrolled && (
          <Button
            variant="glass"
            size="icon"
            aria-label="Back to top"
            title="Back to top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            <ArrowUp />
          </Button>
        )}
        <a
          className="whatsapp"
          href="https://wa.me/9779811130151"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={24} />
        </a>
      </div>
      {cookieReady && consent === null && (
        <aside className="cookie-banner" aria-label="Cookie preferences">
          <h3>A little cookie, a better experience.</h3>
          <p>
            We use optional analytics to understand what’s useful. It’s your choice.{" "}
            <Link to="/cookie-policy">Cookie policy</Link>
          </p>
          <div className="cookie-actions">
            <Button variant="brand" onClick={() => choose("accepted")}>
              Accept analytics
            </Button>
            <Button variant="ghost" onClick={() => choose("declined")}>
              Decline
            </Button>
          </div>
        </aside>
      )}
    </>
  );
}
