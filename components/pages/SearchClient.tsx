'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search as SearchIcon, SlidersHorizontal, X, Users, ArrowRightLeft } from 'lucide-react'
import { useQueryClient } from '@tanstack/react-query'
import AirportAutocomplete from '@/components/AirportAutocomplete'
import FlightCard from '@/components/FlightCard'
import FlightFilters from '@/components/FlightFilters'
import SortBar from '@/components/SortBar'
import PriceCalendar from '@/components/PriceCalendar'
import SkeletonCard from '@/components/SkeletonCard'
import EmptyState from '@/components/EmptyState'
import { generateMockFlights } from '@/lib/mockFlights'
import type { MockFlight } from '@/lib/mockFlights'
import { flightsApi } from '@/lib/api'
import type { Airport } from '@/lib/airports'
import type { FlightFiltersState } from '@/lib/types'

interface SearchForm {
  origin: Airport | null
  destination: Airport | null
  date: string
  returnDate: string
  passengers: number
}

const DEFAULT_FILTERS: FlightFiltersState = {
  maxPrice: 10000, stops: null, airlines: null, wifi: false, refundable: false, baggage: false, eco: false,
}

export default function SearchClient() {
  const qc = useQueryClient()
  const [form, setForm] = useState<SearchForm>({ origin: null, destination: null, date: '', returnDate: '', passengers: 1 })
  const [results, setResults] = useState<MockFlight[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [filters, setFilters] = useState<FlightFiltersState>(DEFAULT_FILTERS)
  const [sort, setSort] = useState('price')
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set())
  const [showFilters, setShowFilters] = useState(false)
  const [showCalendar, setShowCalendar] = useState(false)

  const set = <K extends keyof SearchForm>(k: K, v: SearchForm[K]) =>
    setForm(f => ({ ...f, [k]: v }))

  const swapAirports = () => setForm(f => ({ ...f, origin: f.destination, destination: f.origin }))

  const handleSearch = () => {
    if (!form.origin || !form.destination) return
    setLoading(true)
    setSearched(true)
    setResults([])
    setTimeout(() => {
      setResults(generateMockFlights(form.origin!.iata, form.destination!.iata, form.passengers))
      setLoading(false)
    }, 1600)
  }

  const filtered = useMemo(() => {
    let r = [...results]
    if (filters.maxPrice) r = r.filter(f => f.price <= filters.maxPrice)
    if (filters.stops !== null) r = r.filter(f => f.stops <= filters.stops!)
    const airlines = filters.airlines
    if (airlines) r = r.filter(f => airlines.includes(f.airline))
    if (filters.wifi) r = r.filter(f => f.hasWifi)
    if (filters.refundable) r = r.filter(f => f.isRefundable)
    if (filters.baggage) r = r.filter(f => f.hasBaggage)
    if (filters.eco) r = r.filter(f => f.carbon < 250)
    return r.sort((a, b) => {
      if (sort === 'price') return a.price - b.price
      if (sort === 'duration') return a.durationMinutes - b.durationMinutes
      if (sort === 'score') return b.score - a.score
      if (sort === 'carbon') return a.carbon - b.carbon
      return 0
    })
  }, [results, filters, sort])

  const handleSave = async (flight: MockFlight) => {
    try {
      await flightsApi.save({
        origin: flight.origin, destination: flight.destination, airline: flight.airline,
        price: flight.pricePerPerson, departure_time: flight.departure_time,
        arrival_time: flight.arrival_time, duration: flight.duration, stops: flight.stops,
      })
      setSavedIds(s => new Set([...s, flight.id]))
      qc.invalidateQueries({ queryKey: ['flights'] })
    } catch (e) { console.error(e) }
  }

  return (
    <div className="pt-16 min-h-screen">
      {/* Search bar */}
      <div className="glass-strong border-b border-[hsl(var(--border))] px-4 py-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-3 items-end flex-wrap">
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
              <AirportAutocomplete value={form.origin} onChange={v => set('origin', v)} label="Origem" placeholder="De onde?" />
              <div className="relative">
                <button
                  onClick={swapAirports}
                  className="absolute -left-4 top-7 z-10 w-7 h-7 rounded-full glass border border-[hsl(var(--border))] flex items-center justify-center hover:border-accent/30 transition-colors"
                >
                  <ArrowRightLeft className="w-3 h-3" />
                </button>
                <AirportAutocomplete value={form.destination} onChange={v => set('destination', v)} label="Destino" placeholder="Para onde?" />
              </div>
            </div>

            <div className="flex gap-2 flex-wrap sm:flex-nowrap items-end">
              <div>
                <label className="block text-xs font-medium text-[hsl(var(--muted))] mb-1.5">Ida</label>
                <input type="date" value={form.date} onChange={e => set('date', e.target.value)} className="h-11 px-3 rounded-xl border border-[hsl(var(--border))] bg-white dark:bg-white/5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all" />
              </div>
              <div>
                <label className="block text-xs font-medium text-[hsl(var(--muted))] mb-1.5">Volta</label>
                <input type="date" value={form.returnDate} onChange={e => set('returnDate', e.target.value)} className="h-11 px-3 rounded-xl border border-[hsl(var(--border))] bg-white dark:bg-white/5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all" />
              </div>
              <div>
                <label className="block text-xs font-medium text-[hsl(var(--muted))] mb-1.5">Pass.</label>
                <div className="flex items-center gap-1 h-11 px-3 rounded-xl border border-[hsl(var(--border))] bg-white dark:bg-white/5">
                  <Users className="w-4 h-4 text-[hsl(var(--muted))]" />
                  <input type="number" min={1} max={9} value={form.passengers} onChange={e => set('passengers', Number(e.target.value))} className="w-8 bg-transparent text-sm outline-none" />
                </div>
              </div>
              <button
                onClick={handleSearch}
                disabled={!form.origin || !form.destination || loading}
                className="h-11 px-6 rounded-xl bg-accent text-white font-medium flex items-center gap-2 hover:bg-accent-dark transition-colors glow-accent disabled:opacity-50"
              >
                <SearchIcon className="w-4 h-4" />
                Buscar
              </button>
            </div>
          </div>

          <button onClick={() => setShowCalendar(c => !c)} className="text-xs text-[hsl(var(--muted))] hover:text-[hsl(var(--fg))] transition-colors mt-3">
            Ver calendário de preços
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showCalendar && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-b border-[hsl(var(--border))]">
            <div className="max-w-5xl mx-auto px-4 py-4">
              <PriceCalendar onSelect={(date) => set('date', date.toISOString().split('T')[0])} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {searched && (
        <div className="max-w-5xl mx-auto px-4 py-6">
          <div className="flex gap-6">
            <div className="hidden lg:block w-64 shrink-0">
              <div className="glass rounded-2xl p-4 sticky top-20">
                <h3 className="font-semibold mb-4">Filtros</h3>
                <FlightFilters filters={filters} onChange={setFilters} />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
                <div className="text-sm text-[hsl(var(--muted))]">{loading ? 'Buscando...' : `${filtered.length} voos encontrados`}</div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setShowFilters(true)} className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass text-sm">
                    <SlidersHorizontal className="w-3.5 h-3.5" /> Filtros
                  </button>
                  <SortBar value={sort} onChange={setSort} />
                </div>
              </div>
              <div className="space-y-3">
                {loading
                  ? Array.from({ length: 4 }, (_, i) => <SkeletonCard key={i} />)
                  : filtered.length === 0
                    ? <EmptyState icon={SearchIcon} title="Nenhum voo encontrado" description="Ajuste os filtros ou datas de viagem." />
                    : filtered.map(f => <FlightCard key={f.id} flight={f} onSave={handleSave} saved={savedIds.has(f.id)} />)
                }
              </div>
            </div>
          </div>
        </div>
      )}

      <AnimatePresence>
        {showFilters && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="absolute right-0 top-0 bottom-0 w-80 glass-strong p-6 overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Filtros</h3>
                <button onClick={() => setShowFilters(false)}><X className="w-4 h-4" /></button>
              </div>
              <FlightFilters filters={filters} onChange={setFilters} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
