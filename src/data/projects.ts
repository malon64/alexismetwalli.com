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
      "A data contract runtime written in Rust with Polars. It checks incoming data against a contract before it reaches the trusted layer.",
    url: "https://github.com/OpenLakeForge/floe",
    linkLabel: "View on GitHub",
    stack: ["Rust", "Polars", "Arrow", "Data Contracts"],
    command: "floe run -c config.yml",
    highlights: [
      "Schema checks and data contracts on incoming files.",
      "Built to plug into an existing lakehouse.",
    ],
  },
];

export const contributions = [
  { name: "Apache Superset", href: "https://github.com/apache/superset" },
  { name: "OpenMetadata", href: "https://github.com/open-metadata/OpenMetadata" },
];
