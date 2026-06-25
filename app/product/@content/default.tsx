import React from 'react'
import Card from '../__component/Card'
import Link from 'next/link'

export default function ContentPage() {
  return (
    <Card>
      <div>Content Page default content</div>
      <Link href="/product/archive">Go to Archive</Link>
      </Card>
  )
}
