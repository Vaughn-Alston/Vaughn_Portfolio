import Image from "next/image";
import type { ReactNode } from "react";
import { SkillIcon } from "@/app/components/tech-icon";
import ProjectImage from "@/app/components/project-image";
import allProjects, { getProjectSkillNames, type Project, type ProjectLink } from "@/app/Project_Experience/projects";

// ----- Project links -----

const linkLabels: Record<ProjectLink, { label: string; icon: ReactNode }> = {
  demo: { label: "Click to try the demo", icon: "↗" },
  github: { label: "GitHub", icon: <Image src="/icons/github-social.svg" width={16} height={16} alt="" /> },
  video: { label: "Presentation video", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m9 5 11 7-11 7Z" /></svg> },
  figma: { label: "Figma Design", icon: "↗" },
  canva: { label: "Canva Dashboard", icon: "↗" },
  architecture: { label: "Architecture", icon: "◇" },
  devpost: { label: "Dev Post", icon: "↗" },
};

export function ProjectTag({ href, label, icon, prominent = false }: { href: string; label: string; icon: ReactNode; prominent?: boolean }) {
  return (
    <a className={`project-tag${prominent ? " project-tag-primary" : ""}`} href={href} target="_blank" rel="noopener noreferrer">
      {label}<span className="project-link-icon" aria-hidden="true">{icon}</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

// ----- Project metadata -----

const projectDateFormat = new Intl.DateTimeFormat("en-US", {
  month: "numeric",
  day: "numeric",
  year: "2-digit",
  timeZone: "UTC",
});

// ----- Video demo cards -----

function ProjectVideoDemos({ demos, projectName }: {
  demos: NonNullable<Project["videoDemos"]>;
  projectName: string;
}) {
  return (
    <section className="project-demos" aria-label={`${projectName} video demos`}>
      <h4>Video demos</h4>
      <ul className="project-demo-list" role="list">
        {demos.map(({ title, href, description, preview }) => (
          <li key={href}>
            <a className="project-demo-card" href={href} target="_blank" rel="noopener noreferrer">
              {preview && (
                <Image
                  className="project-demo-image"
                  src={preview.src}
                  width={preview.width}
                  height={preview.height}
                  alt=""
                  unoptimized
                />
              )}
              <div className="project-demo-copy">
                <h5>
                  {title} <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </h5>
                <p>{description}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ----- Shared project card -----

export function ProjectCard({ project }: { project: Project }) {
  const { name, description, media, links, dates, videoDemos } = project;
  const primaryLink = [links.demo, links.github, links.devpost].find((href) => href && !href.endsWith("_URL_HERE"));
  const projectSkills = getProjectSkillNames(project);

  return (
    <article className="project-card">
      {media?.length ? (
        <div className="project-gallery">
          {media.map(({ src, expandedSrc, alt, width, height, presentation }) => (
            <div className="project-image" data-presentation={presentation} key={src}>
              {src.endsWith(".mp4") ? (
                <video
                  src={src}
                  aria-label={alt}
                  width={width}
                  height={height}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  preload="metadata"
                />
              ) : (
                <ProjectImage
                  src={src}
                  expandedSrc={expandedSrc}
                  alt={alt}
                  width={width}
                  height={height}
                />
              )}
            </div>
          ))}
        </div>
      ) : null}
      <div className="project-details">
        <h3>
          {primaryLink ? <a href={primaryLink} target="_blank" rel="noopener noreferrer">{name}<span aria-hidden="true"> ↗</span></a> : name}
        </h3>
        {dates && (
          <div className="project-dates">
            <time dateTime={dates.start}>{projectDateFormat.format(new Date(dates.start))}</time>
            {" - "}
            {dates.end ? <time dateTime={dates.end}>{projectDateFormat.format(new Date(dates.end))}</time> : "present"}
          </div>
        )}
        {description && <p>{description}</p>}
        <div className="project-tags">
          {(Object.keys(linkLabels) as ProjectLink[]).map((key) => {
            const href = links[key];
            return key !== "github" && href && !href.endsWith("_URL_HERE") ? <ProjectTag key={key} href={href} prominent={key === "demo"} {...linkLabels[key]} /> : null;
          })}
        </div>
        {projectSkills.length > 0 && (
          <ul className="project-stack" role="list" aria-label="Project skills and technologies">
            {projectSkills.map((name) => (
              <li key={name}>
                {name === "GitHub" && links.github && !links.github.endsWith("_URL_HERE") ? (
                  <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label={`${name} repository for ${project.name} (opens in a new tab)`}><SkillIcon name={name} /></a>
                ) : <SkillIcon name={name} />}
              </li>
            ))}
          </ul>
        )}
      </div>
      {videoDemos?.length ? <ProjectVideoDemos demos={videoDemos} projectName={name} /> : null}
    </article>
  );
}

// ----- Project list -----

export default function ProjectGrid({ projects = allProjects }: { projects?: readonly Project[] }) {
  return (
    <div className="project-grid" tabIndex={0} aria-label="Selected projects">
      {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
    </div>
  );
}
