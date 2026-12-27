import type { Localized } from "../i18n";
import type { Project } from "./types";

export const projects: Localized<Project[]> = {
  en: [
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
  ],
  fr: [
    {
      name: "OpenLakeForge",
      label: "Plateforme lakehouse · bêta",
      logo: "/logos/openlakeforge.svg",
      description:
        "Un lakehouse open source qui tourne dans votre propre infrastructure, pour les équipes data qui doivent garder leurs données en interne.",
      url: "https://openlakeforge.dev",
      linkLabel: "Voir openlakeforge.dev",
      stack: ["Iceberg", "Trino", "dlt", "dbt", "Dagster", "Kubernetes"],
      command: "olf init && olf infra deploy",
      highlights: [
        "dlt, Floe et dbt sur Trino et Iceberg, orchestrés par Dagster et testés comme une seule plateforme.",
        "Fonctionne en local, sur Scaleway, OVHcloud ou votre propre cluster K3s\u00a0; AWS et Azure en préversion.",
      ],
    },
    {
      name: "Floe",
      label: "Moteur de contrats de données",
      logo: "/logos/floe.png",
      description:
        "Un moteur de contrats de données en Python, basé sur Polars. Il vérifie les fichiers entrants par rapport à un contrat YAML avant qu’ils n’atteignent la couche de confiance.",
      url: "https://github.com/OpenLakeForge/floe",
      linkLabel: "Voir sur GitHub",
      stack: ["Python", "Polars", "Arrow", "Iceberg", "Delta Lake"],
      command: "floe run -c config.yml",
      highlights: [
        "Les lignes acceptées vont vers Parquet, Iceberg ou Delta Lake\u00a0; les lignes rejetées partent en quarantaine avec un rapport d’exécution.",
        "Un contrôle léger en aval d’outils d’extraction et de chargement comme dlt ou Airbyte.",
      ],
    },
  ],
};

export const contributions = [
  { name: "Apache Superset", href: "https://github.com/apache/superset" },
  { name: "OpenMetadata", href: "https://github.com/open-metadata/OpenMetadata" },
];
