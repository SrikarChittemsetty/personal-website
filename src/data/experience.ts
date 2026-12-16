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
  earlierRoles?: { role: string; type?: Experience["type"]; location: string; start: string; end: string; summary?: string }[];
};

export const experience: Experience[] = [
  {
    company: "Zipline",
    role: "Software Engineer, Flight Software (Maps & Routing)",
    type: "Internship",
    location: "San Francisco Bay Area",
    summary: "Starting January 2027. Routes for autonomous drones.",
    start: "Nov 2026",
    end: "Present",
    href: "https://www.zipline.com",
    logo: "/experience/zipline.svg",
    logoBg: "#643AED",
  },
  {
    company: "ForkLaunch",
    role: "Member of Technical Staff",
    type: "Internship",
    location: "San Francisco Bay Area",
    summary: "SOC 2, AI settings, and the code report card.",
    start: "Sep 2026",
    end: "Present",
    earlierRoles: [
      {
        role: "Software Engineer, Infrastructure & Platform",
        type: "Internship",
        location: "San Francisco Bay Area",
        start: "Jun 2026",
        end: "Sep 2026",
        summary: "Built the monitoring and the online store module.",
      },
    ],
    href: "https://forklaunch.com",
    logo: "/experience/forklaunch.svg",
  },
  {
    company: "University of Chicago",
    role: "Research Software Engineer",
    type: "Internship",
    location: "Chicago, IL",
    summary: "Data pipeline across 500k+ records.",
    start: "Oct 2025",
    end: "Jan 2026",
    href: "https://www.uchicago.edu",
    logo: "/experience/uchicago.svg",
    logoBg: "#800000",
  },
];
