'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Plane, Moon, Sun, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavbarProps {
  dark: boolean
  setDark: () => void
}

const NAV = [
  { to: '/', label: 'Início' },
  { to: '/search', label: 'Buscar Voos' },
  { to: '/trips', label: 'Minhas Viagens' },
  { to: '/alerts', label: 'Alertas' },
]

export default function Navbar({ dark, setDark }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const isActive = (to: string): boolean =>
    to === '/' ? pathname === '/' : pathname.startsWith(to)

  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled ? 'nav-blur shadow-sm' : 'bg-transparent'
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold">
          <Plane className="w-5 h-5 text-accent" />
          <span>Voyager</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 relative">
          {NAV.map((item) => (
            <Link key={item.to} href={item.to}>
              <span className={cn(
                'relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 block',
                isActive(item.to) ? 'text-[hsl(var(--fg))]' : 'text-[hsl(var(--muted))] hover:text-[hsl(var(--fg))]'
              )}>
                {isActive(item.to) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-[hsl(var(--fg)/0.08)] rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={setDark}
            className="p-2 rounded-full hover:bg-[hsl(var(--fg)/0.06)] transition-colors"
          >
            <AnimatePresence mode="wait">
              {dark ? (
                <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Sun className="w-4 h-4" />
                </motion.div>
              ) : (
                <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Moon className="w-4 h-4" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
          <button className="md:hidden p-2 rounded-full hover:bg-[hsl(var(--fg)/0.06)] transition-colors" onClick={() => setMenuOpen(o => !o)}>
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden nav-blur border-t border-[hsl(var(--border))]"
          >
            <nav className="flex flex-col p-4 gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  href={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    'px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                    isActive(item.to)
                      ? 'bg-[hsl(var(--fg)/0.08)] text-[hsl(var(--fg))]'
                      : 'text-[hsl(var(--muted))] hover:text-[hsl(var(--fg))]'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
