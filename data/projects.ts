export type Project = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  intro: string;
  images: string[];
  techStack: string[];
  features: string[];
  client: string;
  tool: string;
  externalLink?: string;
};

// Centralized project content for both listing and dynamic detail pages.
// Edit this file to add/update portfolio projects without touching UI components.
export const projects: Project[] = [
  {
    slug: "beccas-list",
    title: "Beccas List",
    shortDescription:
      "A polished listing platform designed to help users discover curated services and resources.",
    intro:
      "I led the complete development process, translating the client vision into scalable Bubble workflows and a clean responsive interface.",
    description:
      "Beccas List is a fully responsive directory platform built to streamline discovery and improve conversion through clear user journeys. The product combines curated listings, dynamic filters, secure checkout, and editorial controls for effortless content management.",
    images: ["/projects/beccas-list-1.svg", "/projects/beccas-list-2.svg"],
    techStack: [
      "Bubble.io",
      "Custom CSS",
      "API Integrations",
      "SamCart",
      "Responsive Design"
    ],
    features: [
      "API Integration",
      "Advanced Search Filter",
      "Custom Styling",
      "Secure Payments",
      "Responsive Layout",
      "Client-ready CMS workflows"
    ],
    client: "Becca Eberhart",
    tool: "Bubble.io",
    externalLink: "https://beccaslist.co/"
  },
  {
    slug: "lyna-pay",
    title: "Lyna Pay Payroll Management Site",
    shortDescription:
      "A payroll-focused web app with workflow automation and admin dashboards for HR operations.",
    intro:
      "This project focused on simplifying payroll actions with reliable automation, secure data handling, and role-based views.",
    description:
      "Lyna Pay helps teams process payroll cycles, manage attendance records, and monitor salary reports using a single dashboard experience. The app emphasizes usability, reliability, and speed for admin-heavy workflows.",
    images: ["/projects/lynapay-1.svg", "/projects/lynapay-2.svg"],
    techStack: [
      "Bubble.io",
      "Workflow Automation",
      "REST APIs",
      "Responsive UI"
    ],
    features: [
      "Automated payroll calculations",
      "Role-based dashboards",
      "Employee and attendance management",
      "Audit-friendly reporting",
      "API-connected records sync"
    ],
    client: "Lyna Pay",
    tool: "Bubble.io"
  },
  {
    slug: "venue-hub-my",
    title: "Venue Hub Malaysia",
    shortDescription:
      "A venue booking platform with advanced filtering and lead-focused inquiry flows.",
    intro:
      "I designed the product architecture and user flow to help users quickly compare venues and submit booking requests.",
    description:
      "Venue Hub Malaysia is a conversion-oriented platform that allows users to browse, compare, and shortlist venues through clear filtering and mobile-first layouts. The project balances visual quality with practical booking workflows.",
    images: ["/projects/venuehub-1.svg", "/projects/venuehub-2.svg"],
    techStack: [
      "Bubble.io",
      "No-code/Low-code",
      "Webflow CMS",
      "API Integrations"
    ],
    features: [
      "Smart venue filtering",
      "Interactive inquiry forms",
      "Mobile-first booking journey",
      "Dynamic content sections",
      "Performance-optimized pages"
    ],
    client: "Venue Hub",
    tool: "Bubble.io"
  },
  {
    slug: "buyerfolio",
    title: "Buyerfolio",
    shortDescription:
      "A business operations platform focused on process efficiency, CRM visibility, and workflow control.",
    intro:
      "I collaborated with stakeholders to shape a robust dashboard and smooth internal workflows for fast-moving teams.",
    description:
      "Buyerfolio centralizes day-to-day operational tasks into one organized platform with quick actions, report snapshots, and team-friendly process tracking.",
    images: ["/projects/buyerfolio-1.svg", "/projects/buyerfolio-2.svg"],
    techStack: ["Bubble", "Webflow", "API Integrations", "Low-code"],
    features: [
      "Unified operations dashboard",
      "Automated task routing",
      "Integrated CRM-style pipelines",
      "Custom KPI views"
    ],
    client: "Buyerfolio",
    tool: "Bubble.io"
  }
];

export const homeProjects = projects.slice(0, 3);

export const getProjectBySlug = (slug: string) => {
  return projects.find((project) => project.slug === slug);
};
