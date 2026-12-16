export type Project = {
  icon: string;
  name: string;
  description: string;
  href: string;
  year: string;
  image: string;
  tags: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    icon: "🧪",
    name: "Selfbench",
    description: "Checks if a coding agent actually finished. It said done 30 times. 10 weren't.",
    href: "https://github.com/SrikarChittemsetty/selfbench",
    year: "2026",
    image: "/projects/selfbench.svg",
    tags: ["Python", "AI Agents", "Evals", "Hidden Tests"],
    featured: true,
  },
  {
    icon: "🔁",
    name: "Process Pair",
    description: "A 1985 fault-tolerance idea, rebuilt on my laptop and killed 420 times.",
    href: "https://github.com/SrikarChittemsetty/process-pair",
    year: "2026",
    image: "/projects/process-pair.svg",
    tags: ["Python", "TCP", "Fault Tolerance", "Distributed Systems"],
    featured: true,
  },
  {
    icon: "⚓",
    name: "Hapax",
    description: "A task store for AI agents. Crashed it 500 times, zero double charges.",
    href: "https://github.com/SrikarChittemsetty/hapax",
    year: "2026",
    image: "/projects/hapax.svg",
    tags: ["Python", "Go", "PostgreSQL", "Distributed Systems", "OpenTelemetry"],
    featured: true,
  },
  {
    icon: "⚖️",
    name: "Aporia",
    description: "Philosophy search that knows who's arguing for and who's arguing against.",
    href: "https://github.com/SrikarChittemsetty/aporia",
    year: "2026",
    image: "/projects/aporia.svg",
    tags: ["Python", "FastAPI", "Next.js", "TypeScript", "Vector Search"],
    featured: true,
  },
  {
    icon: "🧯",
    name: "Peras",
    description: "A metrics pipeline that stays up when the data blows up.",
    href: "https://github.com/SrikarChittemsetty/peras",
    year: "2026",
    image: "/projects/peras.svg",
    tags: ["Go", "gRPC", "OpenTelemetry", "Kubernetes", "Observability"],
    featured: true,
  },
];
