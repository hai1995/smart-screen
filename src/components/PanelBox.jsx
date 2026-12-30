export default function PanelBox({ title, en, extra, className = '', children }) {
  return (
    <div className={`panel ${className}`}>
      <div className="panel-head">
        <span className="mark" />
        <span className="title">{title}</span>
        {en && <span className="en">{en}</span>}
        <span className="extra">{extra}</span>
      </div>
      <div className="panel-body">{children}</div>
    </div>
  )
}
