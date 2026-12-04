import { SkillIcon } from "@/app/components/tech-icon";

type SkillsMarqueeProps = {
  names: readonly string[];
};

const marqueeGroups = ["primary", "duplicate"] as const;

export default function SkillsMarquee({ names }: SkillsMarqueeProps) {
  if (names.length === 0) return null;

  return (
    <section className="expertise min-w-0" id="expertise" aria-labelledby="skills-title">
      <div className="mb-2">
        <h3 className="skills-title" id="skills-title">Skills</h3>
      </div>

      <div className="skills-marquee" aria-label="Project skills">
        <div className="skills-marquee-track">
          {marqueeGroups.map((group) => {
            const isDuplicate = group === "duplicate";

            return (
              <ul
                aria-hidden={isDuplicate || undefined}
                className="skills-marquee-group"
                key={group}
                role="list"
              >
                {names.map((name) => (
                  <li key={name}><SkillIcon name={name} /></li>
                ))}
              </ul>
            );
          })}
        </div>
      </div>
    </section>
  );
}
