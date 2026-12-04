"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function PanelHeader({ children }: { children: ReactNode }) {
  const headerRef = useRef<HTMLElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const panel = headerRef.current?.closest<HTMLElement>(".work-panel");
    if (!panel) return;

    const mobileLayout = window.matchMedia("(max-width: 767px)");

    const updateHeader = () => {
      // Desktop scrolls the panel, so discard any document offset left by mobile.
      if (!mobileLayout.matches && window.scrollY !== 0) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }

      const panelOffset = mobileLayout.matches
        ? -panel.getBoundingClientRect().top
        : panel.scrollTop;

      setIsScrolled(panelOffset > 0);
    };

    updateHeader();
    panel.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);
    mobileLayout.addEventListener("change", updateHeader);
    window.addEventListener("pageshow", updateHeader);

    return () => {
      panel.removeEventListener("scroll", updateHeader);
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
      mobileLayout.removeEventListener("change", updateHeader);
      window.removeEventListener("pageshow", updateHeader);
    };
  }, []);

  return (
    <header className="panel-header" data-scrolled={isScrolled} ref={headerRef}>
      {children}
    </header>
  );
}
