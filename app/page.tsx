import ReportForm from "@/components/ReportForm";

export default function Home() {
  return (
    <main className="min-h-screen px-4 sm:px-6 py-8 sm:py-16 max-w-2xl mx-auto relative z-10">
      <header className="mb-10 sm:mb-14">
        <div className="flex items-center gap-3 mb-6">
          <RobotMark />
          <span className="font-display text-xl text-brand-brown-dark tracking-tight">
            Robot Reports
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl leading-[1.05] text-brand-brown-dark tracking-tight mb-5">
          Saw a delivery robot?{" "}
          <span className="text-brand-orange italic">Tell us what happened.</span>
        </h1>

        <p className="text-lg text-brand-brown-mid leading-relaxed max-w-xl">
          We&rsquo;re building a public record of how sidewalk delivery robots are
          actually showing up in cities &mdash; the good, the weird, and the close
          calls. Anyone can contribute. It takes about 45 seconds.
        </p>
      </header>

      <ReportForm />

      <footer className="mt-16 pt-8 border-t border-brand-brown-soft/20 text-sm text-brand-brown-mid">
        <p>
          Robot Reports is independent civic infrastructure, not affiliated with any
          robot company or city. Open source under MIT license.{" "}
          <a
            href="https://github.com/marcmarcmarc43/robot-reports"
            className="underline decoration-brand-orange/40 underline-offset-2 hover:decoration-brand-orange"
          >
            See the code
          </a>
          .
        </p>
      </footer>
    </main>
  );
}

function RobotMark() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="animate-gentle-bob"
    >
      {/* body */}
      <rect x="6" y="10" width="24" height="16" rx="3" fill="#E85D2C" />
      {/* antenna */}
      <line x1="18" y1="10" x2="18" y2="5" stroke="#2A1810" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="18" cy="4" r="1.5" fill="#FFD89C" />
      {/* eyes */}
      <circle cx="13" cy="17" r="2" fill="#FFF8F0" />
      <circle cx="23" cy="17" r="2" fill="#FFF8F0" />
      <circle cx="13" cy="17" r="0.8" fill="#2A1810" />
      <circle cx="23" cy="17" r="0.8" fill="#2A1810" />
      {/* smile */}
      <path d="M14 21 Q 18 23 22 21" stroke="#2A1810" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      {/* wheels */}
      <circle cx="11" cy="28" r="2.5" fill="#2A1810" />
      <circle cx="25" cy="28" r="2.5" fill="#2A1810" />
    </svg>
  );
}
