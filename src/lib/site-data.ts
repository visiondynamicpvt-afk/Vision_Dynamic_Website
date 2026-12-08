import {
  Code2,
  Smartphone,
  Cloud,
  ShieldCheck,
  Braces,
  Megaphone,
  ChartNoAxesCombined,
  Headphones,
  Zap,
  Users,
  Clock,
  Award,
  Target,
  Heart,
} from "lucide-react";
import { assets, type BrandAsset } from "./assets";

export type ProjectChapter = {
  id: "brief" | "stack" | "delivery";
  num: string;
  label: string;
  heading: string;
  body: string;
  points: readonly string[];
};

export type ProjectMilestone = {
  label: string;
  state: "done" | "active" | "upcoming";
};

export type ProjectItem = {
  id: string;
  num: string;
  title: string;
  sector: string;
  category: string;
  year: string;
  status: "Live" | "In Progress";
  domain: string;
  liveUrl?: string;
  caseStudyTo?: "/work/hotel-grill-durbar" | "/work";
  asset?: BrandAsset;
  summary: string;
  highlights: readonly string[];
  stack: readonly string[];
  milestones?: readonly ProjectMilestone[];
  chapters: readonly ProjectChapter[];
  specs: readonly { label: string; value: string }[];
};

/**
 * Add new portfolio projects here — WorkShowcase automatically renders
 * them in the showcase cards, filters, and live/ongoing counters.
 */
