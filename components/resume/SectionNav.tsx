"use client";

import { useEffect, useState, type ReactElement } from "react";

export type SectionNavItem = {
  id: string;
  title: string;
};

const iconClass = "h-4 w-4";

function SummaryIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className={iconClass} aria-hidden="true">
      <path d="M6 7h12M6 12h12M6 17h8" />
    </svg>
  );
}

function ExperienceIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
    </svg>
  );
}

function EducationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
      <path d="m2 9 10-5 10 5-10 5L2 9Z" />
      <path d="M6 11.5V16c0 1 2.5 3 6 3s6-2 6-3v-4.5" />
    </svg>
  );
}

function ProjectsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function SkillsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={iconClass} aria-hidden="true">
      <path d="M12 3 9.5 9.5 3 12l6.5 2.5L12 21l2.5-6.5L21 12l-6.5-2.5L12 3Z" />
    </svg>
  );
}

function FallbackIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={iconClass} aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}

const ICONS: Record<string, () => ReactElement> = {
  summary: SummaryIcon,
  "working-experience": ExperienceIcon,
  education: EducationIcon,
  projects: ProjectsIcon,
  skills: SkillsIcon,
};

function jumpTo(id: string) {
  const hash = `#${id}`;
  if (window.location.hash !== hash) {
    history.pushState(null, "", hash);
  }
  window.dispatchEvent(new HashChangeEvent("hashchange"));
  // Scroll after the section expands, so the open animation doesn't cancel the jump.
  window.setTimeout(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 0);
}

export function SectionNav({ items }: { items: SectionNavItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const marker = () => window.innerHeight * 0.28;

    const update = () => {
      let current = items[0]?.id ?? "";
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker()) current = item.id;
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav
      aria-label="On this page"
      className="fixed right-4 top-1/2 z-20 hidden -translate-y-1/2 lg:block"
    >
      <ul className="flex flex-col gap-1.5 rounded-full border border-white/60 bg-white/60 p-1.5 shadow-lg shadow-indigo-500/20 backdrop-blur-xl">
        {items.map((item) => {
          const Icon = ICONS[item.id] ?? FallbackIcon;
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-label={item.title}
                aria-current={active ? "true" : undefined}
                title={item.title}
                onClick={(event) => {
                  event.preventDefault();
                  setActiveId(item.id);
                  jumpTo(item.id);
                }}
                className={`group relative grid h-10 w-10 place-items-center rounded-full transition ${
                  active
                    ? "bg-gradient-to-br from-violet-800 to-indigo-800 text-white shadow-md shadow-violet-800/30"
                    : "text-slate-500 hover:bg-white/80 hover:text-indigo-700"
                }`}
              >
                <span className="pointer-events-none absolute right-[calc(100%+0.6rem)] top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-slate-900 px-2.5 py-1 text-xs font-medium text-white shadow-lg group-hover:block">
                  {item.title}
                </span>
                <Icon />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
