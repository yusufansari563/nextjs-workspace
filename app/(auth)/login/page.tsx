import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Login | Agentic Console',
  description: 'Sign in to manage your AI workflows and agent operations.',
}

export default function LoginPage() {
  return (
    <main className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-slate-950 px-6 py-12 text-slate-100 sm:px-10 lg:px-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(16,185,129,0.22),transparent_35%),radial-gradient(circle_at_90%_10%,rgba(59,130,246,0.18),transparent_35%)]" />

      <section className="relative mx-auto grid w-full max-w-5xl gap-8 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 backdrop-blur sm:p-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <p className="w-fit rounded-full border border-emerald-300/50 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">
            Welcome Back
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Login To Agentic Console
          </h1>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            Access your workflow dashboard, monitor token usage, and manage run states from one control center.
          </p>
          <p className="text-sm text-slate-400">
            New here?{' '}
            <Link href="/register" className="font-semibold text-emerald-300 hover:text-emerald-200">
              Create an account
            </Link>
          </p>
        </div>

        <form className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-5 sm:p-6">
          <div className="space-y-1">
            <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
              Email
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
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none ring-0 transition placeholder:text-slate-500 focus:border-emerald-300"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-300 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-200"
          >
            Sign In
          </button>

          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Secure authentication flow</span>
            <Link href="/forgot-password" className="font-semibold text-slate-200 hover:text-emerald-200">
              Forgot password?
            </Link>
          </div>
        </form>
      </section>
    </main>
  )
}