export const projects: readonly ProjectItem[] = [
  {
    id: "hotel-grill-durbar",
    num: "01",
    title: "Hotel Grill Durbar",
    sector: "Hospitality",
    category: "Web Development",
    year: "2024",
    status: "Live",
    domain: "hotelgrilldurbar.pages.dev",
    liveUrl: "https://0d132039.hotelgrilldurbar.pages.dev/",
    caseStudyTo: "/work/hotel-grill-durbar",
    asset: assets.project,
    summary:
      "Modern hospitality website and real-time backend crafted for seamless dining, room discovery, and direct bookings.",
    highlights: [
      "Guest-focused dining & room showcase",
      "Real-time content updates & cloud hosting",
    ],
    stack: ["React JS", "Firebase", "Tailwind CSS", "JavaScript"],
    chapters: [
      {
        id: "brief",
        num: "01",
        label: "Brief",
        heading: "A fresh digital welcome.",
        body: "A modern website for guests to discover dining, rooms, and direct bookings effortlessly.",
        points: ["Guest-focused presentation", "Clear booking & dining discovery"],
      },
      {
        id: "stack",
        num: "02",
        label: "Stack",
        heading: "Design and engineering, together.",
        body: "React and Firebase, styled with Tailwind CSS for fast, responsive loading.",
        points: ["React JS", "Firebase", "Tailwind CSS", "JavaScript"],
      },
      {
        id: "delivery",
        num: "03",
        label: "Delivery",
        heading: "A connected hospitality experience.",
        body: "Live presentation with real-time content updates and dependable cloud hosting.",
        points: ["Full backend integration", "Live at hotelgrilldurbar.com.np"],
      },
    ],
    specs: [
      { label: "Client", value: "Hotel Grill Durbar" },
      { label: "Sector", value: "Hospitality" },
      { label: "Scope", value: "Website & Backend" },
      { label: "Status", value: "Live" },
    ],
  },
  {
    id: "omsun",
    num: "02",
    title: "Omsun",
    sector: "Solar & Clean Energy",
    category: "Full-Stack Build",
    year: "Ongoing",
    status: "In Progress",
    domain: "omsun · active build",
    asset: assets.omsun,
    summary:
      "Continuing end-to-end design and full-stack engineering partnership with Omsun — actively building and iterating toward launch.",
    highlights: [
      "Scalable architecture & modern UI system",
      "Active sprint delivery with ongoing collaboration",
    ],
    stack: ["Full-Stack", "UI/UX Design", "Cloud Backend", "API Integration"],
    milestones: [
      { label: "Discovery", state: "done" },
      { label: "Architecture", state: "done" },
      { label: "Engineering", state: "active" },
      { label: "Launch", state: "upcoming" },
    ],
    chapters: [
      {
        id: "brief",
        num: "01",
        label: "Brief",
        heading: "Built for growth from day one.",
        body: "An ongoing digital product collaboration focused on clean experience, dependable performance, and room to scale.",
        points: ["Custom product experience", "Iterative milestone delivery"],
      },
      {
        id: "stack",
        num: "02",
        label: "Stack",
        heading: "Modern full-stack foundation.",
        body: "Engineered across frontend, backend APIs, and cloud infrastructure for reliability.",
        points: ["Full-Stack", "UI/UX Design", "Cloud Backend", "API Integration"],
      },
      {
        id: "delivery",
        num: "03",
        label: "Delivery",
        heading: "Actively in development.",
        body: "Our team is actively shipping milestones in close partnership with Omsun ahead of public launch.",
        points: ["Continuing development", "Launch showcase coming soon"],
      },
    ],
    specs: [
      { label: "Client", value: "Omsun" },
      { label: "Sector", value: "Solar & Clean Energy" },
      { label: "Scope", value: "Design & Full-Stack" },
      { label: "Status", value: "In Progress" },
    ],
  },
];
export const services = [
  {
    name: "Web Development",
    icon: Code2,
    description:
      "Modern, responsive websites and web applications built with cutting-edge technologies.",
    deliverables: ["Responsive Websites", "Web Applications", "Full-Stack Engineering"],
  },
  {
    name: "Mobile Apps",
    icon: Smartphone,
    description: "Native and cross-platform mobile applications for iOS and Android devices.",
    deliverables: ["iOS & Android", "Native & Cross-Platform", "Seamless Mobile UX"],
  },
  {
    name: "Cloud Solutions",
    icon: Cloud,
    description: "Scalable cloud infrastructure and migration services for business optimization.",
    deliverables: ["Scalable Infrastructure", "Cloud Migration", "Performance Optimization"],
  },
  {
    name: "Cybersecurity",
    icon: ShieldCheck,
    description: "Comprehensive security solutions to protect digital assets and data.",
    deliverables: ["Asset Protection", "Data Security", "Risk Mitigation"],
  },
  {
    name: "Custom Software",
    icon: Braces,
    description: "Tailored software solutions designed to meet unique business requirements.",
    deliverables: ["Tailored Architecture", "Workflow Automation", "Custom Integrations"],
  },
  {
    name: "Digital Marketing & IT Consulting",
    icon: Megaphone,
    description:
      "Strategic technology consulting, SEO, and campaigns that turn attention into growth.",
    deliverables: ["Technology Consulting", "SEO Strategy", "Growth Campaigns"],
  },
  {
    name: "Data Analytics",
    icon: ChartNoAxesCombined,
    description: "Advanced analytics and business intelligence for data-driven decisions.",
    deliverables: ["Business Intelligence", "Advanced Analytics", "Decision Reporting"],
  },
  {
    name: "24/7 Support",
    icon: Headphones,
    description: "Round-the-clock technical support and maintenance. Here whenever you need us.",
    deliverables: ["Round-the-Clock Help", "Ongoing Maintenance", "Rapid Resolution"],
  },
];
export const benefits = [
  { name: "Fast Delivery", icon: Zap, description: "On time. Without compromising quality." },
  { name: "Expert Team", icon: Users, description: "The right people for your next big idea." },
  { name: "24/7 Availability", icon: Clock, description: "Support that works around your clock." },
  {
    name: "Proven Track Record",
    icon: Award,
    description: "Real solutions. Lasting partnerships.",
  },
  { name: "Goal-Oriented", icon: Target, description: "Your business goals guide every decision." },
  { name: "Client-Centric", icon: Heart, description: "Built with you, not just for you." },
];
export type TeamMember = {
  id: string;
  name: string;
  role: string;
  company: string;
  category: string;
  asset: BrandAsset;
  initials: string;
  bio: string;
  quote: string;
  specialties: readonly string[];
  email?: string;
  linkedin?: string;
  github?: string;
  facebook?: string;
  instagram?: string;
};

