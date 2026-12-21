import type { CaseStudy } from "./types";

export const selectedWork: CaseStudy[] = [
  {
    client: "Redion",
    context: "AWS ingestion platform · freelance mission · Sep – Dec 2026",
    summary:
      "I built and ran the AWS ingestion pipelines for business domains of 200 to 300 tables each, splitting my time between production support and new development.",
    details: [
      "Ingestion workflows on Glue, DMS, S3, Step Functions, Lambda and Redshift",
      "Moved legacy pipelines onto one standard, reusable ingestion pattern",
      "Reworked how Glue jobs are triggered, which cut runtime and compute on selected pipelines",
    ],
    stack: ["AWS Glue", "DMS", "Redshift", "Step Functions", "Lambda", "S3"],
    proofs: [
      { value: "4 h → 1 h", label: "Selected pipelines (Glue trigger rework)", featured: true },
      { value: "200–300", label: "Tables per business domain" },
    ],
  },
  {
    client: "Sonepar",
    context: "Azure Databricks · enterprise data platform",
    summary:
      "Technical lead on a five-year-old Azure Databricks platform that feeds a unified data layer.",
    details: [
      "Took over a platform built over five years in one month",
      "Integrated 100+ domain data products",
      "Built technical and business data-quality checks",
      "Worked on the migration plan to Microsoft Fabric",
    ],
    stack: ["Azure Databricks", "Spark", "Python", "SQL", "Microsoft Fabric"],
    proofs: [
      { value: "50 → 10 min", label: "Critical Spark pipeline", featured: true },
      { value: "100+", label: "Domain data products integrated" },
      { value: "1 month", label: "To take over a 5-year-old platform" },
    ],
  },
  {
    client: "Audemars Piguet",
    context: "Talend → Databricks · Talend SQL → dbt",
    summary:
      "Moved the platform from Talend to Databricks and rewrote the legacy Talend jobs as dbt models.",
    details: [
      "Moved infrastructure and data flows from Talend to Databricks",
      "Reverse-engineered undocumented Talend SQL and rebuilt it in dbt on Databricks",
      "Cut one job from 40 minutes to 2 by splitting a long query into CTEs, in line with similar models",
      "Kept business outputs identical while moving to a Bronze / Silver / Gold layout",
    ],
    stack: ["Databricks", "dbt", "Spark SQL", "Fivetran", "Medallion"],
    proofs: [{ value: "40 → 2 min", label: "Legacy job runtime", featured: true }],
  },
  {
    client: "Safran",
    context: "AWS ETL industrialization",
    summary:
      "Took a pandas script that processed a single CSV and turned it into a production ETL on AWS Glue and Spark, in four months.",
    details: [
      "Rewrote the pandas prototype in PySpark to run distributed on AWS Glue",
      "Set up the cloud infrastructure with Terraform",
      "Added orchestration and data-quality checks so it could run in production",
    ],
    stack: ["AWS Glue", "PySpark", "Python", "Terraform"],
    proofs: [{ value: "4 months", label: "From proof of concept to production", featured: true }],
  },
];
