"use client"

import { PricingTable } from '@clerk/nextjs'
import Upper from "../_components/Upper"

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <Upper />
      <div className="space-y-4">
        <h1 className="text-3xl font-bold dark:text-white">Billing & Plans</h1>
        <PricingTable />
      </div>
    </div>
  )
}
