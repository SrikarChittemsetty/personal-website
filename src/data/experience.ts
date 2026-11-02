export type Experience = {
  company: string;
  role: string;
  /** Employment type, shown next to the dates. Mirrors LinkedIn's separate field. */
  type?: "Internship" | "Part-time" | "Full-time" | "Contract";
  location: string;
  /** One line on what the work was, shown under the role. */
  summary?: string;
  start: string;
  end: string;
  href: string;
  logo: string;
};

export const experience: Experience[] = [
  {
    company: "ForkLaunch",
    role: "Founding Software Engineer Intern, Infrastructure & Platform",
    type: "Internship",
    location: "San Francisco, CA",
    summary:
      "Owned observability and alerting in production. Merged 51 pull requests and 43,000 lines in the first three months, from the alerting pipeline and a Rust CLI to the monitoring dashboard.",
    start: "Jun 2026",
    end: "Present",
    href: "https://forklaunch.com",
    logo: "/experience/forklaunch.svg",
  },
  {
    company: "University of Chicago, Khomtchouk & Grossman Labs",
    role: "Research Software Engineer",
    type: "Part-time",
    location: "Chicago, IL / Remote",
    summary:
      "Automated the lab's batch data pipeline in R as jobs on a shared Slurm cluster, caught silent data corruption from mismatched field IDs between upstream sources, and ported the pipeline to NIH's All of Us biobank, validating 9 datasets across 500k+ records.",
    start: "Oct 2025",
    end: "Jan 2026",
    href: "https://www.uchicago.edu",
    logo: "/experience/uchicago.svg",
  },
];
