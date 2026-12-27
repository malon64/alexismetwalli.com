import type { Localized } from "../i18n";
import type { CaseStudy } from "./types";

export const selectedWork: Localized<CaseStudy[]> = {
  en: [
    {
      slug: "aws-glue-ingestion-redion",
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
      period: "Sep – Dec 2026",
      role: "Data Platform Engineer",
      through: "Freelance",
      page: {
        title: "AWS Glue ingestion: selected pipelines from 4 hours to 1",
        description:
          "Case study: AWS ingestion pipelines for Redion on Glue, DMS, Step Functions and Redshift, with selected pipelines cut from 4 hours to 1.",
        sections: [
          {
            heading: "The context",
            paragraphs: [
              "Redion ingests data into AWS for business domains of 200 to 300 tables each. I worked on that ingestion platform as a freelancer from September to December 2026, splitting my time between production support and new development.",
            ],
          },
          {
            heading: "What I did",
            paragraphs: [
              "I built and ran ingestion workflows on AWS Glue, DMS, S3, Step Functions, Lambda and Redshift.",
              "I also moved legacy pipelines onto one standard, reusable ingestion pattern, and reworked how the Glue jobs are triggered.",
            ],
          },
          {
            heading: "The result",
            paragraphs: [
              "With the new triggers, selected pipelines went from 4 hours to 1, and they need less compute.",
            ],
          },
        ],
      },
      recommendedBy: "Habib Hanid",
    },
    {
      slug: "azure-databricks-platform-sonepar",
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
      period: "Jan – Dec 2025",
      role: "Data Engineer / Databricks, technical lead",
      through: "Onepoint",
      page: {
        title: "Taking over an Azure Databricks platform with 100+ data products",
        description:
          "Case study: technical lead on Sonepar’s Azure Databricks platform. Takeover in one month, 100+ data products, a critical Spark pipeline cut from 50 to 10 minutes.",
        sections: [
          {
            heading: "The context",
            paragraphs: [
              "Sonepar’s Azure Databricks platform had been built over five years and feeds a unified data layer. I worked on it from January to December 2025, through Onepoint.",
            ],
          },
          {
            heading: "What I did",
            paragraphs: [
              "I took the platform over in one month and acted as its technical lead. I integrated more than 100 domain data products and built technical and business data-quality checks.",
              "I also worked on the plan to migrate the platform to Microsoft Fabric.",
            ],
          },
          {
            heading: "The result",
            paragraphs: ["A critical Spark pipeline went from 50 minutes to 10."],
          },
        ],
      },
      recommendedBy: "Dian Kang",
    },
    {
      slug: "talend-to-databricks-dbt-audemars-piguet",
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
      period: "Feb – Jun 2026",
      role: "Data Engineer",
      through: "Onepoint",
      page: {
        title: "Migrating from Talend to Databricks and dbt",
        description:
          "Case study: moving Audemars Piguet from Talend to Databricks and dbt with identical business outputs, and one legacy job cut from 40 minutes to 2.",
        sections: [
          {
            heading: "The context",
            paragraphs: [
              "Audemars Piguet was moving its data platform from Talend to Databricks, and some of the logic lived in undocumented Talend SQL. I worked on the migration from February to June 2026, through Onepoint.",
            ],
          },
          {
            heading: "What I did",
            paragraphs: [
              "I moved the infrastructure and the data flows to Databricks, then rewrote the legacy Talend jobs as dbt models. Where the SQL was undocumented, I reverse-engineered it before rebuilding it in dbt.",
              "The migration also introduced a Bronze / Silver / Gold layout, with business outputs kept identical.",
            ],
          },
          {
            heading: "The result",
            paragraphs: [
              "One legacy job went from 40 minutes to 2. I split its long query into structured CTEs, which brought it in line with comparable models that run in 1 to 2 minutes.",
            ],
          },
        ],
      },
    },
  ],
  fr: [
    {
      slug: "aws-glue-ingestion-redion",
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
      period: "Sept. – déc. 2026",
      role: "Data Platform Engineer",
      through: "Freelance",
      page: {
        title: "Ingestion AWS Glue\u00a0: certains pipelines passés de 4 heures à 1",
        description:
          "Étude de cas\u00a0: pipelines d’ingestion AWS pour Redion sur Glue, DMS, Step Functions et Redshift, dont certains sont passés de 4 heures à 1.",
        sections: [
          {
            heading: "Le contexte",
            paragraphs: [
              "Redion ingère ses données dans AWS pour des domaines métier de 200 à 300 tables chacun. J’ai travaillé sur cette plateforme d’ingestion en freelance de septembre à décembre 2026, entre support de production et nouveaux développements.",
            ],
          },
          {
            heading: "Ce que j’ai fait",
            paragraphs: [
              "J’ai construit et exploité des workflows d’ingestion sur AWS Glue, DMS, S3, Step Functions, Lambda et Redshift.",
              "J’ai aussi migré d’anciens pipelines vers un modèle d’ingestion standard et réutilisable, et revu la façon de déclencher les jobs Glue.",
            ],
          },
          {
            heading: "Le résultat",
            paragraphs: [
              "Avec les nouveaux déclencheurs, certains pipelines sont passés de 4 heures à 1, avec moins de calcul.",
            ],
          },
        ],
      },
      recommendedBy: "Habib Hanid",
    },
    {
      slug: "azure-databricks-platform-sonepar",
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
      period: "Janv. – déc. 2025",
      role: "Data Engineer / Databricks, lead technique",
      through: "Onepoint",
      page: {
        title: "Reprise d’une plateforme Azure Databricks de plus de 100 data products",
        description:
          "Étude de cas\u00a0: lead technique sur la plateforme Azure Databricks de Sonepar. Reprise en un mois, plus de 100 data products, un pipeline Spark critique passé de 50 à 10 minutes.",
        sections: [
          {
            heading: "Le contexte",
            paragraphs: [
              "La plateforme Azure Databricks de Sonepar a été construite sur cinq ans et alimente une couche de données unifiée. J’y ai travaillé de janvier à décembre 2025, via Onepoint.",
            ],
          },
          {
            heading: "Ce que j’ai fait",
            paragraphs: [
              "J’ai repris la plateforme en un mois et j’en ai été le lead technique. J’ai intégré plus de 100 data products métier et mis en place des contrôles de qualité techniques et métier.",
              "J’ai aussi travaillé sur le plan de migration vers Microsoft Fabric.",
            ],
          },
          {
            heading: "Le résultat",
            paragraphs: ["Un pipeline Spark critique est passé de 50 minutes à 10."],
          },
        ],
      },
      recommendedBy: "Dian Kang",
    },
    {
      slug: "talend-to-databricks-dbt-audemars-piguet",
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
      period: "Févr. – juin 2026",
      role: "Data Engineer",
      through: "Onepoint",
      page: {
        title: "Migration de Talend vers Databricks et dbt",
        description:
          "Étude de cas\u00a0: migration d’Audemars Piguet de Talend vers Databricks et dbt à résultats métier identiques, avec un ancien job passé de 40 minutes à 2.",
        sections: [
          {
            heading: "Le contexte",
            paragraphs: [
              "Audemars Piguet migrait sa plateforme data de Talend vers Databricks, et une partie de la logique se trouvait dans du SQL Talend non documenté. J’ai travaillé sur cette migration de février à juin 2026, via Onepoint.",
            ],
          },
          {
            heading: "Ce que j’ai fait",
            paragraphs: [
              "J’ai migré l’infrastructure et les flux de données vers Databricks, puis réécrit les anciens jobs Talend en modèles dbt. Quand le SQL n’était pas documenté, j’en ai fait la rétro-ingénierie avant de le reconstruire en dbt.",
              "La migration a aussi introduit une organisation Bronze / Silver / Gold, à résultats métier identiques.",
            ],
          },
          {
            heading: "Le résultat",
            paragraphs: [
              "Un ancien job est passé de 40 minutes à 2. J’ai découpé sa longue requête en CTE structurées, ce qui l’a ramené au niveau des modèles comparables, qui tournent en 1 à 2 minutes.",
            ],
          },
        ],
      },
    },
  ],
};
