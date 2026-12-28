import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Trees,
  Wrench,
} from 'lucide-react'
import {
  facilityGroups,
  greenSummary,
  indicatorData,
  maintenanceFeed,
  urbanGreenTotal,
  urbanGreenTypes,
  viewMeta,
} from '../data/mockData'
import { DeltaBadge, ProgressBar } from './ui'

const VIEW_ICONS = {
  facility: Building2,
  green: Trees,
  maintenance: Wrench,
}

const facilityTotal = facilityGroups.reduce(
  (sum, group) => sum + group.items.reduce((groupSum, item) => groupSum + item.count, 0),
  0,
)

function FacilityContent() {
  return (
    <>
      <div className="mb-2 flex items-center justify-between px-1">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
          设施分类
        </span>
        <span className="rounded-md bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300 tabular-nums">
          共 {facilityTotal.toLocaleString()} 项
        </span>
      </div>
      <div className="space-y-3">
        {facilityGroups.map((group) => (
          <div key={group.title}>
            <p className="mb-1 px-1 text-[10px] font-medium tracking-[0.12em] text-slate-600">
              {group.title}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-lg px-2 py-1.5 transition-colors hover:bg-white/[0.04]"
                >
                  <span className="flex items-center gap-2 text-[12px] text-slate-300">
                    <span className="h-1 w-1 rounded-full bg-emerald-400/60" />
                    {item.name}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-[12px] font-semibold text-slate-100 tabular-nums">
                      {item.count.toLocaleString()}
                    </span>
                    <DeltaBadge value={item.change} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function GreenContent() {
  const maxType = Math.max(...urbanGreenTypes.map((item) => item.value))

  return (
    <>
      <div className="grid gap-2">
        {greenSummary.map((item) => (
          <div key={item.label} className="glass-card rounded-xl px-3 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-500">{item.label}</span>
              {item.change && <DeltaBadge value={item.change} />}
            </div>
            <p className="mt-1 flex items-baseline gap-1">
              <span className="text-[20px] font-bold leading-none text-white tabular-nums">
                {item.value}
              </span>
              <span className="text-[11px] text-slate-500">{item.unit}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="mb-2 mt-4 flex items-center justify-between px-1">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
          城市地类概况
        </span>
        <span className="text-[10px] text-slate-600">单位：公顷</span>
      </div>
      <div className="space-y-1">
        {urbanGreenTypes.map((item) => (
          <div key={item.name} className="rounded-lg px-2 py-1.5 hover:bg-white/[0.04]">
            <div className="mb-1.5 flex items-center justify-between text-[12px]">
              <span className="text-slate-300">{item.name}</span>
              <span className="font-medium text-slate-200 tabular-nums">
                {item.value.toFixed(1)}
              </span>
            </div>
            <ProgressBar
              value={(item.value / maxType) * 100}
              className="h-1"
              barClassName="bg-gradient-to-r from-emerald-400/80 to-cyan-400/70"
            />
          </div>
        ))}
      </div>

      <div className="mb-2 mt-4 flex items-center justify-between px-1">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
          指标数据
        </span>
      </div>
      <div className="space-y-0.5">
        {indicatorData.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-white/[0.04]"
          >
            <span className="truncate text-[12px] text-slate-300">{item.name}</span>
            <span className="flex shrink-0 items-center gap-2">
              <span className="text-[12px] font-semibold text-slate-100 tabular-nums">
                {item.value}
              </span>
              <DeltaBadge value={item.change} />
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-emerald-400/20 bg-gradient-to-br from-emerald-400/10 to-cyan-400/[0.04] p-3">
        <p className="text-[11px] text-slate-400">{urbanGreenTotal.label}</p>
        <p className="mt-1 text-[22px] font-bold leading-none text-white tabular-nums">
          {urbanGreenTotal.value}
          <span className="ml-1 text-[11px] font-normal text-slate-400">
            {urbanGreenTotal.unit}
          </span>
        </p>
      </div>
    </>
  )
}

function MaintenanceContent() {
  return (
    <>
      <div className="mb-2 flex items-center justify-between px-1">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
          养护动态
        </span>
        <span className="flex items-center gap-1.5 text-[10px] text-emerald-300">
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
          实时更新
        </span>
      </div>
      <div className="relative space-y-2 pl-4 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-gradient-to-b before:from-emerald-400/40 before:via-white/10 before:to-transparent">
        {maintenanceFeed.map((item) => (
          <div key={`${item.name}-${item.time}`} className="glass-card relative rounded-xl p-3">
            <span className="absolute -left-[15px] top-4 h-2 w-2 rounded-full border-2 border-[#081219] bg-emerald-400" />
            <div className="flex items-start justify-between gap-2">
              <span className="text-[12px] font-medium text-slate-100">{item.name}</span>
              <span className="shrink-0 rounded-md bg-cyan-400/10 px-1.5 py-0.5 text-[10px] text-cyan-300">
                {item.type}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-400">{item.action}</p>
            <p className="mt-1.5 text-[10px] text-slate-600 tabular-nums">{item.time}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default function LeftPanel({ activeView, onChangeView, collapsed, onToggle }) {
  return (
    <aside
      className={`glass-panel pointer-events-auto absolute bottom-[84px] left-4 top-[76px] z-[1150] flex w-[300px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl transition-all duration-300 ease-out ${
        collapsed ? 'pointer-events-none -translate-x-[calc(100%+2rem)] opacity-0' : ''
      }`}
    >
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="text-[12px] font-semibold tracking-[0.12em] text-slate-200">功能视图</span>
        </div>
        <button
          type="button"
          onClick={onToggle}
          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-white/[0.06] hover:text-slate-200"
          aria-label="收起功能面板"
        >
          <ChevronLeft size={15} />
        </button>
      </div>

      <nav className="space-y-1.5 p-3">
        {Object.entries(viewMeta).map(([key, meta]) => {
          const Icon = VIEW_ICONS[key]
          const active = activeView === key
          return (
            <button
              key={key}
              type="button"
              onClick={() => onChangeView(key)}
              className={`group relative flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all duration-200 ${
                active
                  ? 'border-emerald-400/30 bg-emerald-400/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                  : 'border-transparent hover:border-white/10 hover:bg-white/[0.04]'
              }`}
            >
              {active && (
                <span className="absolute inset-y-2.5 left-0 w-0.5 rounded-full bg-emerald-300" />
              )}
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                  active
                    ? 'brand-gradient text-[#04131a]'
                    : 'bg-white/[0.05] text-slate-400 group-hover:text-slate-200'
                }`}
              >
                <Icon size={17} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span
                    className={`text-[13px] font-medium ${active ? 'text-white' : 'text-slate-300'}`}
                  >
                    {meta.label}
                  </span>
                  <span
                    className={`text-[9px] uppercase tracking-[0.16em] ${
                      active ? 'text-emerald-300/70' : 'text-slate-600'
                    }`}
                  >
                    {meta.eyebrow}
                  </span>
                </span>
                <span className="mt-0.5 block truncate text-[11px] text-slate-500">
                  {meta.description}
                </span>
              </span>
              <ChevronRight
                size={14}
                className={active ? 'text-emerald-300' : 'text-slate-600'}
              />
            </button>
          )
        })}
      </nav>

      <div key={activeView} className="animate-panel-in scroll-slim min-h-0 flex-1 overflow-y-auto border-t border-white/[0.06] p-3">
        {activeView === 'facility' && <FacilityContent />}
        {activeView === 'green' && <GreenContent />}
        {activeView === 'maintenance' && <MaintenanceContent />}
      </div>
    </aside>
  )
}
