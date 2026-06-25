import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Forgot Password | Agentic Console',
  description: 'Reset your password to regain access to AI workflow controls.',
}

export default function ForgotPasswordPage() {
  return (
    <main className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-slate-950 px-6 py-12 text-slate-100 sm:px-10 lg:px-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(234,179,8,0.2),transparent_34%),radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.16),transparent_35%)]" />

      <section className="relative mx-auto w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-900/70 p-6 backdrop-blur sm:p-10">
        <div className="space-y-4">
          <p className="w-fit rounded-full border border-amber-300/50 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-amber-200">
            Account Recovery
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Forgot Your Password?
          </h1>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            Enter your email and we will send password reset instructions.
          </p>
        </div>

        <form className="mt-6 space-y-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-5 sm:p-6">
          <div className="space-y-1">
            <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
              Account email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@company.com"
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none ring-0 transition placeholder:text-slate-500 focus:border-amber-300"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-amber-300 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-200"
          >
            Send Reset Link
          </button>

          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Recovery links expire in 15 minutes</span>
            <Link href="/login" className="font-semibold text-slate-200 hover:text-amber-200">
              Back to login
            </Link>
          </div>
        </form>
      </section>
    </main>
  )
}
