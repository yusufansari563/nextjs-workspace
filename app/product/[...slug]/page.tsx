import Link from 'next/link'
import { notFound } from 'next/navigation'

type ProductCatchAllPageProps = {
  params: Promise<{
    slug: string[]
  }>
}

export default async function ProductCatchAllPage({
  params,
}: ProductCatchAllPageProps) {
  const { slug } = await params
  const path = slug.join('/')

  if (path === 'archive') {
    return (
      <div>
        <h2>Product Archive</h2>
        <p>This is the children route for /product/archive.</p>
        <Link href="/product">Go back to Product</Link>
      </div>
    )
  }

  notFound()
}
