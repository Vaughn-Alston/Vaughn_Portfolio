"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function ProjectImage({ src, expandedSrc, alt, width, height }: {
  src: string;
  expandedSrc?: string;
  alt: string;
  width: number;
  height: number;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button className="project-image-open" type="button" onClick={() => {
        dialogRef.current?.showModal();
        setIsOpen(true);
      }} aria-label={`Enlarge image: ${alt}`}>
        <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 767px) calc(100vw - 40px), 70vw" />
      </button>
      <dialog
        className="project-image-dialog"
        ref={dialogRef}
        aria-label={`Enlarged image: ${alt}`}
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button className="project-image-close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close enlarged image">×</button>
        {isOpen && <Image src={expandedSrc ?? src} alt={alt} width={width} height={height} sizes="100vw" unoptimized={Boolean(expandedSrc)} />}
      </dialog>
    </>
  );
}
