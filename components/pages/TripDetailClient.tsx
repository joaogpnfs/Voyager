'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { ArrowLeft, Heart, Plane } from 'lucide-react'
import { tripsApi, llmApi } from '@/lib/api'
import TripDashboard from '@/components/TripDashboard'
import { formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

const STATUS_LABELS: Record<string, { l: string; c: string }> = {
  planning: { l: 'Planejando', c: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
  booked: { l: 'Reservado', c: 'bg-green-500/10 text-green-600 dark:text-green-400' },
  ongoing: { l: 'Em andamento', c: 'bg-accent/10 text-accent' },
  completed: { l: 'Concluído', c: 'bg-[hsl(var(--muted)/0.2)] text-[hsl(var(--muted))]' },
}

export default function TripDetailClient() {
  const params = useSearchParams()
  const id = params.get('id')
  const router = useRouter()
  const qc = useQueryClient()

  const { data: trip, isLoading } = useQuery({
    queryKey: ['trip', id],
    queryFn: () => tripsApi.get(id!),
    enabled: !!id,
  })

  const updateMutation = useMutation({
    mutationFn: (data: Record<string, unknown>) => tripsApi.update(id!, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['trip', id] }),
  })

  const llmMutation = useMutation({
    mutationFn: () => llmApi.generateItinerary(trip!),
    onSuccess: (data) => updateMutation.mutate({ itinerary: data.itinerary, hotel_info: data.hotel, flight_info: data.flight }),
  })

  if (isLoading) {
    return (
      <div className="pt-16 min-h-screen px-4 py-8 max-w-4xl mx-auto">
        <div className="h-56 rounded-2xl bg-[hsl(var(--fg)/0.07)] animate-pulse mb-6" />
        {[1,2,3].map(i => <div key={i} className="h-20 mb-3 rounded-xl bg-[hsl(var(--fg)/0.05)] animate-pulse" />)}
      </div>
    )
  }

  if (!trip) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Plane className="w-10 h-10 text-[hsl(var(--muted))] mx-auto mb-3" />
          <p className="text-[hsl(var(--muted))]">Viagem não encontrada.</p>
        </div>
      </div>
    )
  }

  const status = STATUS_LABELS[trip.status] || STATUS_LABELS.planning
  const cover = trip.cover_image || 'https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=1200&q=80'

  return (
    <div className="pt-16 min-h-screen">
      <div className="relative h-64 sm:h-80">
        <img src={cover} alt={trip.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 px-4 flex flex-col justify-between py-4 sm:py-6">
          <button onClick={() => router.back()} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors w-fit">
            <ArrowLeft className="w-4 h-4" /> <span className="text-sm">Voltar</span>
          </button>
          <div className="flex items-end justify-between">
            <div>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-black/30 text-white backdrop-blur-sm mb-2 inline-block">
                {status.l}
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">{trip.title}</h1>
              <p className="text-white/70 mt-1">{trip.origin} → {trip.destination} · {formatDate(trip.departure_date)}</p>
            </div>
            <button onClick={() => updateMutation.mutate({ is_favorite: !trip.is_favorite })} className="p-2.5 rounded-xl bg-black/30 backdrop-blur-sm text-white hover:bg-black/50 transition-colors">
              <Heart className={cn('w-5 h-5', trip.is_favorite && 'fill-red-500 text-red-500')} />
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 border-b border-[hsl(var(--border))] glass-strong">
        <div className="max-w-4xl mx-auto flex items-center gap-3 flex-wrap">
          <span className="text-sm text-[hsl(var(--muted))]">Status:</span>
          {Object.entries(STATUS_LABELS).map(([v, { l, c }]) => (
            <button
              key={v}
              onClick={() => updateMutation.mutate({ status: v })}
              className={cn('text-xs font-medium px-3 py-1 rounded-full transition-all', trip.status === v ? c : 'bg-[hsl(var(--fg)/0.06)] text-[hsl(var(--muted))] hover:bg-[hsl(var(--fg)/0.1)]')}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <TripDashboard trip={trip} onGenerateItinerary={() => llmMutation.mutate()} loading={llmMutation.isPending || updateMutation.isPending} />
      </div>
    </div>
  )
}
