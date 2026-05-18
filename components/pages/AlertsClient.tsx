'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, BellOff, Plus, Trash2, X, TrendingDown, TrendingUp, Minus } from 'lucide-react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import type { SavedFlight } from '@prisma/client'
import { alertsApi } from '@/lib/api'
import { generatePriceHistory } from '@/lib/mockFlights'
import AirportAutocomplete from '@/components/AirportAutocomplete'
import EmptyState from '@/components/EmptyState'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { Airport } from '@/lib/airports'

type Direction = 'up' | 'down' | 'stable'

interface PredictionBadgeProps {
  label: string
  direction: Direction
}

interface AlertCardProps {
  alert: SavedFlight
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

interface AlertForm {
  origin: Airport | null
  destination: Airport | null
  target_price: string
  airline: string
}

function PredictionBadge({ label, direction }: PredictionBadgeProps) {
  const Icon = direction === 'up' ? TrendingUp : direction === 'down' ? TrendingDown : Minus
  const color = direction === 'down' ? 'text-green-600 dark:text-green-400 bg-green-500/10' : direction === 'up' ? 'text-red-500 bg-red-500/10' : 'text-[hsl(var(--muted))] bg-[hsl(var(--fg)/0.06)]'
  return (
    <span className={cn('flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full', color)}>
      <Icon className="w-3 h-3" /> {label}
    </span>
  )
}

function AlertCard({ alert, onToggle, onDelete }: AlertCardProps) {
  const [expanded, setExpanded] = useState(false)
  const history = generatePriceHistory(alert.price, 30)
  const predictions: Array<{ label: string; direction: Direction }> = [
    { label: 'Amanhã', direction: Math.random() > 0.5 ? 'down' : 'up' },
    { label: 'Semana', direction: Math.random() > 0.5 ? 'down' : 'up' },
    { label: 'Mês', direction: 'stable' },
  ]

  return (
    <motion.div layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl overflow-hidden">
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h3 className="font-semibold">{alert.origin} → {alert.destination}</h3>
              <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', alert.is_alert_active ? 'bg-green-500/10 text-green-600 dark:text-green-400' : 'bg-[hsl(var(--fg)/0.06)] text-[hsl(var(--muted))]')}>
                {alert.is_alert_active ? 'Ativo' : 'Pausado'}
              </span>
            </div>
            <p className="text-sm text-[hsl(var(--muted))]">{alert.airline}</p>
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <span className="text-xl font-bold text-gradient-accent">{formatPrice(alert.price)}</span>
              {alert.target_price && <span className="text-sm text-[hsl(var(--muted))]">Meta: {formatPrice(alert.target_price)}</span>}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => onToggle(alert.id)} className={cn('p-2 rounded-xl border transition-all', alert.is_alert_active ? 'border-green-500/30 bg-green-500/10 text-green-600' : 'border-[hsl(var(--border))] text-[hsl(var(--muted))] hover:border-accent/30')}>
              {alert.is_alert_active ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
            </button>
            <button onClick={() => onDelete(alert.id)} className="p-2 rounded-xl border border-[hsl(var(--border))] text-[hsl(var(--muted))] hover:border-red-500/30 hover:text-red-500 transition-all">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          {predictions.map(p => <PredictionBadge key={p.label} label={p.label} direction={p.direction} />)}
        </div>
        <button onClick={() => setExpanded(e => !e)} className="text-xs text-[hsl(var(--muted))] hover:text-[hsl(var(--fg))] mt-3 transition-colors">
          {expanded ? 'Ocultar gráfico' : 'Ver histórico de preços'}
        </button>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
            <div className="px-4 pb-4">
              <ResponsiveContainer width="100%" height={140}>
                <AreaChart data={history}>
                  <defs>
                    <linearGradient id={`grad-${alert.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(38 92% 50%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(38 92% 50%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} interval={6} />
                  <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={(v: number) => `R$${(v/1000).toFixed(1)}k`} />
                  <Tooltip contentStyle={{ background: 'hsl(220 20% 10%)', border: 'none', borderRadius: 8, fontSize: 12 }} formatter={(v: number) => [`R$${v.toLocaleString('pt-BR')}`, 'Preço']} />
                  <Area type="monotone" dataKey="price" stroke="hsl(38 92% 50%)" fill={`url(#grad-${alert.id})`} strokeWidth={2} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function AlertsClient() {
  const qc = useQueryClient()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [form, setForm] = useState<AlertForm>({ origin: null, destination: null, target_price: '', airline: '' })

  const set = <K extends keyof AlertForm>(k: K, v: AlertForm[K]) =>
    setForm(f => ({ ...f, [k]: v }))

  const { data: alerts = [], isLoading } = useQuery({ queryKey: ['alerts'], queryFn: alertsApi.list })

  const createMutation = useMutation({
    mutationFn: () => alertsApi.create({
      origin: form.origin ? `${form.origin.city} (${form.origin.iata})` : '',
      destination: form.destination ? `${form.destination.city} (${form.destination.iata})` : '',
      airline: form.airline || 'Qualquer companhia',
      price: Math.round(800 + Math.random() * 3000),
      departure_time: '08:00', arrival_time: '16:00', duration: '8h 00m', stops: 0,
      target_price: form.target_price ? parseFloat(form.target_price) : null,
    }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['alerts'] }); setDialogOpen(false) },
  })

  const toggleMutation = useMutation({ mutationFn: (id: string) => alertsApi.toggle(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['alerts'] }) })
  const deleteMutation = useMutation({ mutationFn: (id: string) => alertsApi.delete(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['alerts'] }) })

