import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

type Params = { params: Promise<{ id: string }> }

export async function GET(_: Request, { params }: Params) {
  try {
    const { id } = await params
    const trip = await prisma.trip.findUniqueOrThrow({ where: { id } })
    return NextResponse.json(trip)
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
}

export async function PATCH(req: Request, { params }: Params) {
  try {
    const { id } = await params
    const body = await req.json()
    const data = { ...body }
    if (data.departure_date) data.departure_date = new Date(data.departure_date)
    if (data.return_date) data.return_date = new Date(data.return_date)
    if (data.budget) data.budget = parseFloat(data.budget)
    const trip = await prisma.trip.update({ where: { id }, data })
    return NextResponse.json(trip)
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 })
  }
}

export async function DELETE(_: Request, { params }: Params) {
  try {
    const { id } = await params
    await prisma.trip.delete({ where: { id } })
    return new NextResponse(null, { status: 204 })
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
}
