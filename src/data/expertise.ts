import type { ExpertiseArea } from "./types";

export const expertise: ExpertiseArea[] = [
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
    methods: ["Databricks", "Delta Lake", "Apache Iceberg", "Airflow", "Dagster", "Unity Catalog"],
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
];

export const certifications = [
  "AWS Certified Data Engineer – Associate",
  "AWS Certified Solutions Architect – Associate",
  "Databricks Certified Data Engineer Professional",
  "Databricks Certified Data Engineer Associate",
  "Databricks Certified Associate Developer for Apache Spark",
  "HashiCorp Certified: Terraform Associate",
  "Microsoft Certified: Azure Fundamentals",
];
