import { Link } from "@tanstack/react-router";
const policies = {
  privacy: {
    title: "Privacy Policy",
    intro:
      "Your trust matters to us. This policy explains how Vision Dynamic Pvt. Ltd. handles information shared through this website.",
    sections: [
      [
        "Information you share",
        "When you contact us, we receive your name, email address, subject and message. Career applications include your name, email, phone number and the CV you choose to submit. Please do not send sensitive personal data that is not needed for your enquiry.",
      ],
      [
        "How we use information",
        "We use your information to respond to enquiries, discuss services and review career applications. We do not sell your personal information. We retain correspondence only as long as reasonably needed for these purposes or to meet applicable legal obligations.",
      ],
      [
        "Service providers",
        "Contact enquiries and career applications are processed through FormSubmit. This provider receives the information you submit and operates under its own privacy policy. Optional website analytics are provided by Google Analytics only after you accept analytics cookies.",
      ],
      [
        "Your choices",
        "You may decline analytics and still use this website. You may request access, correction or deletion of information you have shared by contacting info@visiondynamic.com.np. Some records may need to be retained to satisfy legal obligations.",
      ],
      [
        "Security and international processing",
        "We take reasonable steps to protect information, but no online transmission is completely secure. Our service providers may process information outside Nepal.",
      ],
      [
        "Contact and updates",
        "Vision Dynamic Pvt. Ltd. — Contact office: Putalishadak, Kathmandu (Regd. office: Balaju-16, Kathmandu). Email info@visiondynamic.com.np or call +977-981-1130151. We may update this policy as our website and services evolve.",
      ],
    ],
  },
  terms: {
    title: "Terms of Service",
    intro:
      "These terms govern use of the Vision Dynamic website. A separate written agreement governs any paid project or professional service.",
    sections: [
      [
        "Website use",
        "You may browse this website and contact us for legitimate personal or business purposes. Do not misuse the forms, attempt unauthorised access, interfere with the website or submit unlawful material.",
      ],
      [
        "Service enquiries",
        "Website descriptions are general information, not a binding offer. Scope, deliverables, fees, timelines, ownership and support commitments are confirmed in a separate project agreement. Submitting an enquiry or application does not create a contract or guarantee employment.",
      ],
      [
        "Intellectual property",
        "Our branding, original website content and designs belong to Vision Dynamic or their respective owners. You may not reproduce them for commercial use without permission. Client project images are shown to illustrate our work.",
      ],
      [
        "Third-party websites",
        "Links to social profiles, maps, client websites and other services are provided for convenience. We do not control their availability, content or policies.",
      ],
      [
        "Availability and liability",
        "We aim to keep information accurate and the website available, but cannot guarantee uninterrupted access or that all content is error-free. Nothing in these terms excludes rights or liabilities that applicable law does not allow to be excluded.",
      ],
      [
        "Applicable law and contact",
        "These terms are governed by applicable laws of Nepal. Please contact info@visiondynamic.com.np about any concerns before pursuing a dispute.",
      ],
    ],
  },
  cookies: {
    title: "Cookie Policy",
    intro:
      "We keep optional analytics off until you choose to accept them. You can browse, contact us and apply for a role without accepting analytics.",
    sections: [
      [
        "Your preference",
        "We store your analytics choice in your browser’s local storage so that the website can remember whether you accepted or declined. This preference is necessary to respect your choice and is not used for advertising.",
      ],
      [
        "Optional analytics",
        "After you accept analytics, Google Analytics (measurement ID G-3C926Z8ZKC) may use cookies and related technology to measure visits, page interactions and general website performance. Google handles this information according to its own privacy policies.",
      ],
      [
        "Change your choice",
        "Select Cookie preferences in the footer to change your decision. Declining stops analytics from being loaded on future visits. You can remove previously set cookies using your browser settings.",
      ],
      [
        "Third-party services",
        "Submitting a form, opening a social link or visiting a linked website may involve third-party technologies covered by that provider’s policies.",
      ],
      ["Questions", "For questions about cookies or privacy, contact info@visiondynamic.com.np."],
    ],
  },
};
export function LegalPage({ kind }: { kind: keyof typeof policies }) {
  const policy = policies[kind];
  return (
    <main className="legal-page container">
      <div className="eyebrow">Vision Dynamic · Legal</div>
      <h1 className="section-title">{policy.title}</h1>
      <p className="mt-5 text-xs">Last updated: December 3, 2026</p>
      <div className="legal-body">
        <p>{policy.intro}</p>
        {policy.sections.map(([title, text]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        <p className="legal-direct-contact">
          Questions? Email <a href="mailto:info@visiondynamic.com.np">info@visiondynamic.com.np</a>{" "}
          or call <a href="tel:+9779811130151">+977-981-1130151</a>.
        </p>
        <p>
          <Link to="/contact" className="legal-contact-link">
            Contact our team →
          </Link>
        </p>
      </div>
    </main>
  );
}
