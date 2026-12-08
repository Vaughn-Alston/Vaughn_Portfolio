import type { Metadata } from "next";
import Link from "next/link";
import ResumeDownload from "@/app/components/resume-download";
import { site } from "@/app/content/site";

export const metadata: Metadata = {
  title: `${site.name} | Resume`,
  description: site.resume.description,
};

export default function ResumePage() {
  return (
    <main className="mx-auto grid w-full max-w-md gap-4 px-6 py-12">
      <Link href="/">← Portfolio</Link>
      <h1 className="text-2xl font-semibold">{site.name} · Resume</h1>
      <p id="resume-download-description">{site.resume.description}</p>
      <ResumeDownload descriptionId="resume-download-description" />
    </main>
  );
}
