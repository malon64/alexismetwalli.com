import type { Localized } from "../i18n";
import type { CaseStudy } from "./types";

export const selectedWork: Localized<CaseStudy[]> = {
  en: [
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
  ],
  fr: [
    {
      client: "Redion",
      context: "Plateforme d’ingestion AWS · mission freelance · sept. – déc. 2026",
      summary:
        "J’ai construit et exploité les pipelines d’ingestion AWS de domaines métier de 200 à 300 tables chacun, entre support de production et nouveaux développements.",
      details: [
        "Workflows d’ingestion sur Glue, DMS, S3, Step Functions, Lambda et Redshift",
        "Migration des anciens pipelines vers un modèle d’ingestion standard et réutilisable",
        "Refonte du déclenchement des jobs Glue, qui a réduit la durée et le calcul nécessaire sur certains pipelines",
      ],
      stack: ["AWS Glue", "DMS", "Redshift", "Step Functions", "Lambda", "S3"],
      proofs: [
        {
          value: "4 h → 1 h",
          label: "Certains pipelines (refonte des déclencheurs Glue)",
          featured: true,
        },
        { value: "200–300", label: "Tables par domaine métier" },
      ],
    },
    {
      client: "Sonepar",
      context: "Azure Databricks · plateforme data d’entreprise",
      summary:
        "Lead technique sur une plateforme Azure Databricks de cinq ans qui alimente une couche de données unifiée.",
      details: [
        "Reprise en un mois d’une plateforme construite sur cinq ans",
        "Intégration de plus de 100 data products métier",
        "Mise en place de contrôles de qualité techniques et métier",
        "Participation au plan de migration vers Microsoft Fabric",
      ],
      stack: ["Azure Databricks", "Spark", "Python", "SQL", "Microsoft Fabric"],
      proofs: [
        { value: "50 → 10 min", label: "Pipeline Spark critique", featured: true },
        { value: "100+", label: "Data products métier intégrés" },
        { value: "1 mois", label: "Pour reprendre une plateforme de 5 ans" },
      ],
    },
    {
      client: "Audemars Piguet",
      context: "Talend → Databricks · SQL Talend → dbt",
      summary:
        "Migration de la plateforme de Talend vers Databricks et réécriture des anciens jobs Talend en modèles dbt.",
      details: [
        "Migration de l’infrastructure et des flux de données de Talend vers Databricks",
        "Rétro-ingénierie de SQL Talend non documenté, reconstruit en dbt sur Databricks",
        "Un job passé de 40 minutes à 2 en découpant une longue requête en CTE, au niveau des modèles comparables",
        "Résultats métier identiques malgré le passage à une organisation Bronze / Silver / Gold",
      ],
      stack: ["Databricks", "dbt", "Spark SQL", "Fivetran", "Medallion"],
      proofs: [{ value: "40 → 2 min", label: "Durée d’un ancien job", featured: true }],
    },
  ],
};
