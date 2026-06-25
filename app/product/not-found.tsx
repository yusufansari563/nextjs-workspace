import React from 'react'
import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="relative isolate min-h-[70vh] overflow-hidden rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 p-8 text-slate-900 sm:p-12">
      <div className="absolute -left-20 top-10 h-52 w-52 rounded-full bg-amber-200/60 blur-3xl" />
      <div className="absolute -right-10 bottom-10 h-48 w-48 rounded-full bg-rose-200/60 blur-3xl" />

      <div className="relative mx-auto flex max-w-2xl flex-col gap-6">
        <p className="w-fit rounded-full border border-amber-300 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
          Product Area
        </p>

        <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
          Product Not Found
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
          This product page does not exist or may have been removed. Try another
          product route or return to the product index.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/product"
            className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Go To Product Home
          </Link>
          <Link
            href="/"
            className="rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-white"
          >
            Back To Site Home
          </Link>
        </div>
      </div>
    </main>
  )
}
