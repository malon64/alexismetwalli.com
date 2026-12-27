import type { Localized } from "../i18n";

const en = {
  ogLocale: "en_GB",
  siteTitle: "Alexis Metwalli — Freelance Data Platform Engineer",
  newTab: "(opens in a new tab)",
  newTabLinkedIn: "(opens LinkedIn in a new tab)",
  skipToContent: "Skip to content",
  header: {
    backToTop: "Back to top",
    mainNavigation: "Main navigation",
    mobileNavigation: "Mobile navigation",
    openNavigation: "Open navigation",
    menu: "Menu",
    switchTheme: "Switch theme",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
    otherLanguage: "Version française",
  },
  hero: {
    tagline: "Data · Platform · Cloud",
    experience:
      "Almost four years in data engineering, mostly as a consultant for Safran, Sonepar, Chanel and Audemars Piguet. Freelance since September 2026.",
    technologies: "Core technologies",
    contact: "Get in touch",
    projects: "View my projects",
    portraitAlt: "Portrait of Alexis Metwalli",
    workMode: "Work in hybrid / remote",
    scroll: "Scroll to explore",
    scrollLabel: "Go to the About section",
  },
  about: {
    title: "About",
    heading: ["One person for the whole chain,", "from need to production."],
    paragraphs: [
      "I can sit with the business to understand the need, design the data model, write the pipelines, and set up the infrastructure they run on. Nothing gets lost between the analyst, the engineer and the ops team.",
      "It also means I make technical choices knowing who will use the data and who will run the platform.",
    ],
    chainLabel: "End-to-end delivery capabilities",
    chain: [
      { title: "Understand", text: "Find out which decision the data has to support." },
      { title: "Model", text: "Data models and contracts that match how the business works." },
      { title: "Transform", text: "Tested pipelines that the next person can maintain." },
      { title: "Operate", text: "Compute, storage, deployment and monitoring." },
    ],
  },
  expertise: {
    title: "Expertise",
    capabilities: "What I do",
    tools: "Tools",
  },
  work: {
    title: "Selected work",
    heading: ["Recent", "missions."],
    technologies: "Technologies used",
  },
  openSource: {
    title: "Open Source",
    heading: ["Open-source", "side projects."],
    intro: "Two tools I’m building around problems I keep running into on client platforms.",
    contributions: "CONTRIBUTIONS",
  },
  recommendations: {
    title: "Recommendations",
    heading: ["In their own", "words."],
    note: "",
    all: "View all recommendations on LinkedIn",
  },
  experience: {
    title: "Experience",
    heading: "Professional experience",
    consulting: "Consulting firm",
    education: "EDUCATION",
    educationHeading: "Academic background",
    certifications: "CERTIFICATIONS",
  },
  contact: {
    title: "Contact",
    lead: "Need a data engineer for a project or a migration?",
    heading: ["Let’s", "talk."],
  },
  footer: { socialLinks: "Social links", builtWith: "Built with Astro." },
};

const fr: typeof en = {
  ogLocale: "fr_FR",
  siteTitle: "Alexis Metwalli — Data Platform Engineer freelance à Paris",
  newTab: "(nouvel onglet)",
  newTabLinkedIn: "(ouvre LinkedIn dans un nouvel onglet)",
  skipToContent: "Aller au contenu",
  header: {
    backToTop: "Retour en haut de page",
    mainNavigation: "Navigation principale",
    mobileNavigation: "Navigation mobile",
    openNavigation: "Ouvrir la navigation",
    menu: "Menu",
    switchTheme: "Changer de thème",
    switchToLight: "Passer en mode clair",
    switchToDark: "Passer en mode sombre",
    otherLanguage: "English version",
  },
  hero: {
    tagline: "Data · Plateforme · Cloud",
    experience:
      "Presque quatre ans de data engineering, surtout en conseil pour Safran, Sonepar, Chanel et Audemars Piguet. Freelance depuis septembre 2026.",
    technologies: "Technologies principales",
    contact: "Me contacter",
    projects: "Voir mes projets",
    portraitAlt: "Portrait d’Alexis Metwalli",
    workMode: "Hybride / télétravail",
    scroll: "Faire défiler",
    scrollLabel: "Aller à la section À propos",
  },
  about: {
    title: "À propos",
    heading: ["Une seule personne sur toute la chaîne,", "du besoin à la production."],
    paragraphs: [
      "Je peux échanger avec le métier pour comprendre le besoin, concevoir le modèle de données, écrire les pipelines et mettre en place l’infrastructure qui les fait tourner. Rien ne se perd entre l’analyste, l’ingénieur et les ops.",
      "Je fais aussi mes choix techniques en sachant qui utilisera la donnée et qui exploitera la plateforme.",
    ],
    chainLabel: "Étapes couvertes de bout en bout",
    chain: [
      { title: "Comprendre", text: "Identifier la décision que la donnée doit éclairer." },
      { title: "Modéliser", text: "Des modèles et des contrats de données fidèles au métier." },
      {
        title: "Transformer",
        text: "Des pipelines testés, que la personne suivante peut maintenir.",
      },
      { title: "Exploiter", text: "Calcul, stockage, déploiement et supervision." },
    ],
  },
  expertise: {
    title: "Expertise",
    capabilities: "Ce que je fais",
    tools: "Outils",
  },
  work: {
    title: "Missions",
    heading: ["Missions", "récentes."],
    technologies: "Technologies utilisées",
  },
  openSource: {
    title: "Open source",
    heading: ["Projets personnels", "open source."],
    intro:
      "Deux outils que je développe autour de problèmes que je retrouve souvent sur les plateformes de mes clients.",
    contributions: "CONTRIBUTIONS",
  },
  recommendations: {
    title: "Recommandations",
    heading: ["Ce qu’ils", "en disent."],
    note: "Citations LinkedIn, en version originale.",
    all: "Voir toutes les recommandations sur LinkedIn",
  },
  experience: {
    title: "Parcours",
    heading: "Expérience professionnelle",
    consulting: "Cabinet de conseil",
    education: "FORMATION",
    educationHeading: "Parcours académique",
    certifications: "CERTIFICATIONS",
  },
  contact: {
    title: "Contact",
    lead: "Besoin d’un data engineer pour un projet ou une migration\u00a0?",
    heading: ["On en", "parle\u00a0?"],
  },
  footer: { socialLinks: "Réseaux", builtWith: "Réalisé avec Astro." },
};

export const ui: Localized<typeof en> = { en, fr };
