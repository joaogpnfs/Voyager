'use client'

import { motion } from 'framer-motion'
import { Plane, Wifi, Briefcase, RotateCcw, Bookmark, Leaf } from 'lucide-react'
import type { MockFlight } from '@/lib/mockFlights'
import { cn } from '@/lib/utils'

interface FlightCardProps {
  flight: MockFlight
  onSave?: (flight: MockFlight) => void
  saved?: boolean
}

export default function FlightCard({ flight, onSave, saved = false }: FlightCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className="glass rounded-2xl p-5 hover:glow-soft transition-all duration-300 group"
    >
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3 min-w-[140px]">
          <span className="text-2xl">{flight.airlineEmoji}</span>
          <div>
            <div className="text-sm font-semibold">{flight.airline}</div>
            <div className="text-xs text-[hsl(var(--muted))]">{flight.flightNumber}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-1 min-w-[200px] justify-center">
          <div className="text-right">
            <div className="text-xl font-bold">{flight.departure_time}</div>
            <div className="text-xs text-[hsl(var(--muted))]">{flight.origin}</div>
          </div>
          <div className="flex flex-col items-center flex-1 px-2">
            <div className="text-xs text-[hsl(var(--muted))] mb-1">{flight.duration}</div>
            <div className="relative w-full flex items-center">
              <div className="h-px flex-1 bg-[hsl(var(--border))]" />
              <Plane className="w-3.5 h-3.5 text-accent mx-1" />
              <div className="h-px flex-1 bg-[hsl(var(--border))]" />
            </div>
            <div className="text-xs text-[hsl(var(--muted))] mt-1">
              {flight.stops === 0 ? 'Direto' : flight.stops === 1 ? '1 escala' : `${flight.stops} escalas`}
            </div>
          </div>
          <div>
            <div className="text-xl font-bold">{flight.arrival_time}</div>
            <div className="text-xs text-[hsl(var(--muted))]">{flight.destination}</div>
          </div>
        </div>

        <div className="flex items-center gap-4 ml-auto">
          <div className="hidden sm:flex items-center gap-2 text-[hsl(var(--muted))]">
            {flight.hasWifi && <Wifi className="w-3.5 h-3.5" />}
            {flight.hasBaggage && <Briefcase className="w-3.5 h-3.5" />}
            {flight.isRefundable && <RotateCcw className="w-3.5 h-3.5" />}
            <span className="flex items-center gap-1 text-green-500"><Leaf className="w-3.5 h-3.5" /><span className="text-xs">{flight.carbon}kg</span></span>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-gradient-accent">R${flight.price.toLocaleString('pt-BR')}</div>
            <div className="text-xs text-[hsl(var(--muted))]">por pessoa R${flight.pricePerPerson.toLocaleString('pt-BR')}</div>
          </div>
          <div className="flex flex-col gap-2">
            <button onClick={() => onSave?.(flight)} className={cn('p-2 rounded-xl border transition-all duration-200', saved ? 'bg-accent/10 border-accent/30 text-accent' : 'border-[hsl(var(--border))] hover:border-accent/30 hover:text-accent')}>
              <Bookmark className={cn('w-4 h-4', saved && 'fill-current')} />
            </button>
            <button className="px-4 py-2 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent-dark transition-colors glow-accent">
              Selecionar
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
