/** Subtle, CSS-only tech background: masked grid, drifting glows, flowing circuit traces. */
export function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black,transparent)]" />
      <div className="animate-drift absolute -top-40 left-[-10%] size-[40rem] rounded-full bg-[radial-gradient(circle,var(--glow-a),transparent_65%)] blur-2xl" />
      <div className="animate-drift absolute top-20 right-[-15%] size-[36rem] rounded-full bg-[radial-gradient(circle,var(--glow-b),transparent_65%)] blur-2xl [animation-delay:-9s]" />
      <svg className="absolute inset-0 h-full w-full opacity-60" preserveAspectRatio="none" viewBox="0 0 1440 900" fill="none">
        <g strokeWidth="1" strokeLinecap="round">
          <path d="M-20 700 H380 L460 620 H760" stroke="var(--primary)" strokeOpacity="0.35" strokeDasharray="4 12" className="animate-dash" />
          <path d="M1460 220 H1080 L1000 300 H720" stroke="var(--secondary)" strokeOpacity="0.35" strokeDasharray="4 12" className="animate-dash" />
          <path d="M-20 160 H220 L300 240 H520" stroke="var(--primary)" strokeOpacity="0.2" strokeDasharray="2 10" className="animate-dash [animation-duration:14s]" />
          <path d="M1460 760 H1180 L1100 680 H900" stroke="var(--secondary)" strokeOpacity="0.2" strokeDasharray="2 10" className="animate-dash [animation-duration:14s]" />
        </g>
        <circle cx="760" cy="620" r="3" fill="var(--primary)" className="animate-pulse-dot origin-[760px_620px]" />
        <circle cx="720" cy="300" r="3" fill="var(--secondary)" className="animate-pulse-dot origin-[720px_300px] [animation-delay:-1.2s]" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}