export const team: readonly TeamMember[] = [
  {
    id: "rajnish-chaudhary",
    name: "Rajnish Chaudhary",
    role: "CEO & Founder",
    company: "Vision Dynamic Pvt. Ltd.",
    category: "Leadership",
    asset: assets.rajnish,
    initials: "RC",
    bio: "CEO & Founder of Vision Dynamic Pvt. Ltd., leading studio vision, product strategy, and client partnerships in Kathmandu, Nepal.",
    quote:
      "At Vision Dynamic, our goal is to bridge the gap between imagination and reality. We build digital ecosystems that scale with your ambitions.",
    specialties: ["Studio Vision", "Product Strategy", "Client Partnerships"],
    email: "visiondynamicrajnishchaudhary@gmail.com",
    linkedin: "https://www.linkedin.com/in/rajnishchaudhary",
    facebook: "https://www.facebook.com/rajnishchaudhary00",
    instagram: "https://www.instagram.com/_rajnishchaudhary_/",
  },
  {
    id: "pratik-chaudhary",
    name: "Pratik Chaudhary",
    role: "Co-Founder & Lead Full Stack Developer",
    company: "Vision Dynamic Pvt. Ltd.",
    category: "Engineering",
    asset: assets.pratik,
    initials: "PC",
    bio: "Co-Founder & Lead Full Stack Developer at Vision Dynamic Pvt. Ltd., architecting full-stack web applications, React and Node.js systems, and scalable cloud infrastructure.",
    quote:
      "Great software feels effortless on the surface because every layer underneath is engineered with discipline and clarity.",
    specialties: ["Full-Stack Architecture", "React & Node.js", "Cloud Systems"],
    email: "visiondynamicpratikchaudhary@gmail.com",
    linkedin: "https://linkedin.com/in/pratik-chaudhary-web",
  },
  {
    id: "sajan-amatya",
    name: "Sajan Amatya",
    role: "Project Manager / Frontend Lead",
    company: "Vision Dynamic Pvt. Ltd.",
    category: "Management",
    asset: assets.sajan,
    initials: "SA",
    bio: "Project Manager and Frontend Lead at Vision Dynamic Pvt. Ltd., guiding agile delivery and responsive frontend engineering.",
    quote:
      "Clear communication and thoughtful frontend craft turn complex roadmaps into launches our clients feel proud of.",
    specialties: ["Delivery Leadership", "Frontend Systems", "Agile Sprints"],
    email: "visiondynamicsajanamatya@gmail.com",
    linkedin: "https://www.linkedin.com/in/sajan-amatya-web",
  },
  {
    id: "aayush-shrestha",
    name: "Aayush Shrestha",
    role: "BDE - Finance",
    company: "Vision Dynamic Pvt. Ltd.",
    category: "Business & Finance",
    asset: assets.aayush,
    initials: "AS",
    bio: "Business Development Executive (Finance) at Vision Dynamic Pvt. Ltd., aligning financial strategy with client growth.",
    quote:
      "Sustainable growth starts with clear numbers, honest partnerships, and aligning every digital initiative with real business value.",
    specialties: ["Business Development", "Financial Strategy", "Client Growth"],
  },
  {
    id: "utsav-shrestha",
    name: "Utsav Shrestha",
    role: "Backend Developer / Security Engineer",
    company: "Vision Dynamic Pvt. Ltd.",
    category: "Engineering",
    asset: assets.utsav,
    initials: "US",
    bio: "Backend Developer and Security Engineer at Vision Dynamic Pvt. Ltd., building resilient APIs and security-first backend architecture.",
    quote:
      "Resilient APIs, clean data models, and security-first engineering give growing businesses a foundation they can trust.",
    specialties: ["Backend APIs", "Application Security", "Database Design"],
    email: "visiondynamicutsavshrestha@gmail.com",
    linkedin: "https://www.linkedin.com/in/utsav-stha-b378b5259/",
  },
  {
    id: "smith-himal",
    name: "Smith Himal",
    role: "Full Stack Developer",
    company: "Vision Dynamic Pvt. Ltd.",
    category: "Engineering",
    asset: assets.smith,
    initials: "SH",
    bio: "Full Stack Developer at Vision Dynamic Pvt. Ltd., building modern web applications and seamless API integrations.",
    quote:
      "Thoughtful engineering across frontend and backend turns ambitious ideas into fast, dependable digital products.",
    specialties: ["Full-Stack Engineering", "Web Applications", "API Integration"],
  },
];
