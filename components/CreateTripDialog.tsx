'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plane } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { tripsApi } from '@/lib/api'
import type { Airport } from '@/lib/airports'
import AirportAutocomplete from './AirportAutocomplete'

interface CreateTripDialogProps {
  open: boolean
  onClose: () => void
}

interface TripForm {
  title: string
  origin: Airport | null
  destination: Airport | null
  departure_date: string
  return_date: string
  passengers: number
  budget: string
  notes: string
  cover_image: string
}

const COVER_OPTIONS = [
  'https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=800&q=80',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
  'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80',
  'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=800&q=80',
]

const EMPTY_FORM: TripForm = {
  title: '', origin: null, destination: null,
  departure_date: '', return_date: '', passengers: 1, budget: '', notes: '', cover_image: COVER_OPTIONS[0],
}

export default function CreateTripDialog({ open, onClose }: CreateTripDialogProps) {
  const qc = useQueryClient()
  const [form, setForm] = useState<TripForm>(EMPTY_FORM)

  const mutation = useMutation({
    mutationFn: () => tripsApi.create({
      ...form,
      origin: form.origin ? `${form.origin.city} (${form.origin.iata})` : '',
      destination: form.destination ? `${form.destination.city} (${form.destination.iata})` : '',
    }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['trips'] })
      onClose()
      setForm(EMPTY_FORM)
    },
  })

  const set = <K extends keyof TripForm>(k: K, v: TripForm[K]) =>
    setForm(f => ({ ...f, [k]: v }))

  const valid = form.title && form.origin && form.destination && form.departure_date

  if (!open) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
        <motion.div initial={{ opacity: 0, scale: 0.95, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 16 }} className="relative w-full max-w-lg glass-strong rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2"><Plane className="w-5 h-5 text-accent" /><h2 className="text-lg font-semibold">Nova Viagem</h2></div>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[hsl(var(--fg)/0.06)] transition-colors"><X className="w-4 h-4" /></button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[hsl(var(--muted))] mb-1.5">Título da viagem</label>
                <input type="text" value={form.title} onChange={e => set('title', e.target.value)} placeholder="Ex: Férias em Paris 2025" className="w-full h-11 px-3 rounded-xl border border-[hsl(var(--border))] bg-white dark:bg-white/5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <AirportAutocomplete value={form.origin} onChange={v => set('origin', v)} label="Origem" placeholder="De onde?" />
                <AirportAutocomplete value={form.destination} onChange={v => set('destination', v)} label="Destino" placeholder="Para onde?" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[hsl(var(--muted))] mb-1.5">Ida</label>
                  <input type="date" value={form.departure_date} onChange={e => set('departure_date', e.target.value)} className="w-full h-11 px-3 rounded-xl border border-[hsl(var(--border))] bg-white dark:bg-white/5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[hsl(var(--muted))] mb-1.5">Volta</label>
                  <input type="date" value={form.return_date} onChange={e => set('return_date', e.target.value)} className="w-full h-11 px-3 rounded-xl border border-[hsl(var(--border))] bg-white dark:bg-white/5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[hsl(var(--muted))] mb-1.5">Passageiros</label>
                  <input type="number" min={1} max={20} value={form.passengers} onChange={e => set('passengers', Number(e.target.value))} className="w-full h-11 px-3 rounded-xl border border-[hsl(var(--border))] bg-white dark:bg-white/5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[hsl(var(--muted))] mb-1.5">Orçamento (R$)</label>
                  <input type="number" value={form.budget} onChange={e => set('budget', e.target.value)} placeholder="Opcional" className="w-full h-11 px-3 rounded-xl border border-[hsl(var(--border))] bg-white dark:bg-white/5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[hsl(var(--muted))] mb-1.5">Notas</label>
                <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={2} placeholder="Preferências, observações..." className="w-full px-3 py-2.5 rounded-xl border border-[hsl(var(--border))] bg-white dark:bg-white/5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-none" />
              </div>

              <div>
                <label className="block text-xs font-medium text-[hsl(var(--muted))] mb-2">Foto de capa</label>
                <div className="grid grid-cols-4 gap-2">
                  {COVER_OPTIONS.map(url => (
                    <button key={url} onClick={() => set('cover_image', url)} className={`rounded-lg overflow-hidden h-14 border-2 transition-all ${form.cover_image === url ? 'border-accent' : 'border-transparent'}`}>
                      <img src={url} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={onClose} className="flex-1 h-11 rounded-xl border border-[hsl(var(--border))] text-sm font-medium hover:bg-[hsl(var(--fg)/0.04)] transition-colors">Cancelar</button>
              <button onClick={() => mutation.mutate()} disabled={!valid || mutation.isPending} className="flex-1 h-11 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent-dark transition-colors glow-accent disabled:opacity-50 disabled:cursor-not-allowed">
                {mutation.isPending ? 'Criando...' : 'Criar Viagem'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
