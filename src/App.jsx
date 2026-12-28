import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import BottomDock from './components/BottomDock'
import Header from './components/Header'
import LeftPanel from './components/LeftPanel'
import MapCanvas from './components/MapCanvas'
import RightPanel from './components/RightPanel'
import { viewMeta } from './data/mockData'

export default function App() {
  const [activeView, setActiveView] = useState('facility')
  const [activeFooter, setActiveFooter] = useState('green')
  const [leftCollapsed, setLeftCollapsed] = useState(false)
  const [rightCollapsed, setRightCollapsed] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 1024,
  )

  return (
    <div className="relative h-full w-full overflow-hidden bg-canvas text-slate-100">
      <MapCanvas view={activeView} viewLabel={viewMeta[activeView].label} />
      <div className="map-vignette pointer-events-none absolute inset-0 z-[500]" />

      <Header />

      <LeftPanel
        activeView={activeView}
        onChangeView={setActiveView}
        collapsed={leftCollapsed}
        onToggle={() => setLeftCollapsed((value) => !value)}
      />

      <RightPanel
        activeView={activeView}
        collapsed={rightCollapsed}
        onToggle={() => setRightCollapsed((value) => !value)}
      />

      {leftCollapsed && (
        <button
          type="button"
          onClick={() => setLeftCollapsed(false)}
          className="glass-panel pointer-events-auto absolute left-4 top-[76px] z-[1160] flex h-9 w-9 items-center justify-center rounded-xl text-emerald-300 transition-colors hover:text-emerald-200"
          aria-label="展开功能面板"
        >
          <ChevronRight size={16} />
        </button>
      )}

      {rightCollapsed && (
        <button
          type="button"
          onClick={() => setRightCollapsed(false)}
          className="glass-panel pointer-events-auto absolute right-4 top-[76px] z-[1160] flex h-9 w-9 items-center justify-center rounded-xl text-emerald-300 transition-colors hover:text-emerald-200"
          aria-label="展开数据面板"
        >
          <ChevronLeft size={16} />
        </button>
      )}

      <BottomDock active={activeFooter} onSelect={setActiveFooter} />
    </div>
  )
}
