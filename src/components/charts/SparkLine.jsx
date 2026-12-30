import { useMemo } from 'react'
import { useEChart } from '../../hooks/useEChart'
import { areaGradient } from '../../charts/theme'

export default function SparkLine({ data, color = '#3ee6ff' }) {
  const option = useMemo(
    () => ({
      animationDuration: 1200,
      grid: { left: 2, right: 2, top: 8, bottom: 2 },
      xAxis: {
        type: 'category',
        show: false,
        boundaryGap: false,
        data: data.map((_, i) => i),
      },
      yAxis: {
        type: 'value',
        show: false,
        min: (v) => v.min * 0.75,
        max: (v) => v.max * 1.02,
      },
      series: [
        {
          type: 'line',
          smooth: 0.5,
          symbol: 'none',
          lineStyle: { width: 1.6, color, shadowColor: color, shadowBlur: 10 },
          areaStyle: { color: areaGradient(color, 0.38) },
          data,
        },
      ],
    }),
    [data, color],
  )

  const elRef = useEChart(option)
  return <div ref={elRef} className="chart" />
}
