import { Suspense } from 'react'
import TripDetailClient from '@/components/pages/TripDetailClient'

export default function TripPage() {
  return (
    <Suspense fallback={<div className="pt-16 min-h-screen" />}>
      <TripDetailClient />
    </Suspense>
  )
}
