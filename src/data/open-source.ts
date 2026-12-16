export type OpenSourceContribution = {
  title: string;
  repository: string;
  status: "Merged" | "Open";
  prUrl: string;
};

export const openSourceContributions: OpenSourceContribution[] = [
  {
    title: "Render negative Pod priorities as valid label values",
    repository: "kubernetes-sigs/jobset",
    status: "Merged",
    prUrl: "https://github.com/kubernetes-sigs/jobset/pull/1291",
  },
  {
    title: "Bound decompressed size of gzip request bodies",
    repository: "open-telemetry/opentelemetry-collector-contrib",
    status: "Merged",
    prUrl: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/49948",
  },
  {
    title: "Map the Rate metric intake type in the Datadog exporter",
    repository: "open-telemetry/opentelemetry-collector-contrib",
    status: "Merged",
    prUrl: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/50134",
  },
  {
    title: "Clarify processor ordering relative to batching",
    repository: "open-telemetry/opentelemetry-collector",
    status: "Merged",
    prUrl: "https://github.com/open-telemetry/opentelemetry-collector/pull/15394",
  },
  {
    title: "Add TypeScript SDK quickstart example",
    repository: "microsoft/agent-governance-toolkit",
    status: "Merged",
    prUrl: "https://github.com/microsoft/agent-governance-toolkit/pull/1654",
  },
];
