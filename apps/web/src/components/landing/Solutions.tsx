const solutions = [
  {
    title: 'For Individuals',
    icon: '👤',
    description:
      'Protect yourself from phishing links, fake websites, scam messages, QR fraud, and online payment scams.',
    points: [
      'AI Scam Detection',
      'Website Verification',
      'Screenshot Analysis',
      'Personal Safety Reports',
    ],
  },
  {
    title: 'For Businesses',
    icon: '🏢',
    description:
      'Protect employees, customers, and digital assets using enterprise-grade threat detection and AI analytics.',
    points: [
      'Threat Intelligence',
      'Employee Protection',
      'Business Reports',
      'Organization Dashboard',
    ],
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-28">
      <div className="container-app">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            SOLUTIONS
          </p>

          <h2 className="text-5xl font-bold text-white">
            Built for
            <span className="block text-cyan-400">Everyone</span>
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            Whether you're an individual protecting your family or an enterprise securing thousands
            of employees, TrustLens scales with your security needs.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {solutions.map((solution) => (
            <div
              key={solution.title}
              className="rounded-3xl border border-white/10 bg-slate-900/60 p-8 backdrop-blur-xl transition hover:border-cyan-400/40"
            >
              <div className="mb-6 text-5xl">{solution.icon}</div>

              <h3 className="text-3xl font-bold text-white">{solution.title}</h3>

              <p className="mt-4 text-slate-400">{solution.description}</p>

              <div className="mt-8 space-y-3">
                {solution.points.map((point) => (
                  <div key={point} className="flex items-center gap-3 text-slate-300">
                    <span className="text-cyan-400">✓</span>
                    {point}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
