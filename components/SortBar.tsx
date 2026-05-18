'use client'

import { motion } from 'framer-motion'
import { DollarSign, Zap, Star, Leaf } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SortBarProps {
  value: string
  onChange: (key: string) => void
}

const SORTS: Array<{ key: string; label: string; icon: LucideIcon }> = [
  { key: 'price', label: 'Mais barato', icon: DollarSign },
  { key: 'duration', label: 'Mais rápido', icon: Zap },
  { key: 'score', label: 'Melhor opção', icon: Star },
  { key: 'carbon', label: 'Menor emissão', icon: Leaf },
]

export default function SortBar({ value, onChange }: SortBarProps) {
  return (
    <div className="flex items-center gap-1 p-1 glass rounded-xl overflow-x-auto">
      {SORTS.map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          className={cn('relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors duration-200', value === key ? 'text-[hsl(var(--fg))]' : 'text-[hsl(var(--muted))] hover:text-[hsl(var(--fg))]')}
        >
          {value === key && <motion.span layoutId="sort-pill" className="absolute inset-0 bg-[hsl(var(--fg)/0.08)] rounded-lg" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
          <Icon className="w-3.5 h-3.5 relative z-10" />
          <span className="relative z-10">{label}</span>
        </button>
      ))}
    </div>
  )
}
