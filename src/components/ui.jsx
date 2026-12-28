import { useId } from 'react'
import { TrendingDown, TrendingUp } from 'lucide-react'

export function DeltaBadge({ value, className = '' }) {
  const negative = value.startsWith('-')
  const neutral = value.startsWith('0')
  const Icon = negative ? TrendingDown : TrendingUp
  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[10px] font-medium tabular-nums ${
        neutral
          ? 'bg-slate-400/10 text-slate-400'
          : negative
            ? 'bg-rose-400/10 text-rose-300'
            : 'bg-emerald-400/10 text-emerald-300'
      } ${className}`}
    >
      {!neutral && <Icon size={10} strokeWidth={2.2} />}
      {value}
    </span>
  )
}

export function ProgressBar({ value, className = '', barClassName = 'brand-gradient' }) {
  const width = Math.max(0, Math.min(100, value))
  return (
    <div className={`h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06] ${className}`}>
      <div
        className={`h-full rounded-full transition-all duration-700 ease-out ${barClassName}`}
        style={{ width: `${width}%` }}
      />
    </div>
  )
}

export function Gauge({ value }) {
  const gradientId = useId().replace(/:/g, '')
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const dash = (value / 100) * circumference

  return (
    <div className="relative h-[136px] w-[136px] shrink-0">
      <svg viewBox="0 0 136 136" className="h-full w-full -rotate-90">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <circle
          cx="68"
          cy="68"
          r={radius}
          fill="none"
          stroke="rgba(148,163,184,0.12)"
          strokeWidth="10"
        />
        <circle
          cx="68"
          cy="68"
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold tracking-tight text-white tabular-nums">
          {value}
          <span className="text-base font-medium text-emerald-300">%</span>
        </span>
        <span className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-slate-500">健康率</span>
      </div>
    </div>
  )
}

export function SectionCard({ icon: Icon, title, subtitle, action, children, className = '' }) {
  return (
    <section className={`glass-card rounded-2xl p-4 ${className}`}>
      <header className="mb-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          {Icon && (
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20">
              <Icon size={15} strokeWidth={2} />
            </span>
          )}
          <div className="min-w-0">
            <h3 className="truncate text-[13px] font-semibold tracking-wide text-slate-100">{title}</h3>
            {subtitle && (
              <p className="truncate text-[9px] font-medium uppercase tracking-[0.18em] text-slate-500">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {action}
      </header>
      {children}
    </section>
  )
}

export function ChartTooltip({ active, payload, label, unit = '' }) {
  if (!active || !payload?.length) return null
  return (
    <div className="min-w-[132px] rounded-xl border border-white/10 bg-[#071017]/95 px-3 py-2.5 shadow-2xl backdrop-blur-xl">
      {label && <p className="mb-1.5 text-[11px] font-medium text-slate-400">{label}</p>}
      <div className="space-y-1">
        {payload.map((item, index) => {
          const color = item.color || item.payload?.color || item.payload?.fill || '#34d399'
          const value =
            typeof item.value === 'number' ? item.value.toLocaleString('zh-CN') : item.value
          return (
            <div key={`${item.name}-${index}`} className="flex items-center gap-2 text-[11px]">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-slate-400">{item.name}</span>
              <span className="ml-auto pl-4 font-semibold tabular-nums text-slate-100">
                {value}
                {unit}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function rankTone(index) {
  if (index === 0) return 'bg-amber-400/20 text-amber-300'
  if (index === 1) return 'bg-slate-300/15 text-slate-200'
  if (index === 2) return 'bg-orange-400/15 text-orange-300'
  return 'bg-white/[0.05] text-slate-400'
}
