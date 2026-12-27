import type { Localized } from "../i18n";
import type { EducationEntry, TimelineEntry } from "./types";

export const timeline: Localized<TimelineEntry[]> = {
  en: [
    {
      period: "Sep – Dec 2026",
      organization: "Freelance",
      organizationLabel: "Independent",
      role: "Data Platform Engineer",
      mission: "Redion",
      summary:
        "Built and ran AWS ingestion pipelines for domains of 200–300 tables. Cut selected pipelines from 4 h to 1 h.",
    },
    {
      period: "Jul 2026",
      organization: "Onepoint",
      role: "Data Platform Engineer",
      mission: "Arkose",
      summary: "Audited the data platform and wrote a prioritized list of improvements.",
    },
    {
      period: "Feb – Jun 2026",
      organization: "Onepoint",
      role: "Data Engineer",
      mission: "Audemars Piguet",
      summary: "Migrated legacy Talend jobs to dbt on Databricks with identical business outputs.",
    },
    {
      period: "Jan – Dec 2025",
      organization: "Onepoint",
      role: "Data Engineer / Databricks",
      mission: "Sonepar",
      summary:
        "Technical lead on a large Azure Databricks platform: performance, data quality, data products.",
    },
    {
      period: "Oct 2024 – Jan 2025",
      organization: "Onepoint",
      role: "AWS Data Engineer & DevOps",
      mission: "Safran",
      summary:
        "Turned a pandas proof of concept into a production AWS Glue and Spark ETL in four months.",
    },
    {
      period: "Apr – Oct 2024",
      organization: "Devoteam A Cloud",
      role: "Big Data Engineer",
      mission: "Brut",
      summary:
        "Prepared a GCP-to-AWS migration and built a reusable dbt and Dagster ETL framework.",
    },
    {
      period: "Sep 2023 – Apr 2024",
      organization: "Onepoint",
      role: "Data Engineer",
      mission: "Safran",
      summary:
        "Built backend services, ingestion workflows, and Terraform infrastructure for a maintenance platform.",
    },
    {
      period: "Feb – Aug 2023",
      organization: "Onepoint",
      role: "Data Engineer Intern",
      mission: "Chanel",
      summary:
        "Built reusable Scala and Spark ingestion components for real-time lakehouse workloads.",
    },
  ],
  fr: [
    {
      period: "Sept. – déc. 2026",
      organization: "Freelance",
      organizationLabel: "Indépendant",
      role: "Data Platform Engineer",
      mission: "Redion",
      summary:
        "Construction et exploitation de pipelines d’ingestion AWS pour des domaines de 200 à 300 tables. Certains pipelines passés de 4 h à 1 h.",
    },
    {
      period: "Juil. 2026",
      organization: "Onepoint",
      role: "Data Platform Engineer",
      mission: "Arkose",
      summary: "Audit de la plateforme data et liste priorisée d’améliorations.",
    },
    {
      period: "Févr. – juin 2026",
      organization: "Onepoint",
      role: "Data Engineer",
      mission: "Audemars Piguet",
      summary:
        "Migration d’anciens jobs Talend vers dbt sur Databricks, à résultats métier identiques.",
    },
    {
      period: "Janv. – déc. 2025",
      organization: "Onepoint",
      role: "Data Engineer / Databricks",
      mission: "Sonepar",
      summary:
        "Lead technique sur une grande plateforme Azure Databricks\u00a0: performance, qualité des données, data products.",
    },
    {
      period: "Oct. 2024 – janv. 2025",
      organization: "Onepoint",
      role: "AWS Data Engineer & DevOps",
      mission: "Safran",
      summary:
        "Passage en quatre mois d’une preuve de concept pandas à un ETL de production sur AWS Glue et Spark.",
    },
    {
      period: "Avr. – oct. 2024",
      organization: "Devoteam A Cloud",
      role: "Big Data Engineer",
      mission: "Brut",
      summary:
        "Préparation d’une migration de GCP vers AWS et création d’un framework ETL réutilisable avec dbt et Dagster.",
    },
    {
      period: "Sept. 2023 – avr. 2024",
      organization: "Onepoint",
      role: "Data Engineer",
      mission: "Safran",
      summary:
        "Services backend, workflows d’ingestion et infrastructure Terraform pour une plateforme de maintenance.",
    },
    {
      period: "Févr. – août 2023",
      organization: "Onepoint",
      role: "Data Engineer (stage)",
      mission: "Chanel",
      summary:
        "Composants d’ingestion réutilisables en Scala et Spark pour des traitements lakehouse temps réel.",
    },
  ],
};

export const education: Localized<EducationEntry[]> = {
  en: [
    {
      period: "2018 – 2023",
      institution: "INSA Lyon",
      program: "Engineering Degree / MSc in Computer Science",
      location: "Lyon, France",
    },
    {
      period: "2022",
      institution: "DGIST",
      program: "Exchange Program · AI & Deep Learning",
      location: "Daegu, South Korea",
    },
  ],
  fr: [
    {
      period: "2018 – 2023",
      institution: "INSA Lyon",
      program: "Diplôme d’ingénieur en informatique",
      location: "Lyon, France",
    },
    {
      period: "2022",
      institution: "DGIST",
      program: "Programme d’échange · IA et deep learning",
      location: "Daegu, Corée du Sud",
    },
  ],
};
