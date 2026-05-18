import { NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import type { Trip } from '@prisma/client'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: Request) {
  const { trip }: { trip: Trip } = await req.json()
  if (!trip) return NextResponse.json({ error: 'trip required' }, { status: 400 })

  try {
    const prompt = `You are a luxury travel planner. Generate a detailed travel itinerary for this trip:
- Title: ${trip.title}
- From: ${trip.origin} → ${trip.destination}
- Dates: ${trip.departure_date} to ${trip.return_date || 'open'}
- Passengers: ${trip.passengers}
- Budget: ${trip.budget ? `R$${trip.budget}` : 'flexible'}
- Notes: ${trip.notes || 'none'}

Return ONLY valid JSON matching this schema:
{
  "itinerary": [{ "day": 1, "date": "YYYY-MM-DD", "title": "string", "activities": [{ "time": "HH:MM", "name": "string", "description": "string", "type": "sightseeing|food|transport|accommodation|leisure" }] }],
  "hotel": { "name": "string", "category": "string", "address": "string", "checkIn": "YYYY-MM-DD", "checkOut": "YYYY-MM-DD", "pricePerNight": 0, "amenities": [] },
  "flight": { "outbound": { "airline": "string", "flight": "string", "departure": "HH:MM", "arrival": "HH:MM", "duration": "string", "price": 0 }, "return": { "airline": "string", "flight": "string", "departure": "HH:MM", "arrival": "HH:MM", "duration": "string", "price": 0 } }
}`

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      messages: [{ role: 'user', content: prompt }],
    })

    const content = message.content[0]
    if (content.type !== 'text') throw new Error('Unexpected response type')
    const json = JSON.parse(content.text)
    return NextResponse.json(json)
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 })
  }
}
