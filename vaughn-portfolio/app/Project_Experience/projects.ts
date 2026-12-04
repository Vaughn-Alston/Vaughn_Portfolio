// ----- Project data types -----

export type ProjectLink = "demo" | "github" | "figma" | "canva" | "architecture" | "devpost" | "video";

type ProjectMedia = {
  src: string;
  expandedSrc?: string;
  alt: string;
  width: number;
  height: number;
  presentation?: "blend" | "introduction" | "featured";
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
      src: "/images/ThatBitSecond.webp",
      expandedSrc: "/images/ThatBitSecond-large.webp",
      alt: "ThatBit app screenshot",
      width: 1103,
      height: 1331,
    },
  ],
  stack: ["Maestro", "Loom", "GitHub", "HTML", "CSS", "JavaScript", "React", "Figma", "Supabase"],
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
      { src: "/images/FirstImpact.webp", expandedSrc: "/images/FirstImpact-large.webp", alt: "Impacts project introduction", width: 1920, height: 1357, presentation: "introduction" },
      { src: "/images/UpdatedNotifcatio2.webp", expandedSrc: "/images/UpdatedNotifcatio2-large.webp", alt: "Impacts notification design", width: 1414, height: 1099, presentation: "featured" },
      { src: "/images/ThirdImpact.webp", expandedSrc: "/images/ThirdImpact-large.webp", alt: "Impacts project design overview", width: 1896, height: 1779 },
      { src: "/images/Finalshowcase.webp", expandedSrc: "/images/Finalshowcase-large.webp", alt: "Impacts final showcase", width: 1920, height: 1237 },
    ],
    "originalDescription": "Add a concise description of the problem, your contribution, and the result.",
    "stack": ["HTML", "CSS", "JavaScript", "React", "Supabase", "Figma", "GitHub"],
    "links": {
      "demo": null,
      "github": "GITHUB_URL_HERE",
      "video": "VIDEO_URL_HERE",
      "architecture": null,
      "devpost": null
    }
  },

  // ----- Star Gazing -----
  {
    "id": 2,
    "name": "Star Gazing",
    "description": "An exploration of the night sky through an interactive star catalog.",
    "media": [
      { src: "/images/FirstStars.webp", expandedSrc: "/images/FirstStars-large.webp", alt: "Star Gazing introduction to the Chasing in Darkness star catalog", width: 1920, height: 1798, presentation: "blend" },
      { src: "/images/FinalSar.webp", expandedSrc: "/images/FinalSar-large.webp", alt: "Star Gazing final star catalog showcase for Chasing in Darkness", width: 1920, height: 1392, presentation: "blend" },
    ],
    "originalDescription": "Add a concise description of the problem, your contribution, and the result.",
    "stack": ["GitHub", "JavaScript", "HTML", "CSS", "Figma"],
    "links": {
      "demo": "https://vaughn-alston.github.io/Vaughn_Alston-Star-Catalog/index.html",
      "github": "https://github.com/Vaughn-Alston/Vaughn_Alston-Star-Catalog",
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
    "stack": ["GitHub", "Visko"],
    "links": {
      "demo": null,
      "github": "https://github.com/Vaughn-Alston/Hackaton_Immerse_Bay2026",
      "architecture": null,
      "devpost": "https://devpost.com/software/the-ripple?ref_content=my-projects-tab&ref_feature=my_projects"
    }
  },
];

export default projects;
