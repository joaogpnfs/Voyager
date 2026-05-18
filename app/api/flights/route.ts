import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const flights = await prisma.savedFlight.findMany({ orderBy: { createdAt: 'desc' } })
    return NextResponse.json(flights)
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const flight = await prisma.savedFlight.create({ data: body })
    return NextResponse.json(flight, { status: 201 })
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 })
  }
}
