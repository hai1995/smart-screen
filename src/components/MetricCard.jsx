import {
  Activity,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  HeartPulse,
  Leaf,
  Settings,
  Sprout,
  Trees,
  Wrench,
  Users,
} from 'lucide-react'
import SparkLine from './charts/SparkLine'

const ICON_MAP = {
  building: Building2,
  gear: Settings,
  heart: HeartPulse,
  activity: Activity,
  trees: Trees,
  leaf: Leaf,
  sprout: Sprout,
  wrench: Wrench,
  check: CheckCircle2,
  clipboard: ClipboardCheck,
  company: Users,
}

export default function MetricCard({
  title,
  en,
  value,
  unit,
  trend,
  up = true,
  icon = 'building',
  color = '#3ee6ff',
  spark = [],
}) {
  const Icon = ICON_MAP[icon] ?? Building2

  return (
    <div className="metric-card panel">
      <div className="card-top">
        <div
          className="icon"
          style={{
            color,
            borderColor: `${color}55`,
            background: `${color}12`,
            boxShadow: `inset 0 0 14px ${color}33`,
          }}
        >
          <Icon size={26} strokeWidth={1.5} />
        </div>
        <div className="titles">
          <div className="title">{title}</div>
          <div className="en">{en}</div>
        </div>
        <span className={`trend ${up ? '' : 'down'}`}>{trend}</span>
      </div>
      <div className="value-row">
        <span className="value num" style={{ textShadow: `0 0 18px ${color}88` }}>
          {value}
        </span>
        <span className="unit">{unit}</span>
      </div>
      <div className="spark">
        <SparkLine data={spark} color={color} />
      </div>
      <span className="corner" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
    </div>
  )
}
