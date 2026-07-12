import WorkflowStep from './WorkflowStep';

const workflow = [
  {
    step: 'STEP 01',
    icon: '📩',
    title: 'Receive Suspicious Content',
    description:
      'Paste a message, suspicious link, website URL, email, or upload a screenshot for AI analysis.',
  },
  {
    step: 'STEP 02',
    icon: '🧠',
    title: 'AI Threat Analysis',
    description:
      'TrustLens analyzes language, URLs, domain reputation, phishing patterns, QR codes, and scam signals.',
  },
  {
    step: 'STEP 03',
    icon: '⚠️',
    title: 'Threat Detection',
    description:
      'Our AI classifies the content as Safe, Suspicious, or Dangerous with an explainable confidence score.',
  },
  {
    step: 'STEP 04',
    icon: '🔍',
    title: 'Explain the Reason',
    description:
      'Understand exactly why the content was flagged with highlighted scam indicators and AI explanations.',
  },
  {
    step: 'STEP 05',
    icon: '🛡️',
    title: 'Safety Recommendations',
    description:
      'Receive personalized actions such as blocking links, avoiding payments, reporting scammers, or verifying identities.',
  },
  {
    step: 'STEP 06',
    icon: '✅',
    title: 'Stay Protected',
    description:
      'Build safer digital habits while TrustLens continuously protects you from evolving online scams.',
  },
];

export default function Workflow() {
  return (
    <section id="workflow" className="py-28">
      <div className="container-app">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            HOW IT WORKS
          </p>

          <h2 className="text-5xl font-bold text-white">
            Detect Online Scams
            <span className="block text-cyan-400">Before They Reach You</span>
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            TrustLens combines explainable AI, phishing intelligence, and real-time threat detection
            to identify scams within seconds and help users stay safe online.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {workflow.map((item) => (
            <WorkflowStep
              key={item.step}
              step={item.step}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
