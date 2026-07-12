type WorkflowStepProps = {
  step: string;
  title: string;
  description: string;
  icon: string;
};

export default function WorkflowStep({ step, title, description, icon }: WorkflowStepProps) {
  return (
    <div className="relative rounded-3xl border border-white/10 bg-slate-900/60 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-[0_20px_60px_rgba(34,211,238,0.18)]">
      {/* Step Number */}

      <div className="absolute -top-4 left-6 rounded-full bg-blue-600 px-4 py-1 text-xs font-bold tracking-wider text-white">
        {step}
      </div>

      {/* Icon */}

      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 text-3xl shadow-lg">
        {icon}
      </div>

      {/* Title */}

      <h3 className="mb-4 text-2xl font-bold text-white">{title}</h3>

      {/* Description */}

      <p className="leading-7 text-slate-400">{description}</p>
    </div>
  );
}
