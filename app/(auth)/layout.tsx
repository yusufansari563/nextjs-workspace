import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    template: '%s | Auth',
    default: 'Auth',
  },
  robots: {
    index: false,
    follow: false,
  },
}

type AuthLayoutProps = {
  children: React.ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return children
}
