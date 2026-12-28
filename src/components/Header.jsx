import { useEffect, useState } from 'react'
import { Bell, CloudSun, TreePine } from 'lucide-react'

const WEEKDAYS = '日一二三四五六'

function pad(value) {
  return String(value).padStart(2, '0')
}

export default function Header() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const dateText = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} 周${
    WEEKDAYS[now.getDay()]
  }`
  const timeText = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`

  return (
    <header className="pointer-events-auto absolute inset-x-0 top-0 z-[1200] flex h-16 items-center justify-between gap-3 border-b border-white/[0.06] bg-gradient-to-b from-[#050c11]/95 via-[#050c11]/80 to-transparent px-4 backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <div className="brand-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-[0_10px_28px_-8px_rgba(52,211,153,0.65)]">
          <TreePine size={21} strokeWidth={2.2} className="text-[#04131a]" />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-[17px] font-semibold tracking-[0.1em] text-white sm:text-[19px]">
            XX 智慧园林平台
          </h1>
          <p className="mt-0.5 hidden text-[9px] font-medium uppercase tracking-[0.3em] text-emerald-300/60 sm:block">
            Smart Garden Command Center
          </p>
        </div>
      </div>

      <div className="hidden items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-[11px] text-slate-400 xl:flex">
        <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <span>城市园林数据中台</span>
        <span className="h-3 w-px bg-white/10" />
        <span className="text-emerald-300/80">实时同步中</span>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <div className="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 md:flex">
          <CloudSun size={16} className="text-amber-300" />
          <span className="text-[12px] font-medium text-slate-200">28°C</span>
          <span className="rounded-md bg-emerald-400/10 px-1.5 py-0.5 text-[10px] text-emerald-300">
            空气良
          </span>
        </div>

        <div className="hidden flex-col items-end leading-tight sm:flex">
          <span className="font-mono text-[13px] font-semibold tracking-wider text-slate-100 tabular-nums">
            {timeText}
          </span>
          <span className="text-[10px] text-slate-500 tabular-nums">{dateText}</span>
        </div>

        <button
          type="button"
          className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-300 transition-colors hover:border-emerald-400/30 hover:text-emerald-300"
          aria-label="消息通知"
        >
          <Bell size={16} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-amber-400 ring-2 ring-[#071017]" />
        </button>

        <div className="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] py-1 pl-1 pr-2.5 lg:flex">
          <span className="brand-gradient flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-bold text-[#04131a]">
            管
          </span>
          <span className="text-[12px] font-medium text-slate-200">管理员</span>
        </div>
      </div>
    </header>
  )
}
