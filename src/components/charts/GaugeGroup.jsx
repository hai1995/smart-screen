import { useMemo } from 'react'
import { useEChart } from '../../hooks/useEChart'

export default function GaugeGroup({ items }) {
  const option = useMemo(() => {
    const step = 100 / items.length
    return {
      backgroundColor: 'transparent',
      series: items.map((item, i) => ({
        type: 'gauge',
        center: [`${step * i + step / 2}%`, '50%'],
        radius: '76%',
        startAngle: 90,
        endAngle: -270,
        min: 0,
        max: 100,
        progress: {
          show: true,
          roundCap: true,
          width: 5,
          itemStyle: { color: item.color, shadowBlur: 10, shadowColor: item.color },
        },
        axisLine: { lineStyle: { width: 5, color: [[1, 'rgba(70, 140, 170, 0.18)']] } },
        pointer: { show: false },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        anchor: { show: false },
        title: { offsetCenter: [0, '82%'], color: '#8fb6c6', fontSize: 9 },
        detail: {
          offsetCenter: [0, '2%'],
          formatter: '{value}%',
          color: item.color,
          fontSize: 13,
          fontWeight: 600,
        },
        data: [{ value: item.value, name: item.name }],
      })),
    }
  }, [items])

  const elRef = useEChart(option)
  return <div ref={elRef} className="chart" />
}
