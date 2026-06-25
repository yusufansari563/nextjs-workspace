import React from 'react'

export const dynamic = 'force-dynamic'

export default async function MerchantPage() {
  await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate a delay for loading state
  
  return <div>Merchant Page</div>;
}
