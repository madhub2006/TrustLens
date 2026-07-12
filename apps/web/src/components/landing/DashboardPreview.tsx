export default function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="rounded-3xl border border-cyan-500/10 bg-slate-900/95 p-7 shadow-2xl backdrop-blur-xl">
        {/* Header */}

        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Live Threat Monitor</p>

            <h2 className="mt-2 text-4xl font-bold text-white">LOW RISK</h2>
          </div>

          <div className="rounded-xl bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-400">
            Protected
          </div>
        </div>

        {/* Threat Activity */}

        <div className="mb-8 flex h-44 items-end gap-3">
          {[20, 48, 35, 72, 58, 88, 65].map((height, index) => (
            <div
              key={index}
              className="flex-1 rounded-full bg-gradient-to-t from-blue-600 via-cyan-500 to-cyan-300 transition-all duration-300 hover:scale-105"
              style={{
                height: `${height}%`,
              }}
            />
          ))}
        </div>

        {/* Scan Result */}

        <div className="mb-4 rounded-2xl border border-slate-700 bg-slate-800/70 p-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm text-slate-400">Latest Scan</p>

            <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-semibold text-red-400">
              Blocked
            </span>
          </div>

          <p className="truncate font-mono text-sm text-cyan-300">
            hxxps://amazon-secure-login.verify-check.com
          </p>
        </div>

        {/* Bottom Cards */}

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-slate-800 p-5">
            <p className="text-sm text-slate-400">Threats Blocked</p>

            <h3 className="mt-2 text-3xl font-bold text-white">132</h3>
          </div>

          <div className="rounded-2xl bg-slate-800 p-5">
            <p className="text-sm text-slate-400">AI Confidence</p>

            <h3 className="mt-2 text-3xl font-bold text-cyan-400">98%</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
