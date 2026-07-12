import FeatureCard from './FeatureCard';

const features = [
  {
    icon: '🛡️',
    title: 'AI Scam Detection',
    description:
      'Instantly identify phishing messages, fake offers, impersonation scams, and social engineering attacks using advanced AI.',
  },
  {
    icon: '🔗',
    title: 'Malicious Link Scanner',
    description:
      'Analyze suspicious URLs before opening them and detect phishing websites, malware links, and shortened scam URLs.',
  },
  {
    icon: '🌐',
    title: 'Fake Website Detection',
    description:
      'Verify whether a website is genuine or a cloned phishing page by analyzing domain reputation, SSL, and behavioral signals.',
  },
  {
    icon: '💬',
    title: 'SMS & WhatsApp Protection',
    description:
      'Detect fraudulent SMS, WhatsApp chats, Telegram messages, and email scams with real-time AI-powered analysis.',
  },
  {
    icon: '📷',
    title: 'Screenshot Analysis',
    description:
      'Upload screenshots of chats, emails, payment requests, or websites and let AI identify hidden scam indicators.',
  },
  {
    icon: '🏢',
    title: 'Enterprise Security',
    description:
      'Protect employees from phishing campaigns, business email compromise, fake invoices, and impersonation attacks.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-28">
      <div className="container-app">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            WHY TRUSTLENS
          </p>

          <h2 className="text-5xl font-bold text-white">
            Stay Safe Across
            <span className="block text-cyan-400">Every Digital Channel</span>
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            TrustLens protects individuals and businesses from phishing, fake websites, malicious
            links, scam messages, and online fraud using explainable AI.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
