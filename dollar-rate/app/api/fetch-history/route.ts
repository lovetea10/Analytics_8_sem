import { NextResponse } from 'next/server'
import * as iconv from 'iconv-lite'
import db from '@/lib/db'

const USD_CODE = 'R01235'

function formatDate(d: Date): string {
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const days = parseInt(searchParams.get('days') || '30')

    const endDate = new Date()
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)

    const url = `https://www.cbr.ru/scripts/XML_dynamic.asp?date_req1=${formatDate(startDate)}&date_req2=${formatDate(endDate)}&VAL_NM_RQ=${USD_CODE}`

    const response = await fetch(url, { cache: 'no-store' })
    const buffer = await response.arrayBuffer()
    const xmlText = iconv.decode(Buffer.from(buffer), 'win1251')

    const recordRegex = /<Record Date="(\d{2})\.(\d{2})\.(\d{4})"[^>]*>[\s\S]*?<Value>([\d,]+)<\/Value>/g

    const stmt = db.prepare(`
      INSERT INTO usd_rates (rate, date)
      VALUES (?, ?)
      ON CONFLICT(date) DO UPDATE SET rate = excluded.rate
    `)

    let savedCount = 0
    let match
    while ((match = recordRegex.exec(xmlText)) !== null) {
      const [, dd, mm, yyyy, rawValue] = match
      const date = `${yyyy}-${mm}-${dd}`
      const rate = parseFloat(rawValue.replace(',', '.'))
      stmt.run(rate, date)
      savedCount++
    }

    const totalCount = (db.prepare('SELECT COUNT(*) as count FROM usd_rates').get() as { count: number }).count

    return NextResponse.json({ success: true, saved: savedCount, totalRecords: totalCount })
  } catch (error) {
    console.error('fetch-history error:', error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
