import Button from '@/components/ui/Button';
import DashboardPreview from './DashboardPreview';

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      {/* Background Glow */}
      <div className="absolute left-[-180px] top-[-180px] h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[140px]" />

      <div className="absolute right-[-180px] top-40 h-[420px] w-[420px] rounded-full bg-cyan-400/20 blur-[140px]" />

      <div className="container-app relative z-10">
        <div className="grid items-center gap-20 lg:grid-cols-2">
          {/* LEFT */}

          <div>
            <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300">
              AI Powered Scam Detection Platform
            </span>

            <h1 className="mt-8 text-5xl font-bold leading-tight text-white md:text-7xl">
              Protect Every
              <br />
              <span className="gradient-text">Click.</span>
              <br />
              Detect Every Threat.
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">
              TrustLens protects individuals and businesses from phishing, fake websites, fraudulent
              messages, scam links, and social engineering attacks using explainable AI.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button>Start Free</Button>

              <Button variant="secondary">Watch Demo</Button>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-8">
              <div>
                <h2 className="text-4xl font-bold text-white">99.2%</h2>

                <p className="mt-2 text-sm text-slate-400">Detection Accuracy</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold text-white">50+</h2>

                <p className="mt-2 text-sm text-slate-400">Threat Types</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold text-white">24/7</h2>

                <p className="mt-2 text-sm text-slate-400">AI Protection</p>
              </div>
            </div>
          </div>

          {/* RIGHT */}

          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}
