import Link from "next/link";
import { site } from "@/app/content/site";
import { thatBit } from "@/app/Project_Experience/projects";
import styles from "./about-experience.module.css";

export default function AboutExperience() {
  return (
    <>
      <section className={styles.section} id="about" aria-labelledby="about-title">
        <h3 id="about-title">About me</h3>
        <p className={styles.copy}>{site.story.intro}</p>
      </section>

      <section className={styles.section} id="experience" aria-labelledby="experience-title">
        <h3 id="experience-title">Professional experience</h3>
        <div className={styles.experience}>
          <div>
            <p className={styles.label}>Project experience</p>
            <h4>{thatBit.name}</h4>
            <p className={styles.copy}>{thatBit.description}</p>
          </div>
          <Link className={styles.link} href="/work-experience">
            View experience <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
