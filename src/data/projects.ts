import type { Project } from "./types";

export const projects: Project[] = [
  {
    name: "OpenLakeForge",
    label: "Lakehouse platform · beta",
    logo: "/logos/openlakeforge.svg",
    description:
      "An open-source lakehouse that runs in your own infrastructure, for data teams that have to keep their data in-house.",
    url: "https://openlakeforge.dev",
    linkLabel: "Visit openlakeforge.dev",
    stack: ["Iceberg", "Trino", "dlt", "dbt", "Dagster", "Kubernetes"],
    command: "olf init && olf infra deploy",
    highlights: [
      "dlt, Floe and dbt on Trino over Iceberg, orchestrated by Dagster, tested as one platform.",
      "Runs locally, on Scaleway, OVHcloud or your own K3s cluster; AWS and Azure in preview.",
    ],
  },
  {
    name: "Floe",
    label: "Data contract runtime",
    logo: "/logos/floe.png",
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
