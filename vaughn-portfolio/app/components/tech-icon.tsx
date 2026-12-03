import Image from "next/image";
import { technologies, type Technology } from "@/app/content/proof";

const technologyByName = new Map(technologies.map((technology) => [technology.name, technology]));

export function SkillIcon({ name }: { name: string }) {
  const technology = technologyByName.get(name);

  return technology
    ? <TechIcon technology={technology} />
    : <span className="technology-label">{name}</span>;
}

//TODO for the tech-ICON file  I want to rename this to be SkillsButtonsBox for readablity
export default function TechIcon({ technology }: { technology: Technology }) {
  const icon = (
    <Image
      className="technology-image"
      src={technology.src}
      width={technology.width ?? 40}
      height={technology.height ?? 40}
      alt={technology.alt}
      title={technology.name}
    />
  );

  return technology.href ? (
    <a
      className="technology-link"
      href={technology.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${technology.name} (opens in a new tab)`}
    >
      {icon}
    </a>
  ) : icon;
}
