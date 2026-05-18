'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, DollarSign, Plane, Hotel, ChevronDown, Clock, MapPin, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { formatPrice, formatDate, daysBetween } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { TripWithAI } from '@/lib/types'

interface TripDashboardProps {
  trip: TripWithAI
  onGenerateItinerary: () => void
  loading: boolean
}

interface StatCardProps {
  icon: LucideIcon
  label: string
  value: string
  accent?: boolean
}

interface CollapseSectionProps {
  title: string
  icon: LucideIcon
  children: ReactNode
}

function StatCard({ icon: Icon, label, value, accent }: StatCardProps) {
  return (
    <div className="glass rounded-xl p-4 flex items-center gap-3">
      <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', accent ? 'bg-accent/10' : 'bg-[hsl(var(--fg)/0.06)]')}>
        <Icon className={cn('w-5 h-5', accent ? 'text-accent' : 'text-[hsl(var(--muted))]')} />
      </div>
      <div>
        <div className="text-xs text-[hsl(var(--muted))]">{label}</div>
        <div className="font-semibold text-sm">{value}</div>
      </div>
    </div>
  )
}

function CollapseSection({ title, icon: Icon, children }: CollapseSectionProps) {
  const [open, setOpen] = useState(true)
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <button onClick={() => setOpen(o => !o)} className="flex items-center justify-between w-full p-4 hover:bg-[hsl(var(--fg)/0.03)] transition-colors">
        <div className="flex items-center gap-2 font-semibold"><Icon className="w-4 h-4 text-accent" />{title}</div>
        <ChevronDown className={cn('w-4 h-4 text-[hsl(var(--muted))] transition-transform', open && 'rotate-180')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
            <div className="px-4 pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function TripDashboard({ trip, onGenerateItinerary, loading }: TripDashboardProps) {
  const days = trip.departure_date && trip.return_date ? daysBetween(trip.departure_date, trip.return_date) : null
  const flightCost = (trip.flight_info?.outbound?.price ?? 0) + (trip.flight_info?.return?.price ?? 0)
  const hotelCost = (trip.hotel_info?.pricePerNight ?? 0) * (days ?? 1)
  const totalSpent = flightCost + hotelCost
  const remaining = (trip.budget ?? 0) - totalSpent

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={Calendar} label="Duração" value={days ? `${days} dias` : '—'} />
        <StatCard icon={DollarSign} label="Orçamento" value={trip.budget ? formatPrice(trip.budget) : '—'} accent />
        <StatCard icon={Plane} label="Voo" value={flightCost ? formatPrice(flightCost) : '—'} />
        <StatCard icon={Hotel} label="Hotel" value={hotelCost ? formatPrice(hotelCost) : '—'} />
      </div>

      {!trip.itinerary && (
        <button onClick={onGenerateItinerary} disabled={loading} className="w-full flex items-center justify-center gap-2 h-12 rounded-2xl bg-gradient-to-r from-accent to-accent-light text-white font-medium hover:opacity-90 transition-opacity glow-accent disabled:opacity-60">
          <Sparkles className="w-5 h-5" />
          {loading ? 'Gerando roteiro com IA...' : 'Gerar Roteiro com IA'}
        </button>
      )}

      {trip.itinerary && (
        <div className="space-y-3">
          <h3 className="font-semibold flex items-center gap-2"><Sparkles className="w-4 h-4 text-accent" />Roteiro</h3>
          {trip.itinerary.map(day => (
            <div key={day.day} className="glass rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center text-xs font-bold text-accent">{day.day}</div>
                <div>
                  <div className="font-medium text-sm">{day.title}</div>
                  <div className="text-xs text-[hsl(var(--muted))]">{formatDate(day.date)}</div>
                </div>
              </div>
              <div className="space-y-2 pl-9">
                {day.activities?.map((act, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <span className="text-xs text-[hsl(var(--muted))] font-mono mt-0.5 w-10 shrink-0">{act.time}</span>
                    <div>
                      <div className="font-medium">{act.name}</div>
                      <div className="text-xs text-[hsl(var(--muted))]">{act.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {trip.flight_info && (
        <CollapseSection title="Informações de voo" icon={Plane}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {(['outbound', 'return'] as const).map(leg => {
              const f = trip.flight_info![leg]
              if (!f) return null
              return (
                <div key={leg} className="p-3 rounded-xl bg-[hsl(var(--fg)/0.04)] space-y-1">
                  <div className="text-xs font-medium text-[hsl(var(--muted))] uppercase">{leg === 'outbound' ? 'Ida' : 'Volta'}</div>
                  <div className="font-semibold">{f.airline} · {f.flight}</div>
                  <div className="flex items-center gap-2 text-[hsl(var(--muted))]"><Clock className="w-3 h-3" />{f.departure} → {f.arrival} ({f.duration})</div>
                  <div className="text-accent font-semibold">{formatPrice(f.price)}</div>
                </div>
              )
            })}
          </div>
        </CollapseSection>
      )}

      {trip.hotel_info && (
        <CollapseSection title="Hospedagem" icon={Hotel}>
          <div className="p-3 rounded-xl bg-[hsl(var(--fg)/0.04)] space-y-2 text-sm">
            <div className="font-semibold">{trip.hotel_info.name} <span className="text-accent">★ {trip.hotel_info.category}</span></div>
            <div className="flex items-center gap-1 text-[hsl(var(--muted))]"><MapPin className="w-3 h-3" />{trip.hotel_info.address}</div>
            <div className="text-[hsl(var(--muted))]">{formatDate(trip.hotel_info.checkIn)} → {formatDate(trip.hotel_info.checkOut)}</div>
            <div className="text-accent font-semibold">{formatPrice(trip.hotel_info.pricePerNight)}/noite</div>
            <div className="flex flex-wrap gap-1 mt-2">
              {trip.hotel_info.amenities?.map(a => <span key={a} className="text-xs px-2 py-0.5 rounded-full bg-[hsl(var(--fg)/0.06)]">{a}</span>)}
            </div>
          </div>
        </CollapseSection>
      )}

      {(trip.budget ?? 0) > 0 && (
        <div className="glass rounded-2xl p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2"><DollarSign className="w-4 h-4 text-accent" />Resumo de gastos</h3>
          <div className="space-y-2 text-sm">
            {[{ label: 'Voos', value: flightCost }, { label: 'Hotel', value: hotelCost }].map(({ label, value }) => (
              <div key={label} className="flex justify-between text-[hsl(var(--muted))]"><span>{label}</span><span>{formatPrice(value)}</span></div>
            ))}
            <div className="border-t border-[hsl(var(--border))] pt-2 flex justify-between font-semibold"><span>Total</span><span>{formatPrice(totalSpent)}</span></div>
            <div className={cn('flex justify-between font-semibold', remaining >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-500')}>
              <span>Saldo restante</span><span>{formatPrice(remaining)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
