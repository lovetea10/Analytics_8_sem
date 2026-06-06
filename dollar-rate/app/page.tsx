'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  TimeScale,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import 'chartjs-adapter-date-fns'
import { ru } from 'date-fns/locale'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  TimeScale
)

interface RateRow {
  rate: number
  date: string
}

interface HistoryData {
  rates: RateRow[]
  trend: string
  current: RateRow | null
}

type ToastMsg = { text: string; ok: boolean } | null

export default function Home() {
  const [rates, setRates]         = useState<RateRow[]>([])
  const [current, setCurrent]     = useState<RateRow | null>(null)
  const [trend, setTrend]         = useState('→ стабильно')
  const [loading, setLoading]     = useState(true)
  const [fetching, setFetching]   = useState(false)
  const [loadingH, setLoadingH]   = useState(false)
  const [error, setError]         = useState<string | null>(null)
  const [toast, setToast]         = useState<ToastMsg>(null)
  const toastTimer                = useRef<ReturnType<typeof setTimeout> | null>(null)

  const showToast = (text: string, ok = true) => {
    setToast({ text, ok })
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 3500)
  }

  const loadHistory = useCallback(async () => {
    try {
      const res  = await fetch('/api/usd-history')
      const data: HistoryData = await res.json()
      setRates(data.rates)
      setCurrent(data.current)
      setTrend(data.trend)
      setError(null)

      if (data.rates.length < 7) {
        const ok = window.confirm(
          `В базе всего ${data.rates.length} записей.\nЗагрузить историю за последний месяц?`
        )
        if (ok) await handleFetchHistory(30)
      }
    } catch {
      setError('Не удалось загрузить данные из базы')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadHistory() }, [loadHistory])

  const handleFetchRate = async () => {
    setFetching(true)
    setError(null)
    try {
      const res  = await fetch('/api/fetch-usd')
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      await loadHistory()
      showToast(`Курс обновлён: ${Number(data.rate).toFixed(2)} ₽`, true)
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Ошибка при обновлении'
      setError(msg)
      showToast(msg, false)
    } finally {
      setFetching(false)
    }
  }

  const handleFetchHistory = async (days: number) => {
    setLoadingH(true)
    setError(null)
    try {
      const res  = await fetch(`/api/fetch-history?days=${days}`)
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      await loadHistory()
      showToast(`Загружено ${data.saved} записей (всего в базе: ${data.totalRecords})`, true)
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Ошибка загрузки истории'
      setError(msg)
      showToast(msg, false)
    } finally {
      setLoadingH(false)
    }
  }

  const disabled = fetching || loadingH || loading

  /* ─── Chart data ─── */
  const chartData = {
    datasets: [
      {
        label: 'USD / RUB',
        data: rates.map(r => ({ x: new Date(r.date).getTime(), y: parseFloat(String(r.rate)) })),
        borderColor: '#22c55e',
        backgroundColor: 'rgba(34,197,94,0.06)',
        borderWidth: 2,
        pointRadius: rates.length > 60 ? 0 : 3,
        pointHoverRadius: 5,
        pointBackgroundColor: '#22c55e',
        fill: true,
        tension: 0.15,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index' as const, intersect: false },
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: 'Динамика курса доллара',
        color: '#3d4460',
        font: { size: 11, family: 'JetBrains Mono, monospace' },
        padding: { bottom: 12 },
      },
      tooltip: {
        backgroundColor: '#1c2030',
        borderColor: 'rgba(255,255,255,0.07)',
        borderWidth: 1,
        titleColor: '#6b7894',
        bodyColor: '#e8ecf4',
        titleFont: { size: 11, family: 'JetBrains Mono, monospace' },
        bodyFont: { size: 13, family: 'JetBrains Mono, monospace', weight: '600' as const },
        callbacks: {
          label: (ctx: { parsed: { y: number } }) => ` ${ctx.parsed.y.toFixed(4)} ₽`,
        },
      },
    },
    scales: {
      x: {
        type: 'time' as const,
        time: {
          unit: 'day' as const,
          tooltipFormat: 'dd MMM yyyy',
          displayFormats: { day: 'dd MMM' },
        },
        adapters: { date: { locale: ru } },
        ticks: {
          color: '#3d4460',
          font: { size: 10, family: 'JetBrains Mono, monospace' },
          maxTicksLimit: 14,
          maxRotation: 45,
        },
        grid: { color: 'rgba(255,255,255,0.03)' },
        title: {
          display: true,
          text: 'Дата',
          color: '#3d4460',
          font: { size: 10, family: 'JetBrains Mono, monospace' },
        },
      },
      y: {
        ticks: {
          color: '#3d4460',
          font: { size: 10, family: 'JetBrains Mono, monospace' },
          callback: (v: number | string) => `${Number(v).toFixed(0)} ₽`,
        },
        grid: { color: 'rgba(255,255,255,0.03)' },
        title: {
          display: true,
          text: 'Курс (₽)',
          color: '#3d4460',
          font: { size: 10, family: 'JetBrains Mono, monospace' },
        },
      },
    },
  }

  /* ─── Trend class ─── */
  const trendClass = trend.includes('рост')
    ? 'trend-badge trend-up'
    : trend.includes('падение')
    ? 'trend-badge trend-down'
    : 'trend-badge trend-flat'

  /* ─── Date display ─── */
  const displayDate = current?.date
    ? new Date(current.date).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })
    : '—'

  /* ─── Count bar text ─── */
  let countText = ''
  if (rates.length > 0) {
    const from = new Date(rates[0].date).toLocaleDateString('ru-RU')
    const to   = new Date(rates[rates.length - 1].date).toLocaleDateString('ru-RU')
    countText  = `Записей в базе: ${rates.length} · с ${from} по ${to}`
  }

  return (
    <div className="page-wrapper">
      {/* Header */}
      <header className="app-header">
        <h1>USD / RUB · Трекер курса</h1>
        <div className="header-dot" title="Live" />
      </header>

      {/* Error bar */}
      {error && (
        <div className="error-bar">⚠ {error}</div>
      )}

      {/* Rate card */}
      <div className="rate-card">
        <div className="rate-label">Курс Доллара США</div>

        <div className="rate-display">
          <span className="rate-value">
            {loading
              ? '—'
              : current
              ? Number(current.rate).toFixed(2)
              : '—'}
          </span>
          <span className="rate-currency">₽</span>
        </div>

        <div className="rate-meta">
          📅 {displayDate}
        </div>

        <div className="btns">
          <button
            className="btn btn-green"
            onClick={handleFetchRate}
            disabled={disabled}
          >
            {fetching ? <><span className="spinner" /> Загрузка...</> : '⟳ Обновить курс'}
          </button>
          <button
            className="btn btn-blue"
            onClick={() => handleFetchHistory(30)}
            disabled={disabled}
          >
            {loadingH ? <><span className="spinner" /> Загрузка...</> : '↑ Загрузить 30 дней'}
          </button>
          <button
            className="btn btn-purple"
            onClick={() => handleFetchHistory(90)}
            disabled={disabled}
          >
            {loadingH ? <><span className="spinner" /> Загрузка...</> : '↑ Загрузить 90 дней'}
          </button>
        </div>
      </div>

      {/* Chart card */}
      <div className="chart-card">
        <div className="chart-header">
          <div className="chart-title">История курса</div>
          <div className={trendClass}>Тренд (7 дн.): {trend}</div>
        </div>

        {rates.length === 0 ? (
          <div className="no-data">
            <div className="no-data-icon">◫</div>
            <span>Пока нет исторических данных</span>
            <span style={{ fontSize: '11px' }}>Нажмите «Загрузить 30 дней», чтобы добавить историю курса</span>
          </div>
        ) : (
          <div className="chart-wrap">
            <Line data={chartData} options={chartOptions} />
          </div>
        )}

        {countText && <div className="count-bar">{countText}</div>}
      </div>

      {/* Toast */}
      {toast && (
        <div
          className="toast"
          style={{ borderColor: toast.ok ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)' }}
        >
          {toast.ok ? '✓' : '✗'} {toast.text}
        </div>
      )}
    </div>
  )
}
