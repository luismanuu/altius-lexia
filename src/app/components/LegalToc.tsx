"use client";

import { useEffect, useState } from "react";

type TocSection = { id: string; title: string };

export default function LegalToc({ sections }: { sections: TocSection[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    // A heading becomes current when it enters the band between the fixed navbar and 40% of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-128px 0px -60% 0px", threshold: 0 }
    );
    for (const s of sections) {
      const heading = document.getElementById(s.id);
      if (heading) observer.observe(heading);
    }
    return () => observer.disconnect();
  }, [sections]);

  return (
    <>
      <details className="group lg:hidden mt-8 bg-surface-container-low rounded-[0.5rem]">
        <summary className="flex items-center justify-between min-h-12 px-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-mono text-[0.8125rem] text-primary-container">
          Secciones del documento
          <span aria-hidden="true" className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180">
            expand_more
          </span>
        </summary>
        <ul className="pb-2">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="block px-4 py-3 text-sm text-body-muted hover:text-primary transition-colors">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </details>

      <nav aria-label="Secciones del documento" className="hidden lg:flex flex-col mt-10">
        {sections.map((s) => {
          const current = s.id === active;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={current ? "true" : undefined}
              className={`py-2.5 pl-5 border-l font-mono text-[0.8125rem] leading-snug transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                current ? "border-primary-container text-primary" : "border-transparent text-outline hover:text-primary"
              }`}
            >
              {s.title}
            </a>
          );
        })}
      </nav>
    </>
  );
}
