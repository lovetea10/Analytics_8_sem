import { NextResponse } from 'next/server'
import * as iconv from 'iconv-lite'
import db from '@/lib/db'

export async function GET() {
  try {
    const response = await fetch('https://www.cbr.ru/scripts/XML_daily.asp', {
      cache: 'no-store',
    })

    const buffer = await response.arrayBuffer()
    const xmlText = iconv.decode(Buffer.from(buffer), 'win1251')

    // Find USD block and extract Value
    let usdRate: number | null = null

    const usdBlockMatch = xmlText.match(
      /<Valute[^>]*>(?:(?!<\/Valute>)[\s\S])*?<CharCode>USD<\/CharCode>[\s\S]*?<Value>([\d,]+)<\/Value>[\s\S]*?<\/Valute>/
    )

    if (usdBlockMatch) {
      usdRate = parseFloat(usdBlockMatch[1].replace(',', '.'))
    }

    if (!usdRate) {
      // Fallback: find position of USD and grab the next Value tag
      const usdPos = xmlText.indexOf('<CharCode>USD</CharCode>')
      if (usdPos !== -1) {
        const snippet = xmlText.slice(usdPos, usdPos + 300)
        const valMatch = snippet.match(/<Value>([\d,]+)<\/Value>/)
        if (valMatch) usdRate = parseFloat(valMatch[1].replace(',', '.'))
      }
    }

    if (!usdRate) {
      return NextResponse.json(
        { success: false, error: 'USD rate not found in CBR response' },
        { status: 500 }
      )
    }

    const today = new Date().toISOString().split('T')[0]

    db.prepare(`
      INSERT INTO usd_rates (rate, date)
      VALUES (?, ?)
      ON CONFLICT(date) DO UPDATE SET rate = excluded.rate
    `).run(usdRate, today)

    return NextResponse.json({ success: true, rate: usdRate, date: today })
  } catch (error) {
    console.error('fetch-usd error:', error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
