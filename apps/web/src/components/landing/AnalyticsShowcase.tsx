import AnalyticsCard from './AnalyticsCard';

export default function AnalyticsShowcase() {
  return (
    <section className="py-28">
      <div className="container-app">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            LIVE SECURITY DASHBOARD
          </p>

          <h2 className="text-5xl font-bold text-white">
            Monitor Threats
            <span className="block text-cyan-400">In Real Time</span>
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            TrustLens continuously monitors phishing attempts, malicious websites, scam messages,
            and suspicious activity using explainable AI.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          <AnalyticsCard title="Threats Blocked" value="132" change="+12" color="green" />

          <AnalyticsCard title="Safe Websites" value="24K" change="+1.4K" color="blue" />

          <AnalyticsCard title="AI Accuracy" value="98%" change="+0.8%" color="cyan" />

          <AnalyticsCard title="Risk Alerts" value="19" change="-4" color="green" />
        </div>

        <div className="mt-10 rounded-3xl border border-white/10 bg-slate-900/60 p-10 backdrop-blur-xl">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white">Threat Activity</h3>

              <p className="text-slate-400">Last 24 Hours</p>
            </div>

            <span className="rounded-full bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-300">
              LIVE
            </span>
          </div>

          <div className="flex h-72 items-end justify-between gap-4">
            {[20, 45, 32, 70, 58, 88, 60, 95].map((height, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-full bg-gradient-to-t from-blue-600 via-cyan-500 to-cyan-300 transition-all duration-300 hover:opacity-80"
                style={{
                  height: `${height}%`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
