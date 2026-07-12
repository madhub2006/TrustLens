const useCases = [
  {
    category: 'For Individuals',
    icon: '👤',
    color: 'from-cyan-500 to-blue-600',
    items: [
      'Detect WhatsApp scam messages',
      'Verify suspicious websites instantly',
      'Scan fake payment QR codes',
      'Analyze scam screenshots using AI',
      'Identify phishing emails & SMS',
      'Get real-time safety recommendations',
    ],
  },
  {
    category: 'For Businesses',
    icon: '🏢',
    color: 'from-violet-500 to-indigo-600',
    items: [
      'Protect employees from phishing attacks',
      'Verify vendors and business domains',
      'Detect fake brand impersonation',
      'Monitor organization threat reports',
      'AI-powered fraud risk analytics',
      'Enterprise security dashboard',
    ],
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="py-28">
      <div className="container-app">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            REAL WORLD USE CASES
          </p>

          <h2 className="text-5xl font-bold text-white">
            Built for
            <span className="block text-cyan-400">Everyday Digital Safety</span>
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            TrustLens protects both individuals and organizations from modern online scams using
            explainable AI and real-time threat detection.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {useCases.map((section) => (
            <div
              key={section.category}
              className="rounded-3xl border border-white/10 bg-slate-900/60 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40"
            >
              <div
                className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${section.color} text-3xl`}
              >
                {section.icon}
              </div>

              <h3 className="text-3xl font-bold text-white">{section.category}</h3>

              <div className="mt-8 space-y-4">
                {section.items.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-slate-300">
                    <span className="text-cyan-400">✔</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <button className="mt-10 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 font-semibold text-white transition hover:scale-105">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
