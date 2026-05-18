export interface MockFlight {
  id: string
  airline: string
  airlineEmoji: string
  flightNumber: string
  origin: string
  destination: string
  departure_time: string
  arrival_time: string
  duration: string
  durationMinutes: number
  stops: number
  price: number
  pricePerPerson: number
  cabin_class: string
  carbon: number
  hasWifi: boolean
  isRefundable: boolean
  hasBaggage: boolean
  score: number
}

export interface PricePoint {
  date: string
  price: number
}

const AIRLINES = [
  { name: 'LATAM Airlines', emoji: '🔵', code: 'LA' },
  { name: 'Azul', emoji: '💙', code: 'AD' },
  { name: 'Gol', emoji: '🟠', code: 'G3' },
  { name: 'TAP Air Portugal', emoji: '🇵🇹', code: 'TP' },
  { name: 'Air France', emoji: '🇫🇷', code: 'AF' },
  { name: 'Lufthansa', emoji: '🇩🇪', code: 'LH' },
  { name: 'Emirates', emoji: '🇦🇪', code: 'EK' },
  { name: 'Turkish Airlines', emoji: '🇹🇷', code: 'TK' },
  { name: 'KLM', emoji: '🇳🇱', code: 'KL' },
  { name: 'British Airways', emoji: '🇬🇧', code: 'BA' },
]

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function fmt(h: number, m: number): string {
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export function generateMockFlights(origin: string, destination: string, passengers = 1): MockFlight[] {
  const seed = (origin?.length || 3) + (destination?.length || 5)
  return Array.from({ length: 10 }, (_, i) => {
    const airline = AIRLINES[(i + seed) % AIRLINES.length]
    const stops = i < 4 ? 0 : i < 7 ? 1 : 2
    const durationH = stops === 0 ? randomBetween(2, 12) : stops === 1 ? randomBetween(8, 18) : randomBetween(14, 28)
    const durationM = randomBetween(0, 59)
    const depH = randomBetween(5, 22)
    const depM = randomBetween(0, 59)
    const basePrice = stops === 0 ? randomBetween(800, 2500) : stops === 1 ? randomBetween(500, 1800) : randomBetween(300, 1200)

    return {
      id: `mock-${i}-${Date.now()}`,
      airline: airline.name,
      airlineEmoji: airline.emoji,
      flightNumber: `${airline.code}${randomBetween(100, 9999)}`,
      origin,
      destination,
      departure_time: fmt(depH, depM),
      arrival_time: fmt((depH + durationH) % 24, (depM + durationM) % 60),
      duration: `${durationH}h ${durationM}m`,
      durationMinutes: durationH * 60 + durationM,
      stops,
      price: basePrice * passengers,
      pricePerPerson: basePrice,
      cabin_class: 'economy',
      carbon: stops === 0 ? randomBetween(150, 400) : randomBetween(200, 600),
      hasWifi: Math.random() > 0.4,
      isRefundable: Math.random() > 0.6,
      hasBaggage: Math.random() > 0.3,
      score: Math.round((10 - stops * 2) * (1 / (basePrice / 1000)) * 10) / 10,
    }
  })
}

export function generatePriceHistory(basePrice: number, days = 30): PricePoint[] {
  let price = basePrice
  return Array.from({ length: days }, (_, i) => {
    price = Math.max(200, price + (Math.random() - 0.48) * 80)
    const date = new Date()
    date.setDate(date.getDate() - (days - i))
    return {
      date: date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }),
      price: Math.round(price),
    }
  })
}

export function generateCalendarPrices(basePrice = 800, days = 28): number[] {
  return Array.from({ length: days }, () =>
    Math.round(Math.max(200, basePrice + (Math.random() - 0.4) * basePrice * 0.6))
  )
}
