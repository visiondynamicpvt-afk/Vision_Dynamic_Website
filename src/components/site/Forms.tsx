import { useRef, useState, type DragEvent, type FormEvent } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Code2,
  FileText,
  LoaderCircle,
  Mail,
  MapPin,
  Palette,
  Phone,
  Server,
  Sparkles,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { validateCV, validEmail } from "@/lib/form-validation";
import { assets } from "@/lib/assets";
import { SmartImage } from "./SmartImage";

const CAREER_ROLES = [
  {
    id: "frontend-fullstack",
    title: "Frontend / Full-Stack Engineer",
    type: "Full-time · Hybrid",
    stack: "React · TypeScript · Node.js",
    icon: Code2,
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX & Product Designer",
    type: "Full-time · Hybrid",
    stack: "Figma · Design Systems · Motion",
    icon: Palette,
  },
  {
    id: "backend-cloud",
    title: "Backend & Cloud Engineer",
    type: "Full-time · Hybrid",
    stack: "APIs · Security · AWS / Firebase",
    icon: Server,
  },
  {
    id: "general-talent",
    title: "Open / General Application",
    type: "Full-time or Internship",
    stack: "Tell us what you build best",
    icon: Sparkles,
  },
] as const;

const STUDIO_PERKS = [
  "Work directly on live global builds",
  "Close mentorship with founders",
  "Kathmandu studio · Hybrid flexibility",
] as const;
const PROJECT_TOPICS = [
  "Web Design & Development",
  "Custom Software",
  "Mobile App",
  "Digital Marketing & SEO",
  "24/7 Technical Support",
] as const;

