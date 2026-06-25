"use client"

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { IBM_Plex_Mono, Space_Grotesk } from 'next/font/google'

const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '700'],
})

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
})

const features = [
  {
    title: 'One-Click Orchestration',
    desc: 'Start, stop, and retry long-running AI workflows from a single control surface.',
  },
  {
    title: 'Operational Visibility',
    desc: 'Track token usage, runtime, throughput, status transitions, and error states in real time.',
  },
  {
    title: 'Reliable Lifecycle States',
    desc: 'Keep every run explicit with idle, queued, running, stopping, success, and failed states.',
  },
]

type WorkflowState = 'idle' | 'queued' | 'running' | 'stopping' | 'success' | 'failed'

const statusClassMap: Record<WorkflowState, string> = {
  idle: 'border-slate-600 text-slate-300 bg-slate-800/70',
  queued: 'border-amber-300/70 text-amber-100 bg-amber-500/20',
  running: 'border-emerald-300/70 text-emerald-100 bg-emerald-500/20',
  stopping: 'border-orange-300/70 text-orange-100 bg-orange-500/20',
  success: 'border-sky-300/70 text-sky-100 bg-sky-500/20',
  failed: 'border-rose-300/70 text-rose-100 bg-rose-500/20',
}

function formatNumber(n: number) {
  return new Intl.NumberFormat('en-US').format(n)
}

