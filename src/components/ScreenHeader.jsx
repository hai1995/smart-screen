import { headerStats, viewMeta } from '../data/mockData'

export default function ScreenHeader({ activeView, onChangeView }) {
  return (
    <header className="screen-header">
      {/* 左右 HUD 装饰 */}
      <svg className="hud hud-left" viewBox="0 0 240 64" preserveAspectRatio="none">
        <defs>
          <linearGradient id="hudGradL" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3ee6ff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#3ee6ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="26" cy="32" r="17" fill="none" stroke="rgba(62,230,255,0.45)" strokeWidth="1" />
        <circle cx="26" cy="32" r="10" fill="none" stroke="rgba(62,230,255,0.25)" strokeWidth="1" strokeDasharray="2 3" />
        <circle cx="26" cy="32" r="2.6" fill="#3ee6ff" />
        <path d="M48 20 h16 M48 32 h26 M48 44 h14" stroke="rgba(62,230,255,0.5)" strokeWidth="1.2" />
        <path d="M96 51 C140 51 160 13 214 13" fill="none" stroke="url(#hudGradL)" strokeWidth="1.4" />
        <path d="M96 55 C146 55 168 18 224 18" fill="none" stroke="url(#hudGradL)" strokeWidth="0.8" opacity="0.6" />
        <path d="M96 47 C134 47 152 9 204 9" fill="none" stroke="url(#hudGradL)" strokeWidth="0.8" opacity="0.4" />
      </svg>

      <svg className="hud hud-right" viewBox="0 0 240 64" preserveAspectRatio="none">
        <defs>
          <linearGradient id="hudGradR" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#3ee6ff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#3ee6ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="214" cy="32" r="17" fill="none" stroke="rgba(62,230,255,0.45)" strokeWidth="1" />
        <circle cx="214" cy="32" r="10" fill="none" stroke="rgba(62,230,255,0.25)" strokeWidth="1" strokeDasharray="2 3" />
        <circle cx="214" cy="32" r="2.6" fill="#3ee6ff" />
        <path d="M192 20 h-16 M192 32 h-26 M192 44 h-14" stroke="rgba(62,230,255,0.5)" strokeWidth="1.2" />
        <path d="M144 51 C100 51 80 13 26 13" fill="none" stroke="url(#hudGradR)" strokeWidth="1.4" />
        <path d="M144 55 C94 55 72 18 16 18" fill="none" stroke="url(#hudGradR)" strokeWidth="0.8" opacity="0.6" />
      </svg>

      <div className="title-block">
        <h1 className="title">XX 智慧园林数字孪生运营中心</h1>
        <p className="subtitle">SMART GARDEN · DIGITAL TWIN OPERATION CENTER</p>
      </div>

      {/* 业务视图切换 */}
      <div className="view-tabs" role="tablist" aria-label="业务视图">
        {Object.entries(viewMeta).map(([key, meta]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={activeView === key}
            onClick={() => onChangeView(key)}
            className={`view-tab ${activeView === key ? 'active' : ''}`}
          >
            {meta.label}
            <span className="en">{meta.en}</span>
          </button>
        ))}
      </div>

      {/* 顶部统计指标 */}
      <div className="stat-row">
        {headerStats.map((item) => (
          <div key={item.label} className="stat-chip">
            <div className="stat-value num">
              {item.value}
              <span className="unit">{item.unit}</span>
            </div>
            <div className="stat-label">{item.label}</div>
          </div>
        ))}
      </div>
    </header>
  )
}
