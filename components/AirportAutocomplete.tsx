'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, X, Clock } from 'lucide-react'
import { searchAirports } from '@/lib/airports'
import type { Airport } from '@/lib/airports'
import { cn } from '@/lib/utils'

interface AirportAutocompleteProps {
  value: Airport | null
  onChange: (airport: Airport | null) => void
  placeholder?: string
  label?: string
}

const STORAGE_KEY = 'voyager-recent-airports'

function getRecent(): Airport[] {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') } catch { return [] }
}

function saveRecent(airport: Airport) {
  const recent = getRecent().filter(a => a.iata !== airport.iata)
  localStorage.setItem(STORAGE_KEY, JSON.stringify([airport, ...recent].slice(0, 5)))
}

export default function AirportAutocomplete({ value, onChange, placeholder = 'Cidade ou aeroporto', label }: AirportAutocompleteProps) {
  const [query, setQuery] = useState(value?.city ? `${value.city} (${value.iata})` : '')
  const [results, setResults] = useState<Airport[]>([])
  const [open, setOpen] = useState(false)
  const [cursor, setCursor] = useState(-1)
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const search = useCallback((q: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    if (!q) { setResults(getRecent()); return }
    setLoading(true)
    debounceRef.current = setTimeout(() => {
      setResults(searchAirports(q))
      setLoading(false)
    }, 80)
  }, [])

  useEffect(() => {
    if (open && !query) setResults(getRecent())
  }, [open, query])

  const select = (airport: Airport) => {
    onChange(airport)
    setQuery(`${airport.city} (${airport.iata})`)
    saveRecent(airport)
    setOpen(false)
    setCursor(-1)
  }

  const clear = () => {
    setQuery('')
    onChange(null)
    setResults(getRecent())
    inputRef.current?.focus()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open) return
    if (e.key === 'ArrowDown') { e.preventDefault(); setCursor(c => Math.min(c + 1, results.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setCursor(c => Math.max(c - 1, 0)) }
    if (e.key === 'Enter' && cursor >= 0 && results[cursor]) select(results[cursor])
    if (e.key === 'Escape') { setOpen(false); setCursor(-1) }
  }

  useEffect(() => {
    if (cursor >= 0 && listRef.current) {
      const el = listRef.current.children[cursor] as Element | undefined
      el?.scrollIntoView({ block: 'nearest' })
    }
  }, [cursor])

  return (
    <div className="relative">
      {label && <label className="block text-xs font-medium text-[hsl(var(--muted))] mb-1.5">{label}</label>}
      <div className={cn(
        'flex items-center gap-2 px-3 h-11 rounded-xl border transition-all duration-200 bg-white dark:bg-white/5',
        open ? 'border-accent ring-2 ring-accent/20' : 'border-[hsl(var(--border))] hover:border-[hsl(var(--muted)/0.5)]'
      )}>
        <MapPin className="w-4 h-4 text-[hsl(var(--muted))] shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-[hsl(var(--muted))]"
          onChange={e => { setQuery(e.target.value); search(e.target.value); setOpen(true); setCursor(-1) }}
          onFocus={() => { setOpen(true); if (!query) setResults(getRecent()) }}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={handleKeyDown}
        />
        {query && (
          <button onClick={clear} className="p-0.5 rounded-full hover:bg-[hsl(var(--fg)/0.08)] transition-colors">
            <X className="w-3.5 h-3.5 text-[hsl(var(--muted))]" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && (results.length > 0 || loading) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 4 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 top-full mt-1.5 w-full glass-strong rounded-xl shadow-xl overflow-hidden"
          >
            {loading ? (
              <div className="p-3 space-y-2">
                {[1,2,3].map(i => <div key={i} className="h-10 rounded-lg bg-[hsl(var(--fg)/0.05)] animate-pulse" />)}
              </div>
            ) : (
              <ul ref={listRef} className="py-1 max-h-64 overflow-y-auto">
                {!query && results.length > 0 && (
                  <li className="px-3 py-1.5 flex items-center gap-1.5 text-xs text-[hsl(var(--muted))]">
                    <Clock className="w-3 h-3" /> Recentes
                  </li>
                )}
                {results.map((airport, i) => (
                  <li
                    key={airport.iata}
                    onMouseDown={() => select(airport)}
                    className={cn(
                      'px-3 py-2.5 flex items-center gap-3 cursor-pointer transition-colors text-sm',
                      cursor === i ? 'bg-accent/10' : 'hover:bg-[hsl(var(--fg)/0.04)]'
                    )}
                  >
                    <span className="text-lg">{airport.flag}</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">{airport.city}</div>
                      <div className="text-xs text-[hsl(var(--muted))] truncate">{airport.country} · {airport.name}</div>
                    </div>
                    <span className="text-xs font-mono font-bold text-accent bg-accent/10 px-1.5 py-0.5 rounded">
                      {airport.iata}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