  const active = alerts.filter(a => a.is_alert_active)
  const totalSavings = alerts.reduce((s, a) => s + (a.target_price ? Math.max(0, a.price - a.target_price) : 0), 0)

  return (
    <div className="pt-16 min-h-screen px-4 py-8 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold">Alertas de <span className="font-display italic text-gradient-accent">Preço</span></h1>
          <p className="text-[hsl(var(--muted))] mt-1">Notificações quando o preço atingir sua meta</p>
        </div>
        <button onClick={() => setDialogOpen(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white font-medium hover:bg-accent-dark transition-colors glow-accent">
          <Plus className="w-4 h-4" /> Novo alerta
        </button>
      </div>

      {alerts.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[{ label: 'Alertas ativos', value: active.length }, { label: 'Total', value: alerts.length }, { label: 'Economia potencial', value: formatPrice(totalSavings) }].map(({ label, value }) => (
            <div key={label} className="glass rounded-xl p-3 text-center">
              <div className="font-bold text-lg text-gradient-accent">{value}</div>
              <div className="text-xs text-[hsl(var(--muted))]">{label}</div>
            </div>
          ))}
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">
          {[1,2].map(i => <div key={i} className="h-32 rounded-2xl bg-[hsl(var(--fg)/0.06)] animate-pulse" />)}
        </div>
      ) : alerts.length === 0 ? (
        <EmptyState icon={Bell} title="Sem alertas ativos" description="Crie um alerta para ser notificado quando o preço cair." action={{ label: 'Criar alerta', onClick: () => setDialogOpen(true) }} />
      ) : (
        <div className="space-y-3">
          {alerts.map(a => <AlertCard key={a.id} alert={a} onToggle={id => toggleMutation.mutate(id)} onDelete={id => deleteMutation.mutate(id)} />)}
        </div>
      )}

      <AnimatePresence>
        {dialogOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setDialogOpen(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 16 }} className="relative w-full max-w-md glass-strong rounded-2xl shadow-2xl p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2"><Bell className="w-5 h-5 text-accent" /><h2 className="text-lg font-semibold">Novo Alerta</h2></div>
                <button onClick={() => setDialogOpen(false)}><X className="w-4 h-4 text-[hsl(var(--muted))]" /></button>
              </div>
              <div className="space-y-4">
                <AirportAutocomplete value={form.origin} onChange={v => set('origin', v)} label="Origem" />
                <AirportAutocomplete value={form.destination} onChange={v => set('destination', v)} label="Destino" />
                <div>
                  <label className="block text-xs font-medium text-[hsl(var(--muted))] mb-1.5">Companhia (opcional)</label>
                  <input type="text" value={form.airline} onChange={e => set('airline', e.target.value)} placeholder="Qualquer companhia" className="w-full h-11 px-3 rounded-xl border border-[hsl(var(--border))] bg-white dark:bg-white/5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[hsl(var(--muted))] mb-1.5">Preço alvo (R$)</label>
                  <input type="number" value={form.target_price} onChange={e => set('target_price', e.target.value)} placeholder="Ex: 1500" className="w-full h-11 px-3 rounded-xl border border-[hsl(var(--border))] bg-white dark:bg-white/5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all" />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setDialogOpen(false)} className="flex-1 h-11 rounded-xl border border-[hsl(var(--border))] text-sm font-medium hover:bg-[hsl(var(--fg)/0.04)] transition-colors">Cancelar</button>
                <button onClick={() => createMutation.mutate()} disabled={!form.origin || !form.destination || createMutation.isPending} className="flex-1 h-11 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent-dark transition-colors glow-accent disabled:opacity-50">
                  {createMutation.isPending ? 'Criando...' : 'Criar alerta'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
