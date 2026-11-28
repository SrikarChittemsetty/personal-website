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
    role: "Software Engineer, Flight Software (Maps & Routing)",
    type: "Internship",
    location: "San Francisco Bay Area",
    summary:
      "Incoming Spring 2027. Joining the Maps & Routing team behind the path planning service that generates the routes for Zipline's 140M+ autonomous miles.",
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
    summary:
      "Leading the technical work for ForkLaunch's SOC 2 security audit and building the AI settings system I designed, now improving the AI-powered code report card. Over the summer, built ForkLaunch's production monitoring from scratch and owned it end to end, built the online store module (catalog, cart, checkout, payments), designed how AI agents manage an app's settings, and fixed production crashes.",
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
    company: "University of Chicago",
    role: "Research Software Engineer",
    type: "Internship",
    location: "Chicago, IL",
    summary: "Built and validated a large-scale data pipeline across 500k+ records.",
    start: "Oct 2025",
    end: "Jan 2026",
    href: "https://www.uchicago.edu",
    logo: "/experience/uchicago.svg",
    logoBg: "#800000",
  },
];
