import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const trips = await prisma.trip.findMany({ orderBy: { createdAt: 'desc' } })
    return NextResponse.json(trips)
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const trip = await prisma.trip.create({
      data: {
        ...body,
        departure_date: new Date(body.departure_date),
        return_date: body.return_date ? new Date(body.return_date) : null,
        passengers: body.passengers ?? 1,
        budget: body.budget ? parseFloat(body.budget) : null,
      },
    })
    return NextResponse.json(trip, { status: 201 })
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 })
  }
}
