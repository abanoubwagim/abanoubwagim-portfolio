import { useEffect, useRef, useState } from 'react';

export function useActiveSection(sectionIds: string[]): string {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] ?? '');
  const frameId = useRef<number | null>(null);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const updateActiveSection = () => {
      frameId.current = null;
      const navbarHeight = document.getElementById('main-nav')?.getBoundingClientRect().height ?? 0;
      const position = navbarHeight + 1;
      let currentSection = sections[0]?.id ?? '';

      for (const section of sections) {
        if (section.getBoundingClientRect().top > position) break;
        currentSection = section.id;
      }

      setActiveSection((current) => current === currentSection ? current : currentSection);
    };

    const scheduleUpdate = () => {
      if (frameId.current === null) {
        frameId.current = window.requestAnimationFrame(updateActiveSection);
      }
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frameId.current !== null) window.cancelAnimationFrame(frameId.current);
    };
  }, [sectionIds]);

  return activeSection;
}
