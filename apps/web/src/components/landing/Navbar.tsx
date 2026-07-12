'use client';

import Link from 'next/link';

const navigation = [
  { name: 'Features', href: '#features' },
  { name: 'Solutions', href: '#solutions' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Resources', href: '#resources' },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-app">
        <nav className="mt-5 flex h-16 items-center justify-between rounded-2xl border border-white/10 bg-slate-900/60 px-6 backdrop-blur-2xl">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-xl shadow-lg shadow-blue-500/30">
              🛡️
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight text-white">TrustLens</h1>

              <p className="text-xs text-slate-400">AI Digital Safety Platform</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-slate-300 transition duration-300 hover:text-cyan-300"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <button className="hidden text-sm font-medium text-slate-300 transition hover:text-white md:block">
              Login
            </button>

            <button className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:scale-105 hover:shadow-cyan-500/40">
              Get Started
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
