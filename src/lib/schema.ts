import { team, type TeamMember } from "@/lib/site-data";

export const SITE_URL = "https://visiondynamic.com.np";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const FOUNDER_IDS = new Set(["rajnish-chaudhary", "pratik-chaudhary"]);

const COMPANY_SAME_AS = [
  "https://www.linkedin.com/company/vision-dynamic-pvt-ltd/",
  "https://www.facebook.com/VisionDynamic/",
  "https://www.instagram.com/vision.dynamic/",
] as const;

function stripQuery(path: string) {
  return path.split("?")[0] ?? path;
}

function personSameAs(member: TeamMember): string[] {
  return [member.linkedin, member.github, member.facebook, member.instagram].filter(
    (url): url is string => Boolean(url),
  );
}

export function personId(member: TeamMember) {
  return `${SITE_URL}/team#${member.id}`;
}

export function founderMembers(): TeamMember[] {
  return team.filter((member) => FOUNDER_IDS.has(member.id));
}

export function buildPersonSchema(member: TeamMember) {
  const sameAs = personSameAs(member);
  return {
    "@type": "Person",
    "@id": personId(member),
    name: member.name,
    jobTitle: member.role,
    description: member.bio,
    image: `${SITE_URL}${stripQuery(member.asset.local)}`,
    url: personId(member),
    worksFor: { "@id": ORGANIZATION_ID },
    affiliation: { "@id": ORGANIZATION_ID },
    knowsAbout: [...member.specialties],
    ...(member.email ? { email: `mailto:${member.email}` } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildOrganizationSchema(includeLocalBusiness = false) {
  const founders = founderMembers();
  return {
    "@type": includeLocalBusiness ? ["Organization", "LocalBusiness"] : "Organization",
    "@id": ORGANIZATION_ID,
    name: "Vision Dynamic Pvt. Ltd.",
    alternateName: "Vision Dynamic",
    url: SITE_URL,
    logo: `${SITE_URL}/assets/logo.png`,
    foundingDate: "2022",
    telephone: "+9779811130151",
    email: "info@visiondynamic.com.np",
    sameAs: [...COMPANY_SAME_AS],
    founder: founders.map((founder) => ({ "@id": personId(founder) })),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Putalishadak",
      addressLocality: "Kathmandu",
      addressCountry: "NP",
    },
    ...(includeLocalBusiness
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: 27.702183,
            longitude: 85.3219886,
          },
        }
      : {}),
  };
}

export function homeSchemaGraph() {
  const founders = founderMembers();
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(true),
      ...founders.map(buildPersonSchema),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: "Vision Dynamic",
        url: SITE_URL,
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

export function teamSchemaGraph() {
  const founders = founderMembers();
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(false),
      ...founders.map(buildPersonSchema),
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/team#webpage`,
        url: `${SITE_URL}/team`,
        name: "Leadership & Founders — Rajnish Chaudhary & Pratik Chaudhary | Vision Dynamic",
        about: { "@id": ORGANIZATION_ID },
        mainEntity: founders.map((founder) => ({ "@id": personId(founder) })),
        isPartOf: { "@id": WEBSITE_ID },
      },
    ],
  };
}

export function aboutSchemaGraph() {
  const founders = founderMembers();
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(false),
      ...founders.map(buildPersonSchema),
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: "About Vision Dynamic | Founded by Rajnish Chaudhary & Pratik Chaudhary",
        about: { "@id": ORGANIZATION_ID },
        mentions: founders.map((founder) => ({ "@id": personId(founder) })),
        isPartOf: { "@id": WEBSITE_ID },
      },
    ],
  };
}
