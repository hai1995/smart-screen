import {
  Activity,
  BarChart3,
  Building2,
  ChevronRight,
  Gauge as GaugeIcon,
  Layers,
  Leaf,
  Trees,
  Wrench,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  ancientTreeData,
  deviceData,
  deviceDistribution,
  deviceHealth,
  deviceRunTotal,
  facilityTrendData,
  maintenanceCompanies,
  maintenanceSummary,
  treeSnapshot,
  treeTop5,
  treeTotal,
  viewMeta,
} from '../data/mockData'
import { ChartTooltip, DeltaBadge, Gauge, ProgressBar, SectionCard, rankTone } from './ui'

const deviceTotal = deviceDistribution.reduce((sum, item) => sum + item.value, 0)

const healthBreakdown = [
  { label: '运行正常', value: deviceHealth.normal, color: '#34d399', bar: 'bg-emerald-400' },
  { label: '需要关注', value: deviceHealth.attention, color: '#fbbf24', bar: 'bg-amber-400' },
  { label: '设备异常', value: deviceHealth.abnormal, color: '#fb7185', bar: 'bg-rose-400' },
]

const trendSeries = [
  { key: '新增设施', color: '#34d399' },
  { key: '改造提升', color: '#22d3ee' },
  { key: '拆除更新', color: '#fbbf24' },
]

function FacilityPanel() {
  return (
    <>
      <SectionCard
        icon={GaugeIcon}
        title="设备健康率"
        subtitle="Device Health"
        action={<DeltaBadge value={deviceHealth.change} />}
      >
        <div className="flex items-center gap-4">
          <Gauge value={deviceHealth.rate} />
          <div className="min-w-0 flex-1 space-y-3">
            {healthBreakdown.map((item) => (
              <div key={item.label}>
                <div className="mb-1.5 flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.label}
                  </span>
                  <span className="font-semibold text-slate-200 tabular-nums">{item.value}%</span>
                </div>
                <ProgressBar value={item.value} className="h-1" barClassName={item.bar} />
              </div>
            ))}
          </div>
        </div>
      </SectionCard>

      <SectionCard
        icon={BarChart3}
        title="设备运行情况"
        subtitle="Device Operations"
        action={
          <span className="rounded-md bg-white/[0.05] px-2 py-0.5 text-[10px] text-slate-400">
            近 7 个月
          </span>
        }
      >
        <div className="flex items-end justify-between gap-2">
          <div className="flex items-end gap-1.5">
            <span className="text-[26px] font-bold leading-none text-white tabular-nums">
              {deviceRunTotal}
            </span>
            <span className="pb-0.5 text-[11px] text-slate-500">次</span>
          </div>
          <div className="flex items-center gap-3 pb-0.5 text-[10px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              正常
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
              异常
            </span>
          </div>
        </div>
        <div className="mt-3 h-[164px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deviceData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }} barGap={2}>
              <defs>
                <linearGradient id="barNormal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="100%" stopColor="#0d9488" stopOpacity={0.65} />
                </linearGradient>
                <linearGradient id="barAbnormal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fb7185" />
                  <stop offset="100%" stopColor="#e11d48" stopOpacity={0.6} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" vertical={false} />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 10 }}
                dy={4}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 10 }}
                width={36}
              />
              <Tooltip
                content={<ChartTooltip />}
                cursor={{ fill: 'rgba(255,255,255,0.04)' }}
              />
              <Bar dataKey="正常" fill="url(#barNormal)" radius={[4, 4, 2, 2]} barSize={8} />
              <Bar dataKey="异常" fill="url(#barAbnormal)" radius={[4, 4, 2, 2]} barSize={8} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>

      <SectionCard icon={Layers} title="设备分布" subtitle="Device Distribution">
        <div className="relative h-[172px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={deviceDistribution}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={76}
                paddingAngle={3}
                stroke="none"
                cornerRadius={4}
              >
                {deviceDistribution.map((item) => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip unit=" 台" />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[9px] uppercase tracking-[0.18em] text-slate-500">设备总数</span>
            <span className="text-xl font-bold text-white tabular-nums">
              {deviceTotal.toLocaleString()}
            </span>
            <span className="text-[10px] text-slate-500">台</span>
          </div>
        </div>
        <div className="mt-2 space-y-1.5">
          {deviceDistribution.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between rounded-lg px-2 py-1.5 text-[11px] transition-colors hover:bg-white/[0.04]"
            >
              <span className="flex items-center gap-2 text-slate-300">
                <span
                  className="h-2 w-2 rounded-[4px]"
                  style={{ backgroundColor: item.color }}
                />
                {item.name}
              </span>
              <span className="flex items-center gap-3 tabular-nums">
                <span className="font-medium text-slate-200">
                  {item.value.toLocaleString()}
                </span>
                <span className="w-10 text-right text-slate-500">
                  {((item.value / deviceTotal) * 100).toFixed(1)}%
                </span>
              </span>
            </div>
          ))}
        </div>
      </SectionCard>
    </>
  )
}