export default function HomeLandingClient() {
  const [status, setStatus] = useState<WorkflowState>('idle')
  const [runsToday, setRunsToday] = useState(128)
  const [successfulRuns, setSuccessfulRuns] = useState(127)
  const [tokensProcessed, setTokensProcessed] = useState(2_400_000)
  const [runDurationSec, setRunDurationSec] = useState(0)
  const [throughputPerMin, setThroughputPerMin] = useState(0)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const completionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (status !== 'queued') {
      return
    }

    const timer = setTimeout(() => {
      setStatus('running')
      setRunDurationSec(0)
      setThroughputPerMin(0)
    }, 900)

    return () => clearTimeout(timer)
  }, [status])

  useEffect(() => {
    if (status !== 'stopping') {
      return
    }

    const timer = setTimeout(() => {
      setStatus('idle')
      setRunDurationSec(0)
      setThroughputPerMin(0)
      setErrorMessage(null)
    }, 900)

    return () => clearTimeout(timer)
  }, [status])

  useEffect(() => {
    if (status !== 'running') {
      return
    }

    const tick = setInterval(() => {
      const tokenStep = 1800 + Math.floor(Math.random() * 2200)
      setRunDurationSec((prev) => prev + 1)
      setTokensProcessed((prev) => prev + tokenStep)
      setThroughputPerMin(tokenStep * 60)
    }, 1000)

    completionTimerRef.current = setTimeout(() => {
      const failed = Math.random() < 0.1
      setRunsToday((prev) => prev + 1)

      if (failed) {
        setStatus('failed')
        setErrorMessage('Provider timeout while consolidating tool outputs.')
        setThroughputPerMin(0)
        return
      }

      setStatus('success')
      setSuccessfulRuns((prev) => prev + 1)
      setErrorMessage(null)
      setThroughputPerMin(0)
    }, 12_000)

    return () => {
      clearInterval(tick)
      if (completionTimerRef.current) {
        clearTimeout(completionTimerRef.current)
      }
    }
  }, [status])

  const successRate = useMemo(() => {
    if (runsToday === 0) {
      return 0
    }
    return (successfulRuns / runsToday) * 100
  }, [runsToday, successfulRuns])

  const metrics = useMemo(
    () => [
      {
        label: 'Runs Today',
        value: formatNumber(runsToday),
        trend: status === 'running' ? 'active' : 'stable',
      },
      {
        label: 'Tokens Processed',
        value: formatNumber(tokensProcessed),
        trend: status === 'running' ? `+${formatNumber(throughputPerMin)}/min` : 'waiting',
      },
      {
        label: 'Success Rate',
        value: `${successRate.toFixed(1)}%`,
        trend: status === 'failed' ? 'degraded' : 'healthy',
      },
    ],
    [runsToday, tokensProcessed, successRate, status, throughputPerMin],
  )

  function handleStart() {
    if (status === 'running' || status === 'queued' || status === 'stopping') {
      return
    }
    setErrorMessage(null)
    setStatus('queued')
  }

  function handleStop() {
    if (status !== 'running' && status !== 'queued') {
      return
    }
    setStatus('stopping')
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.22),transparent_36%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.2),transparent_34%),radial-gradient(circle_at_50%_90%,rgba(251,191,36,0.2),transparent_38%)]" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 pb-16 pt-12 sm:px-10 lg:px-12 lg:pt-16">
        <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-7">
            <p className={`${mono.className} reveal-up w-fit rounded-full border border-emerald-300/50 bg-emerald-400/10 px-4 py-1 text-xs uppercase tracking-[0.18em] text-emerald-200`}>
              AI Workflow Operations
            </p>

            <h1 className={`${display.className} reveal-up text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl`}>
              Control Every Agent Run,
              <span className="text-emerald-300"> With One Click.</span>
            </h1>

            <p className="reveal-up max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Build production-ready orchestration dashboards that trigger, stop, and monitor AI workflows without losing observability. From mocked telemetry to full provider integrations, your run state always stays explicit.
            </p>

            <div className="reveal-up flex flex-wrap gap-3">
              <Link
                href="/product"
                className={`${display.className} rounded-2xl bg-emerald-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:scale-[1.02] hover:bg-emerald-200`}
              >
                Launch Control Center
              </Link>
              <Link
                href="/blog"
                className={`${display.className} rounded-2xl border border-slate-700 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500`}
              >
                Read Architecture Notes
              </Link>
            </div>
          </div>

          <div className="reveal-up rounded-3xl border border-slate-700/80 bg-slate-900/70 p-5 backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className={`${mono.className} text-xs uppercase tracking-[0.18em] text-slate-400`}>
                Live Workflow Snapshot
              </p>
              <span
                className={`${mono.className} rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.16em] ${statusClassMap[status]}`}
              >
                {status}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleStart}
                disabled={status === 'running' || status === 'queued' || status === 'stopping'}
                className={`${display.className} rounded-xl bg-emerald-300 px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-slate-950 transition hover:bg-emerald-200 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400`}
              >
                {status === 'queued' ? 'Queueing...' : 'Start'}
              </button>
              <button
                type="button"
                onClick={handleStop}
                disabled={status !== 'running' && status !== 'queued'}
                className={`${display.className} rounded-xl border border-slate-600 bg-slate-900 px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-slate-100 transition hover:border-orange-300 disabled:cursor-not-allowed disabled:border-slate-800 disabled:text-slate-500`}
              >
                {status === 'stopping' ? 'Stopping...' : 'Stop'}
              </button>
            </div>

            <p className={`${mono.className} mt-3 text-xs text-slate-400`}>
              Run duration: {runDurationSec}s
            </p>
            {errorMessage ? (
              <p className={`${mono.className} mt-1 text-xs text-rose-300`}>
                {errorMessage}
              </p>
            ) : null}

            <div className="mt-4 space-y-3">
              {metrics.map((item) => (
                <article
                  key={item.label}
                  className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4"
                >
                  <p className="text-sm text-slate-400">{item.label}</p>
                  <div className="mt-1 flex items-end justify-between gap-2">
                    <p className={`${display.className} text-2xl font-bold text-white`}>
                      {item.value}
                    </p>
                    <p className={`${mono.className} text-xs font-medium text-emerald-300`}>
                      {item.trend}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="reveal-up rounded-3xl border border-slate-800 bg-slate-900/60 p-6 transition hover:-translate-y-0.5 hover:border-emerald-300/50"
            >
              <h2 className={`${display.className} text-xl font-bold text-white`}>
                {feature.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{feature.desc}</p>
            </article>
          ))}
        </section>
      </div>

      <style jsx>{`
        .reveal-up {
          animation: reveal-up 0.7s ease both;
        }

        @keyframes reveal-up {
          0% {
            opacity: 0;
            transform: translateY(14px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  )
}
