import type { EducationEntry, TimelineEntry } from "./types";

export const timeline: TimelineEntry[] = [
  {
    period: "Sep 2026 – Present",
    organization: "Freelance",
    organizationLabel: "Independent",
    role: "Data Platform Engineer",
    mission: "Redion",
    summary:
      "Building and running AWS ingestion pipelines for domains of 200–300 tables. Cut selected pipelines from 4 h to 1 h.",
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
    summary: "Prepared a GCP-to-AWS migration and built a reusable dbt and Dagster ETL framework.",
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
];

export const education: EducationEntry[] = [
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
];
