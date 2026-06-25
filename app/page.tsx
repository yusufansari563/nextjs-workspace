import type { Metadata } from 'next'
import HomeLandingClient from './_components/home-landing-client'

type HomePageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>
}

function getFirstParamValue(value: string | string[] | undefined) {
  if (!value) {
    return ''
  }
  return Array.isArray(value) ? value[0] ?? '' : value
}

export async function generateMetadata({ searchParams }: HomePageProps): Promise<Metadata> {
  const params = (await searchParams) ?? {}
  const campaign = getFirstParamValue(params.campaign).trim()
  const view = getFirstParamValue(params.view).trim()

  const suffixParts = [campaign, view].filter(Boolean)
  const suffix = suffixParts.length > 0 ? ` - ${suffixParts.join(' | ')}` : ''

  const title = `Agentic Dashboard Home${suffix}`
  const description =
    suffixParts.length > 0
      ? `Launch and monitor AI workflows with telemetry enabled for ${suffixParts.join(' and ')}.`
      : 'Launch and monitor AI workflows with one-click control, token tracking, and state-aware observability.'

  return {
    title: {
      absolute: title,
    },
    description,
    keywords: ['agentic dashboard', 'workflow orchestration', 'token utilization', 'ai operations'],
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title,
      description,
      url: '/',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

export default function Page() {
  return <HomeLandingClient />
}