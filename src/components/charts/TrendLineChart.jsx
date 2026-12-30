import { useMemo } from 'react'
import { useEChart } from '../../hooks/useEChart'
import { areaGradient, axisLabelStyle, axisLineStyle, splitLineStyle, tooltipStyle } from '../../charts/theme'

export default function TrendLineChart({
  categories,
  series,
  showLegend = true,
  unit = '',
  fontSize = 10,
}) {
  const option = useMemo(
    () => ({
      backgroundColor: 'transparent',
      color: series.map((s) => s.color),
      grid: { left: 38, right: 16, top: showLegend ? 32 : 14, bottom: 22 },
      legend: showLegend
        ? {
            top: 3,
            right: 6,
            icon: 'roundRect',
            itemWidth: 12,
            itemHeight: 3,
            itemGap: 12,
            textStyle: { color: '#8fb6c6', fontSize: 10 },
          }
        : { show: false },
      tooltip: {
        ...tooltipStyle,
        trigger: 'axis',
        axisPointer: { type: 'line', lineStyle: { color: 'rgba(62, 230, 255, 0.35)' } },
        valueFormatter: (v) => `${v}${unit}`,
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: categories,
        axisLine: axisLineStyle,
        axisTick: { show: false },
        axisLabel: { ...axisLabelStyle, fontSize, interval: 0, margin: 8 },
      },
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { ...axisLabelStyle, fontSize },
        splitLine: splitLineStyle,
      },
      series: series.map((s) => ({
        name: s.name,
        type: 'line',
        smooth: 0.45,
        smoothMonotone: 'x',
        showSymbol: false,
        symbol: 'circle',
        symbolSize: 4,
        lineStyle: { width: 1.9, color: s.color, shadowColor: s.color, shadowBlur: 12 },
        itemStyle: { color: s.color },
        areaStyle: { color: areaGradient(s.color, 0.4) },
        emphasis: { focus: 'series' },
        data: s.data,
      })),
    }),
    [categories, series, showLegend, unit, fontSize],
  )

  const elRef = useEChart(option)
  return <div ref={elRef} className="chart" />
}
