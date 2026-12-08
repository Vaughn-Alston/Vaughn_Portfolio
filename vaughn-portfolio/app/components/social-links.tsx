import Image from "next/image";
import ResumeDownload from "@/app/components/resume-download";
import { site } from "@/app/content/site";

export default function SocialLinks() {
  return (
    <nav className="social-links" aria-label="Social links">
      {site.socials.map(({ label, href, image, preview }) => (
        <div className="social-link-item" key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}, opens in a new tab`}>
            <Image src={image} width={18} height={18} alt="" />
            <span>{label}</span>
          </a>
          <div className="social-link-preview" aria-hidden="true">
            <div className="social-link-preview-image">
              <Image src={preview} fill sizes="260px" alt="" />
            </div>
            <span>{new URL(href).hostname}</span>
          </div>
        </div>
      ))}
      <div className="social-link-item">
        <ResumeDownload descriptionId="resume-download-description" />
        <div className="social-link-preview">
          <div className="social-link-preview-image">
            <Image src={site.resume.preview} fill sizes="260px" alt="" />
          </div>
          <a className="social-preview-download" id="resume-download-description" href={site.resume.href} download>
            {site.resume.description}
          </a>
        </div>
      </div>
    </nav>
  );
}
