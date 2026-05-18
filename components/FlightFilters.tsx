'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import { ChevronDown, Wifi, Briefcase, RotateCcw, Leaf } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { FlightFiltersState } from '@/lib/types'

export type { FlightFiltersState }

interface FilterSectionProps {
  title: string
  defaultOpen?: boolean
  children: ReactNode
}

interface ToggleChipProps {
  label: string
  icon?: LucideIcon
  active: boolean
  onChange: (v: boolean) => void
}

interface FlightFiltersProps {
  filters: FlightFiltersState
  onChange: (filters: FlightFiltersState) => void
}

function FilterSection({ title, defaultOpen = true, children }: FilterSectionProps) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-[hsl(var(--border))] pb-4 last:border-0">
      <button onClick={() => setOpen(o => !o)} className="flex items-center justify-between w-full py-2 text-sm font-semibold">
        {title}
        <ChevronDown className={cn('w-4 h-4 text-[hsl(var(--muted))] transition-transform', open && 'rotate-180')} />
      </button>
      {open && <div className="mt-2 space-y-2">{children}</div>}
    </div>
  )
}

function ToggleChip({ label, icon: Icon, active, onChange }: ToggleChipProps) {
  return (
    <button onClick={() => onChange(!active)} className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-all', active ? 'border-accent bg-accent/10 text-accent' : 'border-[hsl(var(--border))] text-[hsl(var(--muted))] hover:border-accent/30')}>
      {Icon && <Icon className="w-3 h-3" />}
      {label}
    </button>
  )
}

const AIRLINES = ['LATAM Airlines', 'Azul', 'Gol', 'TAP Air Portugal', 'Air France', 'Lufthansa', 'Emirates', 'Turkish Airlines']

export default function FlightFilters({ filters, onChange }: FlightFiltersProps) {
  const update = <K extends keyof FlightFiltersState>(key: K, val: FlightFiltersState[K]) =>
    onChange({ ...filters, [key]: val })

  return (
    <div className="space-y-4">
      <FilterSection title="Preço máximo">
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-[hsl(var(--muted))]">
            <span>R$0</span>
            <span className="font-semibold text-[hsl(var(--fg))]">R${filters.maxPrice?.toLocaleString('pt-BR') || '10.000'}</span>
          </div>
          <input type="range" min={0} max={10000} step={100} value={filters.maxPrice || 10000} onChange={e => update('maxPrice', Number(e.target.value))} className="w-full accent-accent" />
        </div>
      </FilterSection>

      <FilterSection title="Escalas">
        <div className="space-y-1.5">
          {[{ v: null, l: 'Qualquer' }, { v: 0, l: 'Direto' }, { v: 1, l: '1 escala' }, { v: 2, l: '2+ escalas' }].map(({ v, l }) => (
            <label key={l} className="flex items-center gap-2 cursor-pointer text-sm">
              <input type="radio" name="stops" checked={filters.stops === v} onChange={() => update('stops', v)} className="accent-accent" />
              {l}
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Companhias">
        <div className="space-y-1.5">
          {AIRLINES.map(a => (
            <label key={a} className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="checkbox"
                checked={filters.airlines ? filters.airlines.includes(a) : true}
                onChange={e => {
                  const curr = filters.airlines || AIRLINES
                  update('airlines', e.target.checked ? [...curr, a] : curr.filter(x => x !== a))
                }}
                className="accent-accent rounded"
              />
              {a}
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Extras">
        <div className="flex flex-wrap gap-2">
          <ToggleChip label="Wi-Fi" icon={Wifi} active={filters.wifi} onChange={v => update('wifi', v)} />
          <ToggleChip label="Reembolsável" icon={RotateCcw} active={filters.refundable} onChange={v => update('refundable', v)} />
          <ToggleChip label="Bagagem" icon={Briefcase} active={filters.baggage} onChange={v => update('baggage', v)} />
          <ToggleChip label="Eco" icon={Leaf} active={filters.eco} onChange={v => update('eco', v)} />
        </div>
      </FilterSection>
    </div>
  )
}
