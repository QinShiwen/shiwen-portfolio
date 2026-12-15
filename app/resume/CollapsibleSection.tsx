"use client";

import { useEffect, useState, type ReactNode } from "react";

type CollapsibleSectionProps = {
  id: string;
  title: string;
  index: number;
  defaultOpen?: boolean;
  children: ReactNode;
};

export function CollapsibleSection({
  id,
  title,
  index,
  defaultOpen = true,
  children,
}: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  useEffect(() => {
    const openIfTargeted = () => {
      if (window.location.hash === `#${id}`) setOpen(true);
    };
    openIfTargeted();
    window.addEventListener("hashchange", openIfTargeted);
    return () => window.removeEventListener("hashchange", openIfTargeted);
  }, [id]);

  return (
    <section
      id={id}
      className="scroll-mt-8 overflow-hidden rounded-3xl border border-white/60 bg-white/55 shadow-lg shadow-indigo-500/10 backdrop-blur-xl transition-shadow duration-300 hover:shadow-xl hover:shadow-violet-600/15"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="group flex w-full items-center gap-4 px-6 py-5 text-left"
      >
        <span className="bg-gradient-to-br from-violet-800 to-indigo-800 bg-clip-text text-sm font-bold tracking-widest text-transparent">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h2 className="flex-1 text-lg font-semibold text-slate-800 transition-colors group-hover:text-indigo-700">
          {title}
        </h2>
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-700 to-indigo-800 text-white shadow-md shadow-violet-700/30 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-indigo-100/80 px-6 pb-6 pt-4">{children}</div>
        </div>
      </div>
    </section>
  );
}
