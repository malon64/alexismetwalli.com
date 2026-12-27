import type { Localized } from "../i18n";

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ExpertiseArea {
  index: string;
  title: string;
  description: string;
  capabilities: string[];
  methods: string[];
}

export interface Project {
  name: string;
  label: string;
  /** Path under public/, shown next to the project name. */
  logo: string;
  description: string;
  url: string;
  linkLabel: string;
  stack: string[];
  command: string;
  highlights: string[];
}

export interface CaseStudy {
  /** Shared by both languages, so the pages stay paired. */
  slug: string;
  client: string;
  context: string;
  summary: string;
  details: string[];
  stack: string[];
  proofs: {
    value: string;
    label: string;
    featured?: boolean;
  }[];
  period: string;
  role: string;
  /** Freelance, or the consulting firm behind the mission. */
  through: string;
  page: {
    title: string;
    description: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
  /** Name of the matching entry in recommendations.ts. */
  recommendedBy?: string;
}

export interface TimelineEntry {
  period: string;
  organization: string;
  organizationLabel?: string;
  role: string;
  mission: string;
  summary: string;
}

export interface Recommendation {
  name: string;
  role: string;
  profileUrl: string;
  date: Localized<string>;
  quote: string[];
  /** Short verbatim extract shown on the page; the full quote stays in llms.txt. */
  excerpt?: string[];
}

export interface EducationEntry {
  period: string;
  institution: string;
  program: string;
  location: string;
}
