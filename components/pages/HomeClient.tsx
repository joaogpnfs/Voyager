'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Plane, Shield, Clock, Globe, CreditCard, HeadphonesIcon } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Destination {
  city: string
  country: string
  price: string
  flag: string
  img: string
}

interface Feature {
  icon: LucideIcon
  title: string
  desc: string
}

const DESTINATIONS: Destination[] = [
  { city: 'Paris', country: 'França', price: 'R$3.200', flag: '🇫🇷', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80' },
  { city: 'Tóquio', country: 'Japão', price: 'R$5.800', flag: '🇯🇵', img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80' },
  { city: 'Nova York', country: 'EUA', price: 'R$4.100', flag: '🇺🇸', img: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=600&q=80' },
  { city: 'Santorini', country: 'Grécia', price: 'R$6.500', flag: '🇬🇷', img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80' },
]

const FEATURES: Feature[] = [
  { icon: Plane, title: 'Busca inteligente', desc: 'Compare 500+ companhias aéreas em tempo real' },
  { icon: Shield, title: 'Reserva segura', desc: 'Pagamento protegido e garantia de reembolso' },
  { icon: Clock, title: 'Alertas de preço', desc: 'Notificações quando o preço cair no seu roteiro' },
  { icon: Globe, title: '190 países', desc: 'Destinos em todos os continentes do mundo' },
  { icon: CreditCard, title: 'Sem taxas ocultas', desc: 'Transparência total no preço final' },
  { icon: HeadphonesIcon, title: 'Suporte 24/7', desc: 'Atendimento em português a qualquer hora' },
]

export default function HomeClient() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center bg-grid-pattern">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-accent/20 blur-[100px]"
          />
          <motion.div
            animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-[120px]"
          />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm text-[hsl(var(--muted))]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Mais de 2 milhões de viagens planejadas
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl sm:text-7xl font-bold mb-6 leading-tight tracking-tight"
          >
            Planeje sua{' '}
            <span className="font-display italic text-gradient-accent">próxima</span>
            {' '}aventura
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg sm:text-xl text-[hsl(var(--muted))] mb-10 max-w-2xl mx-auto"
          >
            Busque voos, organize roteiros com IA e monitore preços — tudo em um só lugar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-3 flex-wrap"
          >
            <Link href="/search" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-white font-medium hover:bg-accent-dark transition-colors glow-accent">
              Buscar voos <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/trips" className="flex items-center gap-2 px-6 py-3 rounded-xl glass font-medium hover:bg-[hsl(var(--fg)/0.06)] transition-colors">
              Minhas viagens
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center gap-6 mt-16 flex-wrap"
          >
            {[{ v: '500+', l: 'companhias aéreas' }, { v: '190', l: 'países' }, { v: '24/7', l: 'suporte' }].map(({ v, l }) => (
              <div key={l} className="text-center">
                <div className="text-2xl font-bold text-gradient-accent">{v}</div>
                <div className="text-xs text-[hsl(var(--muted))]">{l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">Destinos em <span className="font-display italic text-gradient-accent">alta</span></h2>
          <p className="text-[hsl(var(--muted))]">Os lugares mais buscados esta semana</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DESTINATIONS.map((dest, i) => (
            <motion.div
              key={dest.city}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group cursor-pointer"
            >
              <Link href={`/search?to=${dest.city}`}>
                <div className="relative rounded-2xl overflow-hidden aspect-[3/4]">
                  <img src={dest.img} alt={dest.city} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div>
                      <div className="text-white font-bold text-lg">{dest.flag} {dest.city}</div>
                      <div className="text-white/70 text-sm">{dest.country}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-white/70">a partir de</div>
                      <div className="text-white font-bold">{dest.price}</div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">Por que <span className="font-display italic text-gradient-accent">Voyager</span>?</h2>
          <p className="text-[hsl(var(--muted))]">Tudo que você precisa para viajar com tranquilidade</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-6 hover:glow-soft transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <feat.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">{feat.title}</h3>
              <p className="text-sm text-[hsl(var(--muted))]">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto rounded-3xl bg-[hsl(var(--fg))] dark:bg-white/5 p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-accent/20 blur-[80px]" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-accent/10 blur-[80px]" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Pronto para a próxima <span className="font-display italic text-accent">aventura</span>?
            </h2>
            <p className="text-white/60 mb-8 max-w-lg mx-auto">Crie roteiros personalizados com IA em segundos.</p>
            <Link href="/trips" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-accent text-white font-medium hover:bg-accent-dark transition-colors glow-accent">
              Criar minha viagem <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[hsl(var(--border))] py-8 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm text-[hsl(var(--muted))] flex-wrap gap-4">
          <div className="flex items-center gap-2 font-display font-bold text-[hsl(var(--fg))]">
            <Plane className="w-4 h-4 text-accent" /> Voyager
          </div>
          <p>© 2025 Voyager. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
