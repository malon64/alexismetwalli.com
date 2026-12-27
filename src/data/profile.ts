import type { Localized } from "../i18n";
import type { NavLink, SocialLink } from "./types";

const shared = {
  name: "Alexis Metwalli",
  contactEmail: "contact@alexismetwalli.com",
  technologies: ["Databricks", "Apache Spark", "dbt", "AWS / Azure", "Terraform"],
};

export const profile = {
  en: {
    ...shared,
    title: "Freelance Data Platform Engineer",
    description:
      "Freelance Data Platform Engineer in Paris. Databricks, Apache Spark, AWS, Azure, Terraform, and lakehouse architectures.",
    location: "Paris · Remote",
    intro:
      "Freelance data engineer in Paris. I build and fix data platforms on Databricks, AWS and Azure, from the data model down to the infrastructure.",
  },
  fr: {
    ...shared,
    title: "Data Platform Engineer freelance",
    description:
      "Data Platform Engineer freelance à Paris. Databricks, Apache Spark, AWS, Azure, Terraform et architectures lakehouse.",
    location: "Paris · Télétravail",
    intro:
      "Data engineer freelance à Paris. Je construis et je remets en état des plateformes data sur Databricks, AWS et Azure, du modèle de données jusqu’à l’infrastructure.",
  },
} satisfies Localized<unknown>;

export const navLinks: Localized<NavLink[]> = {
  en: [
    { label: "About", href: "#about" },
    { label: "Expertise", href: "#expertise" },
    { label: "Selected work", href: "#references" },
    { label: "Open Source", href: "#open-source" },
    { label: "Recommendations", href: "#recommendations" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  fr: [
    { label: "À propos", href: "#about" },
    { label: "Expertise", href: "#expertise" },
    { label: "Missions", href: "#references" },
    { label: "Open source", href: "#open-source" },
    { label: "Recommandations", href: "#recommendations" },
    { label: "Parcours", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/malon64" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/alexis-metwalli/" },
  { label: "Malt", href: "https://www.malt.fr/profile/alexismetwalli" },
];