export function ContactSection({ standalone = false }: { standalone?: boolean } = {}) {
  const [selectedTopic, setSelectedTopic] = useState<string>(PROJECT_TOPICS[0]);
  const Heading = standalone ? "h1" : "h2";

  return (
    <section
      className="section studio-contact-section contact-studio-section"
      aria-labelledby="contact-studio-title"
    >
      <div className="container form-layout">
        <div className="form-copy">
          <div className="eyebrow">Let’s talk</div>
          <Heading id="contact-studio-title" className="section-title">
            Great things start
            <br />
            with a <span className="gradient-text">conversation.</span>
          </Heading>
          <p>
            Have an idea, a challenge, or a question? Tell us what’s on your mind. We’ll help you
            find the next step.
          </p>
          <span className="pill contact-reply-pill">
            <span className="status-dot" />
            Typically replies within 24 hours
          </span>
          <div className="contact-details">
            <a className="contact-detail" href="mailto:info@visiondynamic.com.np">
              <Mail />
              <span>
                <small>EMAIL US</small>info@visiondynamic.com.np
              </span>
            </a>
            <a className="contact-detail" href="tel:+9779811130151">
              <Phone />
              <span>
                <small>CALL US</small>+977-981-1130151
              </span>
            </a>
            <a
              className="contact-detail"
              href="https://maps.app.goo.gl/5dUB3AmYJLApYsxz5"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin />
              <span>
                <small>CONTACT OFFICE</small>
                Putalishadak, Kathmandu
                <small className="mt-1.5">REGD. OFFICE: BALAJU-16, KATHMANDU</small>
              </span>
            </a>
          </div>
          <div className="form-context">
            <span>Design / Development / Growth</span>
            <p>Tell us what you’re building. We’ll start with the right questions.</p>
          </div>
        </div>
        <div className="careers-form-card contact-form-card">
          <div className="careers-form-head">
            <span className="careers-sublabel">What are we building?</span>
            <div className="contact-topic-chips" role="group" aria-label="Select project topic">
              {PROJECT_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  aria-pressed={selectedTopic === topic}
                  className={`contact-topic-chip${selectedTopic === topic ? " is-active" : ""}`}
                  onClick={() => setSelectedTopic(topic)}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
          <SubmissionForm selectedTopic={selectedTopic} />
        </div>
      </div>
      <div className="container contact-map-wrap">
        <div className="contact-map-card">
          <div className="contact-map-head">
            <span className="contact-map-label">
              <MapPin size={15} aria-hidden="true" />
              <span>
                Contact office: Putalishadak, Kathmandu{" "}
                <small className="contact-map-reg">· Regd. office: Balaju-16, Kathmandu</small>
              </span>
            </span>
            <a
              href="https://maps.app.goo.gl/5dUB3AmYJLApYsxz5"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-map-link"
            >
              Open in Google Maps
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <iframe
            title="Vision Dynamic Pvt. Ltd. — Putalisadak, Kathmandu"
            src="https://www.google.com/maps?q=Vision+Dynamic+Pvt.+Ltd.,+Putalisadak,+Kathmandu&ll=27.702183,85.3219886&z=17&output=embed"
            className="contact-map-frame"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
export function CareersSection({ standalone = false }: { standalone?: boolean } = {}) {
  const reduced = useReducedMotion();
  const [selectedRole, setSelectedRole] = useState<string>(CAREER_ROLES[0].title);
  const sectionRef = useRef<HTMLElement | null>(null);
  const Heading = standalone ? "h1" : "h2";

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  const portraitUp = useTransform(smooth, [0, 1], [12, -12]);
  const portraitDown = useTransform(smooth, [0, 1], [-10, 14]);

  const portraits = [
    { asset: assets.pratik, name: "Pratik" },
    { asset: assets.sajan, name: "Sajan" },
    { asset: assets.utsav, name: "Utsav" },
  ];

  return (
    <section
      ref={sectionRef}
      className="section join-section careers-studio-section"
      aria-labelledby="careers-studio-title"
    >
      <div className="container">
        <div className="careers-studio-head">
          <div>
            <div className="eyebrow">Careers at Vision Dynamic</div>
            <Heading id="careers-studio-title" className="section-title">
              Good people.
              <br />
              Extraordinary <span className="gradient-text">possibilities.</span>
            </Heading>
          </div>
          <div className="careers-head-right">
            <span className="pill careers-open-pill">
              <span className="status-dot" />
              Open to exceptional talent · Kathmandu
            </span>
            <p>
              Curious minds, thoughtful makers, ambitious problem-solvers. Pick a track below and
              introduce yourself — we read every application personally.
            </p>
          </div>
        </div>

        <div className="careers-studio-grid">
          <div className="careers-left-col">
            <div className="careers-roles-block">
              <span className="careers-sublabel">Select a role or track</span>
              <div className="careers-roles-grid" role="radiogroup" aria-label="Career tracks">
                {CAREER_ROLES.map((role) => {
                  const Icon = role.icon;
                  const isSelected = selectedRole === role.title;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      className={`careers-role-card${isSelected ? " is-active" : ""}`}
                      onClick={() => setSelectedRole(role.title)}
                    >
                      <div className="careers-role-top">
                        <span className="careers-role-icon" aria-hidden="true">
                          <Icon size={17} strokeWidth={1.9} />
                        </span>
                        <span className="careers-role-type">{role.type}</span>
                      </div>
                      <strong className="careers-role-title">{role.title}</strong>
                      <span className="careers-role-stack">{role.stack}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="careers-culture-card">
              <div
                className="careers-portraits-row"
                aria-label="Members of the Vision Dynamic team"
              >
                {portraits.map((item, idx) => (
                  <motion.div
                    key={item.name}
                    className={`careers-portrait-frame${idx === 1 ? " is-middle" : ""}`}
                    style={reduced ? {} : { y: idx === 1 ? portraitDown : portraitUp }}
                  >
                    <SmartImage
                      asset={item.asset}
                      className="careers-portrait"
                      width={240}
                      height={300}
                    />
                  </motion.div>
                ))}
              </div>
              <div className="careers-perks">
                <span className="careers-sublabel">Life at the studio</span>
                <ul>
                  {STUDIO_PERKS.map((perk) => (
                    <li key={perk}>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="careers-form-card">
            <div className="careers-form-head">
              <span className="careers-form-badge">
                <Briefcase size={13} aria-hidden="true" />
                Applying for: <strong>{selectedRole}</strong>
              </span>
              <p>Attach your CV and we’ll get back to you within a few days.</p>
            </div>
            <SubmissionForm career selectedRole={selectedRole} />
            <p className="careers-direct-note">
              Prefer email? Send your CV directly to{" "}
              <a href="mailto:info@visiondynamic.com.np">info@visiondynamic.com.np</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
function SubmissionForm({
  career = false,
  selectedRole,
  selectedTopic,
}: {
  career?: boolean;
  selectedRole?: string;
  selectedTopic?: string;
}) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [filename, setFilename] = useState("");
  const [dragging, setDragging] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const pendingNativeSubmit = useRef(false);

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    const input = document.getElementById("career-cv") as HTMLInputElement | null;
    if (input && typeof DataTransfer !== "undefined") {
      const dt = new DataTransfer();
      dt.items.add(file);
      input.files = dt.files;
    }
    setFilename(file.name);
    const error = validateCV(file);
    setMessage(error ?? "");
    setSuccess(false);
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    const form = e.currentTarget;
    const data = new FormData(form);
    setSuccess(false);
    setMessage("");
    if (!validEmail(String(data.get("email") ?? ""))) {
      e.preventDefault();
      setMessage("Please enter a valid email address.");
      return;
    }
    if (career) {
      const f = data.get("attachment");
      const error = validateCV(f instanceof File && f.size > 0 ? f : null);
      if (error) {
        e.preventDefault();
        setMessage(error);
        return;
      }
      // Allow native multipart/form-data POST into the hidden iframe so FormSubmit
      // receives and attaches the CV binary file to the email.
      pendingNativeSubmit.current = true;
      setLoading(true);
      return;
    }
    e.preventDefault();
    setLoading(true);
    try {
      const subject = String(data.get("subject") ?? "").trim();
      const payload = {
        name: String(data.get("name") ?? "").trim(),
        email: String(data.get("email") ?? "").trim(),
        topic: selectedTopic || "General enquiry",
        subject,
        message: String(data.get("message") ?? "").trim(),
        _subject: subject
          ? `New Vision Dynamic enquiry (${selectedTopic || "General"}) — ${subject}`
          : `New Vision Dynamic enquiry — ${selectedTopic || "Contact"}`,
        _cc: "prtkcha980@gmail.com",
        _captcha: "false",
        _template: "table",
        _honey: String(data.get("_honey") ?? ""),
      };
      const response = await fetch("https://formsubmit.co/ajax/info@visiondynamic.com.np", {
        method: "POST",
        body: JSON.stringify(payload),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });
      const result = (await response.json().catch(() => ({}))) as {
        success?: boolean | string;
        message?: string;
      };
      if (!response.ok || (result.success !== true && result.success !== "true")) {
        throw new Error(result.message || "Submission failed");
      }
      setSuccess(true);
      setMessage("Your message has been sent. We’ll be in touch soon.");
      form.reset();
      setFilename("");
    } catch (err) {
      const detail =
        err instanceof Error && err.message && err.message !== "Submission failed"
          ? err.message
          : "We couldn’t send this right now. Please try again, or email us directly at info@visiondynamic.com.np.";
      setMessage(detail);
    } finally {
      setLoading(false);
    }
  }
  const careerSubject = selectedRole
    ? `New Vision Dynamic application — ${selectedRole}`
    : "New Vision Dynamic career application";
  return (
    <>
      {career && (
        <iframe
          name="vd-career-submit-frame"
          title="Career application submission"
          className="hidden"
          onLoad={() => {
            if (!pendingNativeSubmit.current) return;
            pendingNativeSubmit.current = false;
            setLoading(false);
            setSuccess(true);
            setMessage("Your application and CV have been sent. Thank you for your interest!");
            formRef.current?.reset();
            setFilename("");
          }}
        />
      )}
      <form
        ref={formRef}
        className="form-grid"
        onSubmit={submit}
        action={career ? "https://formsubmit.co/info@visiondynamic.com.np" : undefined}
        method={career ? "POST" : undefined}
        encType={career ? "multipart/form-data" : undefined}
        target={career ? "vd-career-submit-frame" : undefined}
        aria-label={career ? "Career application" : "Project enquiry"}
        aria-busy={loading}
      >
        {career && (
          <>
            <input type="hidden" name="_subject" value={careerSubject} />
            <input type="hidden" name="_cc" value="prtkcha980@gmail.com" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            {selectedRole && <input type="hidden" name="role" value={selectedRole} />}
          </>
        )}
        <div className="field">
          <label htmlFor={career ? "career-name" : "contact-name"}>
            {career ? "Full Name" : "Your Name"}
          </label>
          <input
            id={career ? "career-name" : "contact-name"}
            name="name"
            required
            autoComplete="name"
            placeholder="Full name"
            maxLength={120}
          />
        </div>
        <div className="field">
          <label htmlFor={career ? "career-email" : "contact-email"}>Email Address</label>
          <input
            id={career ? "career-email" : "contact-email"}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
          />
        </div>
        <div className="field full">
          <label htmlFor={career ? "career-phone" : "contact-subject"}>
            {career ? "Phone Number" : "What can we help with?"}
          </label>
          <input
            id={career ? "career-phone" : "contact-subject"}
            name={career ? "phone" : "subject"}
            type={career ? "tel" : "text"}
            required
            placeholder={career ? "+977 your phone number" : "Tell us about your project"}
            maxLength={200}
          />
        </div>
        {career ? (
          <div className="field full">
            <label htmlFor="career-cv">CV / Resume</label>
            <div
              className={`upload-field${dragging ? " is-dragging" : ""}${filename ? " has-file" : ""}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
            >
              {filename ? <FileText size={23} /> : <Upload size={23} />}
              <p>
                <strong>{filename || "Drop your CV here or click to browse"}</strong>
                <br />
                PDF, DOC or DOCX · Up to 5 MB
              </p>
              <input
                id="career-cv"
                name="attachment"
                type="file"
                accept=".pdf,.doc,.docx"
                aria-label="Upload CV"
                required
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  setFilename(file?.name ?? "");
                  const error = validateCV(file ?? null);
                  setMessage(error ?? "");
                  setSuccess(false);
                }}
              />
            </div>
          </div>
        ) : (
          <div className="field full">
            <label htmlFor="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="A little about your idea, goals and timeline…"
              required
              maxLength={10000}
            />
          </div>
        )}
        <input type="text" name="_honey" className="hidden" tabIndex={-1} aria-hidden="true" />
        <div className="field full">
          <Button variant="brand" size="lg" disabled={loading} type="submit">
            {loading ? "Sending…" : career ? "Submit Application" : "Send Message"}
            {loading ? (
              <LoaderCircle className="animate-spin" />
            ) : success ? (
              <CheckCircle2 />
            ) : (
              <ArrowUpRight />
            )}
          </Button>
        </div>
        {message && (
          <p
            className={`form-notice ${success ? "success" : ""}`}
            role={success ? "status" : "alert"}
          >
            {message}
          </p>
        )}
      </form>
    </>
  );
}
