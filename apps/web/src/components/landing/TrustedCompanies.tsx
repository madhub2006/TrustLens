export default function TrustedCompanies() {
  const companies = ['Microsoft', 'Google', 'Amazon', 'Adobe', 'OpenAI', 'Infosys'];

  return (
    <section className="border-y border-white/5 bg-slate-950/40 py-12">
      <div className="container-app">
        <p className="mb-8 text-center text-sm uppercase tracking-[0.3em] text-slate-500">
          Trusted by modern organizations
        </p>

        <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-3 lg:grid-cols-6">
          {companies.map((company) => (
            <div
              key={company}
              className="rounded-2xl border border-white/5 bg-white/5 py-5 text-lg font-semibold text-slate-300 transition-all duration-300 hover:border-cyan-400/30 hover:bg-white/10 hover:text-white"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
