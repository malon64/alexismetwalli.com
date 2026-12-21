import type { Project } from "./types";

export const projects: Project[] = [
  {
    name: "OpenLakeForge",
    label: "Lakehouse platform",
    description:
      "A self-hosted lakehouse platform for small data teams. It runs locally, on AWS or on Azure.",
    url: "https://openlakeforge.dev",
    linkLabel: "Visit openlakeforge.dev",
    stack: ["Iceberg", "Trino", "dbt", "Dagster", "Terraform", "Helm"],
    command: "olf deploy --provider local",
    highlights: [
      "Orchestration, observability, governance and metadata in one modular stack.",
      "The same Terraform and Helm setup for every environment.",
    ],
  },
  {
    name: "Floe",
    label: "Data contract runtime",
    description:
      "A data contract runtime in Python, built on Polars. It checks incoming files against a YAML contract before they reach the trusted layer.",
    url: "https://github.com/OpenLakeForge/floe",
    linkLabel: "View on GitHub",
    stack: ["Python", "Polars", "Arrow", "Iceberg", "Delta Lake"],
    command: "floe run -c config.yml",
    highlights: [
      "Accepted rows go to Parquet, Iceberg or Delta Lake; rejected rows go to quarantine with a run report.",
      "A lightweight gate behind extract/load tools like dlt or Airbyte.",
    ],
  },
];

export const contributions = [
  { name: "Apache Superset", href: "https://github.com/apache/superset" },
  { name: "OpenMetadata", href: "https://github.com/open-metadata/OpenMetadata" },
];
