'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Calendar, Users, DollarSign, Heart } from 'lucide-react'
import { formatDate, formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { TripWithAI } from '@/lib/types'

interface TripCardProps {
  trip: TripWithAI
}

const STATUS_CONFIG: Record<string, { label: string; color: string }> = {
  planning: { label: 'Planejando', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
  booked: { label: 'Reservado', color: 'bg-green-500/10 text-green-600 dark:text-green-400' },
  ongoing: { label: 'Em andamento', color: 'bg-accent/10 text-accent' },
  completed: { label: 'Concluído', color: 'bg-[hsl(var(--muted)/0.2)] text-[hsl(var(--muted))]' },
}

const COVERS = [
  'https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=800&q=80',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
  'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80',
  'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=800&q=80',
]

export default function TripCard({ trip }: TripCardProps) {
  const status = STATUS_CONFIG[trip.status] || STATUS_CONFIG.planning
  const cover = trip.cover_image || COVERS[trip.id.charCodeAt(0) % COVERS.length]

  return (
    <Link href={`/trip?id=${trip.id}`}>
      <motion.div whileHover={{ y: -4, scale: 1.01 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }} className="glass rounded-2xl overflow-hidden cursor-pointer group">
        <div className="relative h-44 overflow-hidden">
          <img src={cover} alt={trip.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute top-3 right-3">
            <Heart className={cn('w-4 h-4', trip.is_favorite ? 'fill-red-500 text-red-500' : 'text-white/70')} />
          </div>
          <div className="absolute bottom-3 left-3">
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-black/30 text-white backdrop-blur-sm">{status.label}</span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-base mb-1 truncate">{trip.title}</h3>
          <p className="text-sm text-[hsl(var(--muted))] mb-3">{trip.origin} → {trip.destination}</p>
          <div className="flex items-center justify-between text-xs text-[hsl(var(--muted))]">
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDate(trip.departure_date)}</span>
            <span className="flex items-center gap-1"><Users className="w-3 h-3" />{trip.passengers}</span>
            {trip.budget && <span className="flex items-center gap-1 text-accent font-medium"><DollarSign className="w-3 h-3" />{formatPrice(trip.budget)}</span>}
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
