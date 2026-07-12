type AnalyticsCardProps = {
  title: string;
  value: string;
  change: string;
  color: 'blue' | 'green' | 'cyan';
};

export default function AnalyticsCard({ title, value, change, color }: AnalyticsCardProps) {
  const badgeColor = {
    blue: 'bg-blue-500/20 text-blue-300',
    green: 'bg-green-500/20 text-green-300',
    cyan: 'bg-cyan-500/20 text-cyan-300',
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>

        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeColor[color]}`}>
          {change}
        </span>
      </div>

      <h3 className="text-4xl font-bold text-white">{value}</h3>
    </div>
  );
}
