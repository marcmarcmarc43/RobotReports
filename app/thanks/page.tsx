import Link from "next/link";

export default function ThanksPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 relative z-10">
      <div className="max-w-lg text-center animate-fade-up">
        <div className="text-7xl mb-6 animate-gentle-bob inline-block">🎉</div>

        <h1 className="font-display text-4xl sm:text-5xl text-brand-brown-dark mb-5 leading-tight">
          Thank you. <span className="text-brand-orange italic">Really.</span>
        </h1>

        <p className="text-lg text-brand-brown-mid leading-relaxed mb-8">
          Your report joins a growing public record of how delivery robots are
          showing up in cities. We review every submission before it goes live.
        </p>

        <div className="space-y-3">
          <Link
            href="/"
            className="block w-full px-6 py-4 rounded-2xl bg-brand-orange text-white font-display text-lg shadow-warm hover:bg-brand-orange-soft transition-colors"
          >
            Submit another report
          </Link>

          <p className="text-sm text-brand-brown-mid pt-4">
            Saw something different? Each encounter gets its own report.
          </p>
        </div>
      </div>
    </main>
  );
}
