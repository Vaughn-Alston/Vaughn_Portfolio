import Image from "next/image";
import { site } from "@/app/content/site";
import { workExperience } from "@/app/content/experience";
import styles from "./about-experience.module.css";

export default function AboutExperience() {
  return (
    <>
      <section className={`${styles.section} ${styles.about}`} id="about" aria-labelledby="about-title">
        <h3 id="about-title">About me</h3>
        <p className={styles.copy}>{site.story.intro}</p>
        <p className={styles.copy}>{site.story.experience}</p>
      </section>

      <section className={styles.section} id="experience" aria-labelledby="experience-title">
        <h3 className={styles.experienceTitle} id="experience-title">Professional experience</h3>
        <div className={styles.experienceList}>
          {workExperience.map((entry) => (
            <article className={styles.experience} key={`${entry.organization}-${entry.role}`}>
              <p className={styles.label}>{entry.organization}</p>
              <h4 className={styles.jobTitle}>
                <Image className={styles.logo} src={entry.logo.src} width={entry.logo.width} height={entry.logo.height} alt="" />
                <span>{entry.role}</span>
              </h4>
              <p className={styles.details}>{entry.details}</p>
              <ul>{entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
