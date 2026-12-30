import { useMemo } from 'react'
import { useEChart } from '../../hooks/useEChart'
import { hexToRgba, tooltipStyle } from '../../charts/theme'

export default function RadarChart({ indicators, data, showLegend = true }) {
  const option = useMemo(
    () => ({
      backgroundColor: 'transparent',
      tooltip: { ...tooltipStyle, trigger: 'item' },
      legend: showLegend
        ? {
            bottom: 2,
            left: 'center',
            icon: 'circle',
            itemWidth: 6,
            itemHeight: 6,
            itemGap: 16,
            textStyle: { color: '#8fb6c6', fontSize: 9 },
          }
        : { show: false },
      radar: {
        center: ['50%', '48%'],
        radius: '60%',
        indicator: indicators,
        axisName: { color: '#8fb6c6', fontSize: 9 },
        splitNumber: 4,
        splitLine: { lineStyle: { color: 'rgba(85, 150, 175, 0.18)' } },
        splitArea: {
          areaStyle: { color: ['rgba(22, 80, 105, 0.12)', 'rgba(8, 26, 38, 0.06)'] },
        },
        axisLine: { lineStyle: { color: 'rgba(85, 150, 175, 0.22)' } },
      },
      series: [
        {
          type: 'radar',
          symbolSize: 3,
          data: data.map((d) => ({
            value: d.value,
            name: d.name,
            lineStyle: { width: 1.6, color: d.color, shadowColor: d.color, shadowBlur: 8 },
            itemStyle: { color: d.color },
            areaStyle: { color: hexToRgba(d.color, 0.2) },
          })),
        },
      ],
    }),
    [indicators, data, showLegend],
  )

  const elRef = useEChart(option)
  return <div ref={elRef} className="chart" />
}
