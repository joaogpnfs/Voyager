import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

type Params = { params: Promise<{ id: string }> }

export async function PATCH(_: Request, { params }: Params) {
  try {
    const { id } = await params
    const current = await prisma.savedFlight.findUniqueOrThrow({ where: { id } })
    const updated = await prisma.savedFlight.update({
      where: { id },
      data: { is_alert_active: !current.is_alert_active },
    })
    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
}
