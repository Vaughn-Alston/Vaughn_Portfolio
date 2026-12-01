// ----- Project data types -----

export type ProjectLink = "demo" | "github" | "figma" | "canva" | "architecture" | "devpost";

type ProjectMedia = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type ProjectVideoDemo = {
  title: string;
  href: string;
  description: string;
  preview?: { src: string; width: number; height: number };
};

export type Project = {
  id: number;
  name: string;
  description?: string;
  media?: ProjectMedia[];
  dates?: { start: string; end?: string };
  stack: string[];
  skills?: string[];
  links: Partial<Record<ProjectLink, string | null>>;
  videoDemos?: ProjectVideoDemo[];
  originalDescription?: string;
  previousHref?: string;
};

// ----- Skills shown on project cards and in the portfolio -----

export function getProjectSkillNames({ stack, skills = [] }: Project) {
  return [...new Set([...stack, ...skills])];
}

// ----- ThatBit -----

export const thatBit: Project = {
  id: 4,
  name: "ThatBit",
  description: "A collaboration workspace for computer science students. The prototype organizes documents and tasks on an interactive project map and answers questions about the workspace using an AI assistant.",
  dates: { start: "2026-08-24" },
  media: [
    {
      src: "/images/ThatBitFirst.mp4",
      alt: "ThatBit app walkthrough",
      width: 1014,
      height: 720,
    },
    {
      src: "/images/ThatBitSecond.svg",
      alt: "ThatBit app screenshot",
      width: 1103,
      height: 1331,
    },
  ],
  stack: ["Expo", "React Native", "TypeScript", "Expo Router", "Python", "FastAPI", "StepFun"],
  skills: ["GitHub Actions", "CI/CD", "Full-Stack Development", "Forward Development", "AI Integration", "AI Engineering"],
  links: {
    github: "https://github.com/Vaughn-Alston/Spidify",
    figma: null,
    canva: null,
  },
  videoDemos: [
    {
      title: "Watch the ThatBit demo on Loom",
      href: "https://www.loom.com/share/a2121fb98a2947b2bf0f0515743484c4",
      description: "Walk through the interactive project map for documents and tasks, then see how the AI assistant answers questions about the workspace.",
      preview: { src: "/images/thatbit-loom-demo.webp", width: 640, height: 360 },
    },
  ],
};

// ----- Display order (top to bottom) -----

// Each entry uses the same card. Fill in media, dates, skills, and videoDemos
// as they become available. Use YYYY-MM-DD for dates and omit end for in-progress work.
const projects: Project[] = [
  thatBit,

  // ----- Impacts -----
  {
    "id": 1,
    "name": "Impacts",
    "description": "A project focused on creating meaningful impact.",
    "media": [
      { src: "/images/FirstImpact.svg", alt: "Impacts project introduction", width: 2348, height: 1659 },
      { src: "/images/Notfication2Impact.svg", alt: "Impacts notification design", width: 1414, height: 1028 },
      { src: "/images/ThirdImpact.svg", alt: "Impacts project design overview", width: 1896, height: 1779 },
      { src: "/images/Finalshowcase.svg", alt: "Impacts final showcase", width: 8166, height: 5262 },
    ],
    "originalDescription": "Add a concise description of the problem, your contribution, and the result.",
    "stack": [
      "Impact",
      "Project"
    ],
    "links": {
      "demo": null,
      "github": null,
      "architecture": null,
      "devpost": null
    }
  },

  // ----- Star Gazing -----
  {
    "id": 2,
    "name": "Star Gazing",
    "description": "An exploration of the night sky through an interactive star catalog.",
    "media": [{ src: "/images/Project2.png", alt: "Star Gazing project visual", width: 3024, height: 1714 }],
    "originalDescription": "Add a concise description of the problem, your contribution, and the result.",
    "stack": [
      "Web",
      "Exploration"
    ],
    "links": {
      "demo": "https://vaughn-alston.github.io/Vaughn_Alston-Star-Catalog/index.html",
      "github": null,
      "architecture": null,
      "devpost": null
    }
  },

  // ----- Ripple Effect -----
  {
    "id": 3,
    "name": "Ripple Effect",
    "description": "An idea built around the ripple effect of making a difference.",
    "media": [{ src: "/images/THERIPPLE.png", alt: "Ripple Effect project visual", width: 333, height: 222 }],
    "originalDescription": "Add a concise description of the problem, your contribution, and the result.",
    "stack": [
      "Hackathon",
      "Impact"
    ],
    "links": {
      "demo": null,
      "github": null,
      "architecture": null,
      "devpost": "https://devpost.com/software/the-ripple?ref_content=my-projects-tab&ref_feature=my_projects"
    }
  },
];

export default projects;
