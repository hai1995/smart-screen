import { ScanLine, ShieldCheck, Siren, Sprout, Wrench } from 'lucide-react'
import { footerModules } from '../data/mockData'

const MODULE_ICONS = {
  green: Sprout,
  maintenance: Wrench,
  enforcement: ShieldCheck,
  event: Siren,
  monitor: ScanLine,
}

export default function BottomDock({ active, onSelect }) {
  return (
    <nav
      className="pointer-events-auto absolute bottom-4 left-1/2 z-[1200] -translate-x-1/2"
      aria-label="业务模块"
    >
      <div className="glass-panel flex items-center gap-1 rounded-2xl p-1.5">
        {footerModules.map((module) => {
          const Icon = MODULE_ICONS[module.id]
          const isActive = active === module.id
          return (
            <button
              key={module.id}
              type="button"
              onClick={() => onSelect(module.id)}
              className={`flex items-center gap-2 rounded-xl px-3 py-2 text-[12px] transition-all duration-200 sm:px-4 ${
                isActive
                  ? 'brand-gradient font-semibold text-[#04131a] shadow-[0_8px_24px_-8px_rgba(52,211,153,0.75)]'
                  : 'text-slate-400 hover:bg-white/[0.06] hover:text-slate-200'
              }`}
            >
              <Icon size={15} strokeWidth={isActive ? 2.2 : 1.9} />
              <span className={isActive ? '' : 'hidden sm:inline'}>{module.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
