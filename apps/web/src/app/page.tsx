export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 px-4 py-8">
      <div className="text-center">
        <h1 className="font-grotesk text-5xl font-bold tracking-tight text-dark md:text-7xl">
          TrustLens
        </h1>
        <p className="mt-4 font-inter text-xl text-gray-600 md:text-2xl">
          Production Foundation Ready
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <div className="rounded-lg bg-white/50 px-8 py-4 backdrop-blur-sm">
            <p className="font-inter text-sm font-semibold text-primary">Turborepo</p>
            <p className="text-xs text-gray-600">Monorepo Management</p>
          </div>
          <div className="rounded-lg bg-white/50 px-8 py-4 backdrop-blur-sm">
            <p className="font-inter text-sm font-semibold text-secondary">Next.js</p>
            <p className="text-xs text-gray-600">App Router</p>
          </div>
          <div className="rounded-lg bg-white/50 px-8 py-4 backdrop-blur-sm">
            <p className="font-inter text-sm font-semibold text-accent">FastAPI</p>
            <p className="text-xs text-gray-600">Backend API</p>
          </div>
          <div className="rounded-lg bg-white/50 px-8 py-4 backdrop-blur-sm">
            <p className="font-inter text-sm font-semibold text-success">Docker</p>
            <p className="text-xs text-gray-600">Containerization</p>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <div className="text-3xl font-bold text-primary">TypeScript</div>
            <p className="text-xs text-gray-600">Type Safety</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-secondary">Tailwind</div>
            <p className="text-xs text-gray-600">Styling</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent">PostgreSQL</div>
            <p className="text-xs text-gray-600">Database</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-danger">Redis</div>
            <p className="text-xs text-gray-600">Caching</p>
          </div>
        </div>
      </div>
    </main>
  );
}