function GreenPanel() {
  const maxTop = treeTop5[0].value
  const ancientTotal = ancientTreeData.reduce((sum, item) => sum + item.value, 0)

  return (
    <>
      <SectionCard
        icon={Trees}
        title="树木资源"
        subtitle="Tree Resources"
        action={<DeltaBadge value={treeTotal.change} />}
      >
        <p className="text-[11px] text-slate-500">树木总量</p>
        <div className="mt-1 flex items-end gap-1.5">
          <span className="text-[32px] font-bold leading-none tracking-tight text-white tabular-nums">
            {treeTotal.value}
          </span>
          <span className="pb-1 text-xs text-slate-400">{treeTotal.unit}</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {treeSnapshot.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2"
            >
              <p className="text-[10px] text-slate-500">{item.label}</p>
              <p className="mt-0.5 text-[15px] font-semibold text-slate-100 tabular-nums">
                {item.value}
                <span className="ml-1 text-[10px] font-normal text-slate-500">{item.unit}</span>
              </p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard icon={BarChart3} title="树种排行 TOP5" subtitle="Top Species">
        <div className="space-y-3">
          {treeTop5.map((item, index) => (
            <div key={item.name}>
              <div className="mb-1.5 flex items-center justify-between text-[12px]">
                <span className="flex items-center gap-2 text-slate-300">
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded text-[9px] font-bold ${rankTone(index)}`}
                  >
                    {index + 1}
                  </span>
                  {item.name}
                </span>
                <span className="font-medium text-slate-200 tabular-nums">
                  {item.value}
                  <span className="ml-1 text-[10px] text-slate-500">株</span>
                </span>
              </div>
              <ProgressBar
                value={(item.value / maxTop) * 100}
                barClassName={index === 0 ? 'brand-gradient' : 'bg-emerald-400/40'}
              />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        icon={Leaf}
        title="古树名木树龄"
        subtitle="Ancient Trees · 单位：株"
        action={
          <span className="rounded-md bg-white/[0.05] px-2 py-0.5 text-[10px] text-slate-400 tabular-nums">
            共 {ancientTotal.toLocaleString()}
          </span>
        }
      >
        <div className="h-[164px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={ancientTreeData}
              margin={{ top: 20, right: 4, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="ancientBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6ee7b7" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0.55} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" vertical={false} />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 10 }}
                interval={0}
                dy={4}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 10 }}
                width={36}
              />
              <Tooltip
                content={<ChartTooltip unit=" 株" />}
                cursor={{ fill: 'rgba(255,255,255,0.04)' }}
              />
              <Bar dataKey="value" name="古树数量" fill="url(#ancientBar)" radius={[6, 6, 2, 2]} barSize={22}>
                <LabelList dataKey="value" position="top" fill="#94a3b8" fontSize={10} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>
    </>
  )
}

function MaintenancePanel() {
  return (
    <>
      <SectionCard
        icon={Wrench}
        title="养护数量"
        subtitle="Maintenance Tasks"
        action={
          <span className="rounded-md bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
            本月
          </span>
        }
      >
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="flex items-end gap-1.5">
              <span className="text-[32px] font-bold leading-none text-white tabular-nums">
                {maintenanceSummary.total}
              </span>
              <span className="pb-0.5 text-xs text-slate-400">{maintenanceSummary.unit}</span>
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500">本月在管养护任务总量</p>
          </div>
          <div className="text-right">
            <span className="text-[22px] font-bold leading-none text-emerald-300 tabular-nums">
              {maintenanceSummary.completion}
              <span className="text-xs">%</span>
            </span>
            <p className="mt-1 text-[10px] text-slate-500">按时完成率</p>
          </div>
        </div>
        <ProgressBar value={maintenanceSummary.completion} className="mt-3" />
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2">
            <p className="text-[10px] text-slate-500">已完成</p>
            <p className="mt-0.5 text-[15px] font-semibold text-emerald-300 tabular-nums">
              {maintenanceSummary.completed}
              <span className="ml-1 text-[10px] font-normal text-slate-500">项</span>
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2">
            <p className="text-[10px] text-slate-500">进行中</p>
            <p className="mt-0.5 text-[15px] font-semibold text-cyan-300 tabular-nums">
              {maintenanceSummary.ongoing}
              <span className="ml-1 text-[10px] font-normal text-slate-500">项</span>
            </p>
          </div>
        </div>
      </SectionCard>

      <SectionCard icon={Activity} title="区域设施增减趋势" subtitle="Facility Trend">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-400">
          {trendSeries.map((item) => (
            <span key={item.key} className="flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.key}
            </span>
          ))}
        </div>
        <div className="mt-2 h-[172px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={facilityTrendData}
              margin={{ top: 6, right: 4, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="trendNew" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={0.32} />
                  <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="trendRenew" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.26} />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="trendRemove" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" vertical={false} />
              <XAxis
                dataKey="year"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 10 }}
                dy={4}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 10 }}
                width={36}
              />
              <Tooltip
                content={<ChartTooltip />}
                cursor={{ stroke: 'rgba(255,255,255,0.12)', strokeDasharray: '3 3' }}
              />
              <Area
                type="monotone"
                dataKey="新增设施"
                stroke="#34d399"
                strokeWidth={2}
                fill="url(#trendNew)"
                dot={false}
                activeDot={{ r: 3, strokeWidth: 0, fill: '#34d399' }}
              />
              <Area
                type="monotone"
                dataKey="改造提升"
                stroke="#22d3ee"
                strokeWidth={2}
                fill="url(#trendRenew)"
                dot={false}
                activeDot={{ r: 3, strokeWidth: 0, fill: '#22d3ee' }}
              />
              <Area
                type="monotone"
                dataKey="拆除更新"
                stroke="#fbbf24"
                strokeWidth={2}
                fill="url(#trendRemove)"
                dot={false}
                activeDot={{ r: 3, strokeWidth: 0, fill: '#fbbf24' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>

      <SectionCard
        icon={Building2}
        title="养护公司绩效"
        subtitle="Contractor Ranking"
        action={
          <span className="rounded-md bg-white/[0.05] px-2 py-0.5 text-[10px] text-slate-400">
            TOP {maintenanceCompanies.length}
          </span>
        }
      >
        <div className="space-y-2.5">
          {maintenanceCompanies.map((company, index) => (
            <div
              key={company.name}
              className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 transition-colors hover:border-emerald-400/20"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-bold ${rankTone(index)}`}
                  >
                    {index + 1}
                  </span>
                  <span className="truncate text-[12px] font-medium text-slate-100">
                    {company.name}
                  </span>
                </span>
                <span className="shrink-0 rounded-md bg-emerald-400/10 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-300 tabular-nums">
                  {company.score} 分
                </span>
              </div>
              <ProgressBar
                value={company.score}
                className="mt-2"
                barClassName={index === 0 ? 'brand-gradient' : 'bg-emerald-400/45'}
              />
              <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500 tabular-nums">
                <span>
                  完成 <span className="text-slate-300">{company.completed}</span>
                </span>
                <span>
                  任务 <span className="text-slate-300">{company.tasks}</span>
                </span>
                <span>
                  未完成 <span className="text-amber-300/90">{company.pending}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </>
  )
}

export default function RightPanel({ activeView, collapsed, onToggle }) {
  return (
    <aside
      className={`glass-panel pointer-events-auto absolute bottom-[84px] right-4 top-[76px] z-[1150] flex w-[344px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl transition-all duration-300 ease-out ${
        collapsed ? 'pointer-events-none translate-x-[calc(100%+2rem)] opacity-0' : ''
      }`}
    >
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="text-[12px] font-semibold tracking-[0.12em] text-slate-200">实时数据</span>
          <span className="rounded-md bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
            {viewMeta[activeView].label}
          </span>
        </div>
        <button
          type="button"
          onClick={onToggle}
          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-white/[0.06] hover:text-slate-200"
          aria-label="收起数据面板"
        >
          <ChevronRight size={15} />
        </button>
      </div>

      <div
        key={activeView}
        className="scroll-slim animate-panel-in min-h-0 flex-1 space-y-3 overflow-y-auto p-3"
      >
        {activeView === 'facility' && <FacilityPanel />}
        {activeView === 'green' && <GreenPanel />}
        {activeView === 'maintenance' && <MaintenancePanel />}
      </div>
    </aside>
  )
}
