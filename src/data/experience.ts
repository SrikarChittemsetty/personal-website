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
  /** Tile color behind the logo; defaults to black. */
  logoBg?: string;
  /** Earlier roles at the same company, newest first; shown under the current role. */
  earlierRoles?: { role: string; type?: Experience["type"]; location: string; start: string; end: string }[];
};

export const experience: Experience[] = [
  {
    company: "Zipline",
    role: "Incoming Software Engineer, Maps & Routing",
    type: "Internship",
    location: "San Francisco Bay Area",
    start: "Jan 2027",
    end: "May 2027",
    href: "https://www.zipline.com",
    logo: "/experience/zipline.svg",
    logoBg: "#5B3DF5",
  },
  {
    company: "ForkLaunch",
    role: "Member of Technical Staff",
    type: "Internship",
    location: "San Francisco Bay Area (Remote)",
    summary:
      "Owned two platform modules end to end: observability, from the alerting pipeline and a Rust CLI to the monitoring dashboard, and ecommerce, from catalog through checkout with Stripe and PayPal. Merged 51 pull requests and 43,000 lines in the first three months, and kept shipping part-time through the school year.",
    start: "Sep 2026",
    end: "Present",
    earlierRoles: [
      {
        role: "Software Engineer, Infrastructure & Platform",
        type: "Internship",
        location: "San Francisco Bay Area",
        start: "Jun 2026",
        end: "Sep 2026",
      },
    ],
    href: "https://forklaunch.com",
    logo: "/experience/forklaunch.svg",
  },
  {
    company: "University of Chicago, Khomtchouk & Grossman Labs",
    role: "Research Software Engineering Intern",
    type: "Internship",
    location: "Chicago, IL (Remote)",
    summary:
      "Automated the lab's batch data pipeline in R as jobs on a shared Slurm cluster, caught silent data corruption from mismatched field IDs between upstream sources, and ported the pipeline to NIH's All of Us biobank, validating 9 datasets across 500k+ records.",
    start: "Oct 2025",
    end: "Jan 2026",
    href: "https://www.uchicago.edu",
    logo: "/experience/uchicago.svg",
    logoBg: "#800000",
  },
];
