/**
 * Page wash behind the resume. The violet is pinned to the top-right
 * corner and falls away on a diagonal, so it reads as a corner of color
 * rather than a circular glow.
 */
export function AuroraBackground() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "linear-gradient(to bottom left, rgba(22, 4, 48, 0.94) 0%, rgba(46, 16, 101, 0.72) 14%, rgba(76, 29, 149, 0.28) 32%, transparent 54%)",
            "linear-gradient(to top right, rgba(59, 130, 246, 0.26) 0%, transparent 46%)",
          ].join(", "),
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 mix-blend-soft-light"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E")`,
        }}
      />
    </>
  );
}
