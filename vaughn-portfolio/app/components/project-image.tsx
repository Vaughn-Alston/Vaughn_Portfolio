"use client";

import Image from "next/image";
import { useRef } from "react";

export default function ProjectImage({ src, alt, width, height }: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button className="project-image-open" type="button" onClick={() => dialogRef.current?.showModal()} aria-label={`Enlarge image: ${alt}`}>
        <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 767px) calc(100vw - 40px), 70vw" />
      </button>
      <dialog
        className="project-image-dialog"
        ref={dialogRef}
        aria-label={`Enlarged image: ${alt}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button className="project-image-close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close enlarged image">×</button>
        <Image src={src} alt={alt} width={width} height={height} sizes="100vw" />
      </dialog>
    </>
  );
}
