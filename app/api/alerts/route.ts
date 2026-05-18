import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const alerts = await prisma.savedFlight.findMany({
      where: { is_alert_active: true },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(alerts)
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const alert = await prisma.savedFlight.create({ data: { ...body, is_alert_active: true } })
    return NextResponse.json(alert, { status: 201 })
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 })
  }
}
