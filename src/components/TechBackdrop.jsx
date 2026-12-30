export default function TechBackdrop() {
  return (
    <div className="tech-backdrop" aria-hidden="true">
      <div className="layer glow" />
      <div className="layer grid" />
      <div className="layer dots" />

      {/* 电路纹理（左上 / 右下镜像） */}
      <svg className="circuit circuit-tl" viewBox="0 0 640 360" fill="none">
        <g stroke="rgba(92, 214, 255, 0.42)" strokeWidth="1.1">
          <path d="M-10 306 H150 L196 260 H320 L360 220 H560" />
          <path d="M-10 336 H120 L166 290 H250" />
          <path d="M96 -10 V96 L140 140 V236 L110 266" />
          <path d="M516 -10 V64 L470 110 H360" />
          <path d="M640 150 H540 L500 190 H430" />
        </g>
        <g stroke="rgba(92, 214, 255, 0.14)" strokeWidth="1" strokeDasharray="2 7">
          <path d="M-10 270 H190 L230 230 H420" />
          <path d="M60 -10 V150 L96 186 V282" />
        </g>
        <g fill="rgba(140, 240, 255, 0.85)">
          <circle cx="360" cy="220" r="2.2" />
          <circle cx="560" cy="220" r="2.2" />
          <circle cx="470" cy="110" r="2" />
          <circle cx="430" cy="190" r="2" />
          <circle cx="250" cy="290" r="2" />
        </g>
        <g stroke="rgba(92, 214, 255, 0.45)" strokeWidth="1">
          <rect x="300" y="252" width="26" height="16" rx="2" />
          <rect x="470" y="92" width="34" height="18" rx="2" />
          <rect x="86" y="176" width="20" height="14" rx="2" />
        </g>
      </svg>
      <svg className="circuit circuit-br" viewBox="0 0 640 360" fill="none">
        <g stroke="rgba(92, 214, 255, 0.42)" strokeWidth="1.1">
          <path d="M-10 306 H150 L196 260 H320 L360 220 H560" />
          <path d="M-10 336 H120 L166 290 H250" />
          <path d="M96 -10 V96 L140 140 V236 L110 266" />
          <path d="M516 -10 V64 L470 110 H360" />
          <path d="M640 150 H540 L500 190 H430" />
        </g>
        <g stroke="rgba(92, 214, 255, 0.14)" strokeWidth="1" strokeDasharray="2 7">
          <path d="M-10 270 H190 L230 230 H420" />
          <path d="M60 -10 V150 L96 186 V282" />
        </g>
        <g fill="rgba(140, 240, 255, 0.85)">
          <circle cx="360" cy="220" r="2.2" />
          <circle cx="560" cy="220" r="2.2" />
          <circle cx="470" cy="110" r="2" />
          <circle cx="430" cy="190" r="2" />
          <circle cx="250" cy="290" r="2" />
        </g>
        <g stroke="rgba(92, 214, 255, 0.45)" strokeWidth="1">
          <rect x="300" y="252" width="26" height="16" rx="2" />
          <rect x="470" y="92" width="34" height="18" rx="2" />
          <rect x="86" y="176" width="20" height="14" rx="2" />
        </g>
      </svg>

      {/* HUD 同心圆弧 */}
      <svg className="arc arc-bl" viewBox="0 0 480 480" fill="none">
        <g stroke="rgba(62, 230, 255, 0.16)">
          <circle cx="0" cy="480" r="240" strokeDasharray="1.5 8" />
          <circle cx="0" cy="480" r="330" />
          <circle cx="0" cy="480" r="420" strokeDasharray="1 14" />
        </g>
        <path d="M0 240 A240 240 0 0 1 240 480" stroke="rgba(62, 230, 255, 0.32)" strokeWidth="1.4" />
        <circle cx="240" cy="480" r="3" fill="rgba(120, 240, 255, 0.8)" />
      </svg>
      <svg className="arc arc-tr" viewBox="0 0 480 480" fill="none">
        <g stroke="rgba(62, 230, 255, 0.14)">
          <circle cx="480" cy="0" r="220" strokeDasharray="1.5 8" />
          <circle cx="480" cy="0" r="310" />
          <circle cx="480" cy="0" r="400" strokeDasharray="1 14" />
        </g>
        <path d="M480 220 A220 220 0 0 0 260 0" stroke="rgba(62, 230, 255, 0.28)" strokeWidth="1.4" />
        <circle cx="260" cy="0" r="3" fill="rgba(120, 240, 255, 0.7)" />
      </svg>

      {/* 四角边框与顶部光带 */}
      <span className="bracket tl" />
      <span className="bracket tr" />
      <span className="bracket bl" />
      <span className="bracket br" />
      <div className="toplight" />

      <div className="layer sweep" />
      <div className="layer vignette" />
    </div>
  )
}
