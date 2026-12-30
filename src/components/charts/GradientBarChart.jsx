import { useMemo } from 'react'
import { useEChart } from '../../hooks/useEChart'
import {
  axisLabelStyle,
  axisLineStyle,
  barGradient,
  hexToRgba,
  splitLineStyle,
  tooltipStyle,
} from '../../charts/theme'

export default function GradientBarChart({
  categories,
  series,
  unit = '',
  showLegend = false,
  fontSize = 9,
}) {
  const isStack = series.length > 1

  const option = useMemo(
    () => ({
      backgroundColor: 'transparent',
      tooltip: {
        ...tooltipStyle,
        trigger: 'axis',
        axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(62, 230, 255, 0.06)' } },
        valueFormatter: (v) => `${v}${unit}`,
      },
      legend: showLegend
        ? {
            top: 2,
            right: 4,
            icon: 'roundRect',
            itemWidth: 11,
            itemHeight: 3,
            itemGap: 10,
            textStyle: { color: '#8fb6c6', fontSize: 10 },
          }
        : { show: false },
      grid: { left: 34, right: 12, top: showLegend ? 30 : 14, bottom: 20 },
      xAxis: {
        type: 'category',
        data: categories,
        axisLine: axisLineStyle,
        axisTick: { show: false },
        axisLabel: { ...axisLabelStyle, interval: 0, fontSize },
      },
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { ...axisLabelStyle, fontSize: 9 },
        splitLine: splitLineStyle,
      },
      series: series.map((s) => ({
        name: s.name,
        type: 'bar',
        stack: isStack ? 'total' : undefined,
        barWidth: isStack ? 12 : 10,
        barGap: '30%',
        itemStyle: {
          color: barGradient(s.color),
          borderRadius: isStack ? 2 : [3, 3, 0, 0],
          shadowBlur: 8,
          shadowColor: hexToRgba(s.color, 0.55),
        },
        emphasis: { itemStyle: { shadowBlur: 16, shadowColor: s.color } },
        data: s.data,
      })),
    }),
    [categories, series, unit, showLegend, fontSize, isStack],
  )

  const elRef = useEChart(option)
  return <div ref={elRef} className="chart" />
}
