import type { Localized } from "../i18n";
import type { ExpertiseArea } from "./types";

export const expertise: Localized<ExpertiseArea[]> = {
  en: [
    {
      index: "01",
      title: "Data Engineering",
      description:
        "I turn business requirements into tested models and pipelines that someone else can still read a year later.",
      capabilities: [
        "Batch and streaming ingestion pipelines",
        "Business data models and transformation layers",
        "Migrating and refactoring legacy SQL",
        "Finding why Spark jobs and models are slow: bottlenecks, skew",
        "Technical and business data-quality checks",
      ],
      methods: ["Apache Spark", "Python", "Scala", "SQL", "dbt", "Trino"],
    },
    {
      index: "02",
      title: "Data Platforms",
      description:
        "The shared tooling around pipelines, so each team stops rebuilding ingestion, orchestration and monitoring on its own.",
      capabilities: [
        "Audits of architecture, code and engineering practices",
        "Lakehouse and Medallion architectures",
        "Reusable patterns for data products and onboarding",
        "Orchestration, lineage, governance and observability",
        "Modernization and migration plans",
      ],
      methods: [
        "Databricks",
        "Delta Lake",
        "Apache Iceberg",
        "Airflow",
        "Dagster",
        "Unity Catalog",
      ],
    },
    {
      index: "03",
      title: "Cloud & Infrastructure",
      description:
        "The compute, storage and deployment setup that takes a data workload from prototype to production.",
      capabilities: [
        "Cloud infrastructure for data workloads",
        "Taking proofs of concept to production",
        "Reusable Infrastructure as Code modules",
        "CI/CD, deployments and environments",
        "Reliability, monitoring and handover",
      ],
      methods: ["AWS", "Microsoft Azure", "Terraform", "Kubernetes", "Helm", "GitHub Actions"],
    },
  ],
  fr: [
    {
      index: "01",
      title: "Data engineering",
      description:
        "Je transforme des besoins métier en modèles et en pipelines testés, que quelqu’un d’autre pourra encore lire dans un an.",
      capabilities: [
        "Pipelines d’ingestion batch et streaming",
        "Modèles de données métier et couches de transformation",
        "Migration et refonte de SQL existant",
        "Diagnostic des jobs Spark et des modèles lents\u00a0: goulots d’étranglement, skew",
        "Contrôles de qualité techniques et métier",
      ],
      methods: ["Apache Spark", "Python", "Scala", "SQL", "dbt", "Trino"],
    },
    {
      index: "02",
      title: "Plateformes data",
      description:
        "L’outillage commun autour des pipelines, pour que chaque équipe arrête de refaire l’ingestion, l’orchestration et la supervision dans son coin.",
      capabilities: [
        "Audits d’architecture, de code et de pratiques d’ingénierie",
        "Architectures lakehouse et Medallion",
        "Modèles réutilisables pour les data products et l’onboarding",
        "Orchestration, lineage, gouvernance et observabilité",
        "Plans de modernisation et de migration",
      ],
      methods: [
        "Databricks",
        "Delta Lake",
        "Apache Iceberg",
        "Airflow",
        "Dagster",
        "Unity Catalog",
      ],
    },
    {
      index: "03",
      title: "Cloud et infrastructure",
      description:
        "Le calcul, le stockage et le déploiement qui font passer un traitement data du prototype à la production.",
      capabilities: [
        "Infrastructure cloud pour les traitements data",
        "Passage de preuves de concept en production",
        "Modules d’Infrastructure as Code réutilisables",
        "CI/CD, déploiements et environnements",
        "Fiabilité, supervision et passation",
      ],
      methods: ["AWS", "Microsoft Azure", "Terraform", "Kubernetes", "Helm", "GitHub Actions"],
    },
  ],
};

export const certifications = [
  "AWS Certified Data Engineer – Associate",
  "AWS Certified Solutions Architect – Associate",
  "Databricks Certified Data Engineer Professional",
  "Databricks Certified Data Engineer Associate",
  "Databricks Certified Associate Developer for Apache Spark",
  "HashiCorp Certified: Terraform Associate",
  "Microsoft Certified: Azure Fundamentals",
];
