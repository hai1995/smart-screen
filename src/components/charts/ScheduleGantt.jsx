import { useMemo } from 'react'
import { useEChart } from '../../hooks/useEChart'
import {
  axisLabelStyle,
  axisLineStyle,
  hexToRgba,
  horizontalGradient,
  splitLineStyle,
  tooltipStyle,
} from '../../charts/theme'

export default function ScheduleGantt({ rows }) {
  const option = useMemo(
    () => ({
      backgroundColor: 'transparent',
      tooltip: {
        ...tooltipStyle,
        trigger: 'axis',
        axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(62, 230, 255, 0.05)' } },
        formatter: (params) => {
          const row = rows[params[0].dataIndex]
          return `${row.name} · ${row.zone}<br/>开工 ${row.start}min · 时长 ${row.duration}min · 完成率 ${row.load}%`
        },
      },
      grid: { left: 104, right: 46, top: 18, bottom: 28 },
      xAxis: {
        type: 'value',
        min: 0,
        max: 640,
        interval: 80,
        axisLine: axisLineStyle,
        axisTick: { show: false },
        axisLabel: { ...axisLabelStyle, fontSize: 9 },
        splitLine: splitLineStyle,
      },
      yAxis: {
        type: 'category',
        data: rows.map((r) => r.name),
        axisLine: axisLineStyle,
        axisTick: { show: false },
        axisLabel: { ...axisLabelStyle, fontSize: 10, color: '#a9c9d7' },
      },
      series: [
        {
          name: '占位',
          type: 'bar',
          stack: 'plan',
          silent: true,
          barWidth: 12,
          itemStyle: { color: 'rgba(46, 120, 150, 0.07)', borderRadius: 6 },
          data: rows.map((r) => r.start),
          z: 1,
        },
        {
          name: '作业时长',
          type: 'bar',
          stack: 'plan',
          barWidth: 12,
          z: 2,
          itemStyle: {
            borderRadius: 6,
            shadowBlur: 14,
            shadowColor: 'rgba(62, 230, 255, 0.35)',
          },
          label: {
            show: true,
            position: 'insideRight',
            distance: 6,
            formatter: (p) => `${rows[p.dataIndex].load}%`,
            color: '#04121c',
            fontSize: 9,
            fontWeight: 600,
          },
          data: rows.map((r) => ({
            value: r.duration,
            itemStyle: {
              color: horizontalGradient(r.color),
              borderColor: hexToRgba(r.color, 0.9),
              borderWidth: 1,
            },
          })),
          markLine: {
            silent: true,
            symbol: 'none',
            lineStyle: { color: 'rgba(255, 95, 162, 0.65)', type: 'dashed', width: 1 },
            label: {
              formatter: '当前进度',
              color: '#ff9dc4',
              fontSize: 9,
              position: 'insideEndTop',
            },
            data: [{ xAxis: 300 }],
          },
        },
      ],
    }),
    [rows],
  )

  const elRef = useEChart(option)
  return <div ref={elRef} className="chart" />
}
