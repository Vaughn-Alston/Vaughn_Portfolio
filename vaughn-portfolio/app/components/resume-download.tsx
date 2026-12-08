import Image from "next/image";
import { site } from "@/app/content/site";

export default function ResumeDownload({ descriptionId }: { descriptionId?: string }) {
  return (
    <a className="resume-download" href={site.resume.href} download aria-label="Download resume" aria-describedby={descriptionId}>
      <Image src="/images/Skills-Icon/downloadresume.svg" width={1344} height={275} alt="" />
    </a>
  );
}
