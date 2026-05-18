'use client'

import { useMemo } from 'react'
import { generateCalendarPrices } from '@/lib/mockFlights'
import { cn } from '@/lib/utils'

interface PriceCalendarProps {
  basePrice?: number
  onSelect?: (date: Date, price: number) => void
}

export default function PriceCalendar({ basePrice = 800, onSelect }: PriceCalendarProps) {
  const prices = useMemo(() => generateCalendarPrices(basePrice), [basePrice])
  const min = Math.min(...prices)
  const max = Math.max(...prices)

  const colorFor = (price: number): string => {
    const ratio = (price - min) / (max - min || 1)
    if (ratio < 0.33) return 'bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/20'
    if (ratio < 0.66) return 'bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 border-yellow-500/20'
    return 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20'
  }

  const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

  return (
    <div className="glass rounded-2xl p-4">
      <h3 className="text-sm font-semibold mb-3 text-[hsl(var(--muted))]">Calendário de preços</h3>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {days.map(d => <div key={d} className="text-center text-xs font-medium text-[hsl(var(--muted))]">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {prices.map((price, i) => {
          const date = new Date()
          date.setDate(date.getDate() + i)
          return (
            <button key={i} onClick={() => onSelect?.(date, price)} className={cn('rounded-lg border p-1 text-center hover:scale-105 transition-transform cursor-pointer', colorFor(price))}>
              <div className="text-xs font-medium">{date.getDate()}</div>
              <div className="text-[10px] font-semibold">R${(price / 1000).toFixed(1)}k</div>
            </button>
          )
        })}
      </div>
      <div className="flex items-center gap-3 mt-3 text-xs text-[hsl(var(--muted))]">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500" /> Barato</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-500" /> Médio</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500" /> Caro</span>
      </div>
    </div>
  )
}
