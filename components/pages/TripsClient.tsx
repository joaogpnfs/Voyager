'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Map } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import TripCard from '@/components/TripCard'
import EmptyState from '@/components/EmptyState'
import CreateTripDialog from '@/components/CreateTripDialog'
import { tripsApi } from '@/lib/api'

const STATUS_TABS = [
  { v: 'all', l: 'Todas' },
  { v: 'planning', l: 'Planejando' },
  { v: 'booked', l: 'Reservadas' },
  { v: 'ongoing', l: 'Em andamento' },
  { v: 'completed', l: 'Concluídas' },
]

export default function TripsClient() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [tab, setTab] = useState('all')

  const { data: trips = [], isLoading } = useQuery({
    queryKey: ['trips'],
    queryFn: tripsApi.list,
  })

  const filtered = tab === 'all' ? trips : trips.filter(t => t.status === tab)

  return (
    <div className="pt-16 min-h-screen px-4 py-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold">Minhas <span className="font-display italic text-gradient-accent">Viagens</span></h1>
          <p className="text-[hsl(var(--muted))] mt-1">{trips.length} viagem{trips.length !== 1 ? 's' : ''} no total</p>
        </div>
        <button onClick={() => setDialogOpen(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white font-medium hover:bg-accent-dark transition-colors glow-accent">
          <Plus className="w-4 h-4" /> Nova viagem
        </button>
      </div>

      <div className="flex items-center gap-1 p-1 glass rounded-xl w-fit mb-8 overflow-x-auto">
        {STATUS_TABS.map(({ v, l }) => (
          <button
            key={v}
            onClick={() => setTab(v)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${tab === v ? 'bg-[hsl(var(--fg)/0.08)] text-[hsl(var(--fg))]' : 'text-[hsl(var(--muted))] hover:text-[hsl(var(--fg))]'}`}
          >
            {l}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden">
              <div className="h-44 bg-[hsl(var(--fg)/0.07)] animate-pulse" />
              <div className="p-4 space-y-2">
                <div className="h-4 rounded bg-[hsl(var(--fg)/0.07)] animate-pulse w-3/4" />
                <div className="h-3 rounded bg-[hsl(var(--fg)/0.05)] animate-pulse w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={Map} title="Nenhuma viagem ainda" description="Crie sua primeira viagem e comece a planejar com IA." action={{ label: 'Nova viagem', onClick: () => setDialogOpen(true) }} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((trip, i) => (
            <motion.div key={trip.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <TripCard trip={trip} />
            </motion.div>
          ))}
        </div>
      )}

      <CreateTripDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </div>
  )
}
