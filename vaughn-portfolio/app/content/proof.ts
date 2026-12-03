
// TODO(AI) rename proof and any file that pulls from it SkillsButtons


export type Technology = {
  name: string;
  src: string;
  alt: string;
  href?: string;
  width?: number;
  height?: number;
};
export type ProofCategory = { title: string; description: string; technologies: Technology[] };




// Register each skill image here once. Project entries reference it by name.

export const technologies: Technology[] = [
  { name: "AWS", src: "/images/Skills-Icon/AWS.svg", alt: "AWS.svg", href: "https://aws.amazon.com/", width: 632, height: 276 },
  { name: "React", src: "/images/Skills-Icon/ReactIcon.svg", alt: "ReactIcon.svg", width: 632, height: 251 },
  { name: "HTML", src: "/images/Skills-Icon/HTMLICON.svg", alt: "HTMLICON.svg", width: 632, height: 238 },
  { name: "Visko", src: "/images/Skills-Icon/VISKOICON.svg", alt: "VISKOICON.svg", width: 632, height: 171 },
  { name: "GitHub", src: "/images/Skills-Icon/GithubIcon.svg", alt: "GithubIcon.svg", width: 632, height: 235 },
  { name: "CSS", src: "/images/Skills-Icon/CSSICON.svg", alt: "CSSICON.svg", width: 632, height: 277 },
  { name: "JavaScript", src: "/images/Skills-Icon/JavascriptIcon.svg", alt: "JavascriptIcon.svg", width: 750, height: 222 },
  { name: "Loom", src: "/images/Skills-Icon/LOOMICON.svg", alt: "LOOMICON.svg", width: 632, height: 256 },
  { name: "Ollama", src: "/images/Skills-Icon/Ollamaicon.svg", alt: "Ollamaicon.svg", width: 632, height: 219 },
  { name: "Figma", src: "/images/Skills-Icon/FIgmaIcon.svg", alt: "FIgmaIcon.svg", width: 632, height: 222 },
  { name: "Supabase", src: "/images/Skills-Icon/Supabase.svg", alt: "Supabase.svg", width: 632, height: 195 },
  { name: "Maestro", src: "/images/Skills-Icon/MaestroICON.svg", alt: "MaestroICON.svg", width: 632, height: 202 },
  { name: "Node.js", src: "/images/Skills-Icon/NodeIcon.svg", alt: "NodeIcon.svg", width: 632, height: 316 },
];
