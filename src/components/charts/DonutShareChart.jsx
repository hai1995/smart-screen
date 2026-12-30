import { useMemo } from 'react'
import { useEChart } from '../../hooks/useEChart'
import { tooltipStyle } from '../../charts/theme'

export default function DonutShareChart({ data, total = '', unit = '' }) {
  const sum = useMemo(() => data.reduce((acc, item) => acc + item.value, 0), [data])

  const option = useMemo(
    () => ({
      backgroundColor: 'transparent',
      tooltip: {
        ...tooltipStyle,
        trigger: 'item',
        formatter: (params) =>
          `${params.name}: ${params.value.toLocaleString()} ${unit} (${params.percent}%)`,
      },
      title: {
        text: total,
        subtext: unit,
        left: '31%',
        top: '38%',
        textAlign: 'center',
        textStyle: {
          color: '#e6faff',
          fontSize: 17,
          fontWeight: 600,
          textShadowColor: 'rgba(62,230,255,0.75)',
          textShadowBlur: 14,
        },
        subtextStyle: { color: '#7fa8b8', fontSize: 10 },
      },
      series: [
        {
          type: 'pie',
          center: ['32%', '52%'],
          radius: ['58%', '80%'],
          padAngle: 2,
          avoidLabelOverlap: true,
          label: { show: false },
          labelLine: { show: false },
          itemStyle: {
            borderColor: 'rgba(4, 12, 20, 0.9)',
            borderWidth: 2,
            borderRadius: 3,
            shadowBlur: 12,
          },
          data: data.map((d) => ({
            name: d.name,
            value: d.value,
            itemStyle: { color: d.color, shadowColor: d.color },
          })),
        },
      ],
    }),
    [data, total, unit],
  )

  const elRef = useEChart(option)

  return (
    <div className="donut-wrap">
      <div ref={elRef} className="donut-chart" />
      <ul className="legend">
        {data.map((item) => (
          <li key={item.name}>
            <span
              className="dot"
              style={{ background: item.color, boxShadow: `0 0 8px ${item.color}` }}
            />
            <span className="name">{item.name}</span>
            <span className="percent num">
              {((item.value / (sum || 1)) * 100).toFixed(0)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
