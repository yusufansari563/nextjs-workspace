import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Register | Agentic Console',
  description: 'Create your account to launch and monitor AI workflows.',
}

export default function RegisterPage() {
  return (
    <main className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-slate-950 px-6 py-12 text-slate-100 sm:px-10 lg:px-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,197,94,0.2),transparent_34%),radial-gradient(circle_at_90%_90%,rgba(14,165,233,0.16),transparent_35%)]" />

      <section className="relative mx-auto grid w-full max-w-5xl gap-8 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 backdrop-blur sm:p-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <p className="w-fit rounded-full border border-emerald-300/50 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">
            Create Account
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Register For Agentic Console
          </h1>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            Set up your workspace to start, stop, and observe AI workflows with explicit state transitions and telemetry.
          </p>
          <p className="text-sm text-slate-400">
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-emerald-300 hover:text-emerald-200">
              Sign in
            </Link>
          </p>
        </div>

        <form className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-5 sm:p-6">
          <div className="space-y-1">
            <label htmlFor="fullName" className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
              Full name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              placeholder="Yusuf Ansari"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none ring-0 transition placeholder:text-slate-500 focus:border-emerald-300"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
              Work email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@company.com"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none ring-0 transition placeholder:text-slate-500 focus:border-emerald-300"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="password" className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="Create a password"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none ring-0 transition placeholder:text-slate-500 focus:border-emerald-300"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-300 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-200"
          >
            Create Account
          </button>

          <p className="text-xs text-slate-400">
            By creating an account, you agree to your organization authentication policy.
          </p>
        </form>
      </section>
    </main>
  )
}
