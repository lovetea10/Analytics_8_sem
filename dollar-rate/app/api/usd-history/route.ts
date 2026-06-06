import { NextResponse } from 'next/server'
import db from '@/lib/db'

export async function GET() {
  try {
    const rows = db.prepare('SELECT rate, date FROM usd_rates ORDER BY date ASC').all() as { rate: number; date: string }[]

    let trend = '→ стабильно'
    if (rows.length >= 7) {
      const last7 = rows.slice(-7)
      const firstRate = last7[0].rate
      const lastRate = last7[last7.length - 1].rate
      const change = ((lastRate - firstRate) / firstRate) * 100
      if (change > 0.5) trend = '↗ рост'
      else if (change < -0.5) trend = '↘ падение'
    }

    return NextResponse.json({
      rates: rows,
      trend,
      current: rows.length > 0 ? rows[rows.length - 1] : null,
    })
  } catch (error) {
    console.error('usd-history error:', error)
    return NextResponse.json(
      { error: 'Не удалось загрузить историю' },
      { status: 500 }
    )
  }
}
