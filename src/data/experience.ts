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
    role: "Software Engineering Intern, Flight Software (Maps & Routing)",
    type: "Internship",
    location: "San Francisco Bay Area",
    summary: "Incoming. Path planning and routing for autonomous delivery aircraft.",
    start: "Jan 2027",
    end: "May 2027",
    href: "https://www.zipline.com",
    logo: "/experience/zipline.svg",
    logoBg: "#643AED",
  },
  {
    company: "ForkLaunch",
    role: "Member of Technical Staff, Intern",
    type: "Part-time",
    location: "San Francisco Bay Area",
    summary: "Closed SOC 2 security gaps and built settings an AI agent can fill in without seeing the secrets.",
    start: "Sep 2026",
    end: "Present",
    earlierRoles: [
      {
        role: "Software Engineering Intern, Infrastructure and Platform",
        type: "Internship",
        location: "San Francisco Bay Area",
        start: "Jun 2026",
        end: "Sep 2026",
        summary: "Owned monitoring and ecommerce end to end. 51 merged pull requests in the first 3 months.",
      },
    ],
    href: "https://forklaunch.com",
    logo: "/experience/forklaunch.svg",
  },
  {
    company: "University of Chicago",
    role: "Research Software Engineering Intern",
    type: "Internship",
    location: "Chicago, IL",
    summary: "Repaired a genetics data pipeline and moved it to NIH's All of Us, covering 500k+ participants.",
    start: "Oct 2025",
    end: "Jan 2026",
    href: "https://www.uchicago.edu",
    logo: "/experience/uchicago.svg",
    logoBg: "#800000",
  },
];
