import Link from "next/link";
import type { ReactNode } from "react";
import { RESUME_DATA, type ResumeSection } from "@/data/resume";
import { CollapsibleSection } from "./collapsible-section";

export const metadata = {
  title: `Resume — ${RESUME_DATA.PERSONAL_INFO.name}`,
};

function formatDate(iso: string) {
  if (!iso) return "Present";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/* ---------- Icons ---------- */

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

/* ---------- Small building blocks ---------- */

function ContactLink({ href, label, icon }: { href: string; label: string; icon: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/60 px-3.5 py-1.5 text-sm text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-purple-200 hover:text-indigo-700 hover:shadow-md"
    >
      <span className="text-violet-700">{icon}</span>
      {label}
    </a>
  );
}

function SkillChip({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-indigo-100 bg-gradient-to-r from-purple-50 to-indigo-50 px-3.5 py-1.5 text-sm font-medium text-indigo-700 shadow-sm transition hover:border-purple-200 hover:from-purple-100 hover:to-indigo-100">
      {label}
    </span>
  );
}

/* ---------- Section body renderers ---------- */

function SectionBody({ section }: { section: ResumeSection }) {
  if (section.CONTENT) {
    return <p className="leading-relaxed text-slate-600">{section.CONTENT}</p>;
  }

  if (section.PERIODS) {
    return (
      <ol className="relative ml-1.5 space-y-8 border-l border-indigo-200/80 pl-6">
        {section.PERIODS.map((period, i) => (
          <li key={i} className="relative">
            <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-gradient-to-br from-violet-700 to-indigo-800 shadow shadow-violet-300" />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 className="font-semibold text-slate-800">{period.POSITION ?? period.DEGREE}</h3>
              <span className="rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-600">
                {formatDate(period.START_DATE)} — {formatDate(period.END_DATE)}
              </span>
            </div>
            <p className="mt-0.5 text-sm font-medium text-violet-800">
              {period.COMPANY ?? period.SCHOOL}
            </p>
            {period.DESCRIPTION.length > 0 && (
              <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                {period.DESCRIPTION.map((line, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-indigo-400" />
                    {line}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    );
  }

  if (section.PROJECTS) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {section.PROJECTS.map((project) => (
          <article
            key={project.NAME}
            className="rounded-2xl border border-indigo-100/80 bg-white/70 p-4 transition hover:-translate-y-0.5 hover:border-purple-200 hover:shadow-md hover:shadow-purple-500/10"
          >
            <h3 className="font-semibold text-slate-800">{project.NAME}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{project.DESCRIPTION}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-purple-100 bg-purple-50 px-2 py-0.5 text-xs font-medium text-purple-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    );
  }

  if (section.ITEMS) {
    return (
      <div className="flex flex-wrap gap-2">
        {section.ITEMS.map((item) => (
          <SkillChip key={item} label={item} />
        ))}
      </div>
    );
  }

  return null;
}

/* ---------- Page ---------- */

export default function ResumePage() {
  const { PERSONAL_INFO, SKILLS, SECTIONS } = RESUME_DATA;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-indigo-50 via-slate-100 to-blue-100 font-sans">
      {/* Aurora background: deep violet radiates from the top-right corner,
          blending into muted slate blues toward the middle and bottom */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-48 -top-48 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(76,29,149,0.55),rgba(76,29,149,0)_70%)]" />
        <div className="absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(55,48,163,0.32),transparent_70%)]" />
        <div className="absolute left-1/4 top-1/3 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.18),transparent_70%)]" />
        <div className="absolute -bottom-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.28),transparent_70%)]" />
      </div>
      {/* Fine grain to fuse the colors together */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 mix-blend-soft-light"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 pb-32 pt-14">
        {/* Personal Information */}
        <header className="rounded-3xl border border-white/60 bg-white/55 p-8 shadow-xl shadow-indigo-500/10 backdrop-blur-xl">
          {/* Avatar, Name, Email, Phone, LinkedIn, Github */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="grid h-24 w-24 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-violet-900 via-violet-800 to-indigo-900 text-3xl font-bold text-white shadow-lg shadow-violet-900/30 ring-4 ring-white/60">
              {PERSONAL_INFO.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={PERSONAL_INFO.avatar}
                  alt={PERSONAL_INFO.name}
                  className="h-full w-full rounded-3xl object-cover"
                />
              ) : (
                initials(PERSONAL_INFO.name)
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-800">
                Curriculum Vitae
              </p>
              <h1 className="mt-1 text-3xl font-bold text-slate-900 sm:text-4xl">
                {PERSONAL_INFO.name}
              </h1>
              <p className="mt-1 bg-gradient-to-r from-violet-800 to-indigo-900 bg-clip-text font-semibold text-transparent">
                {PERSONAL_INFO.role}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <ContactLink href={`mailto:${PERSONAL_INFO.email}`} label={PERSONAL_INFO.email} icon={<MailIcon />} />
                <ContactLink
                  href={`tel:${PERSONAL_INFO.phone.replace(/\s/g, "")}`}
                  label={PERSONAL_INFO.phone}
                  icon={<PhoneIcon />}
                />
                <ContactLink href={PERSONAL_INFO.linkedin} label="LinkedIn" icon={<LinkedInIcon />} />
                <ContactLink href={PERSONAL_INFO.github} label="GitHub" icon={<GitHubIcon />} />
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="mt-7 border-t border-indigo-100/80 pt-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-400">
              Skills
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <SkillChip key={skill} label={skill} />
              ))}
            </div>
          </div>
        </header>

        {/* Sections */}
        <main className="mt-10 space-y-5">
          {SECTIONS.map((section, index) => (
            <CollapsibleSection
              key={section.TITLE}
              title={section.TITLE}
              index={index}
              defaultOpen={index < 2}
            >
              <SectionBody section={section} />
            </CollapsibleSection>
          ))}
        </main>
      </div>

      {/* Navigation */}
      <nav className="fixed bottom-6 left-1/2 z-20 -translate-x-1/2">
        <div className="flex items-center gap-1 rounded-full border border-white/60 bg-white/60 p-1.5 shadow-lg shadow-indigo-500/20 backdrop-blur-xl">
          <Link
            href="/"
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-white/80 hover:text-indigo-700"
          >
            Home
          </Link>
          <Link
            href="/resume"
            className="rounded-full bg-gradient-to-r from-violet-800 to-indigo-800 px-4 py-2 text-sm font-medium text-white shadow-md shadow-violet-800/30"
          >
            Resume
          </Link>
        </div>
      </nav>
    </div>
  );
}
