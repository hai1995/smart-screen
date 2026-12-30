import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'

/**
 * ECharts 实例管理：初始化、响应 option 更新、监听容器尺寸
 */
export function useEChart(option) {
  const elRef = useRef(null)
  const chartRef = useRef(null)

  useEffect(() => {
    const el = elRef.current
    if (!el) return undefined
    const chart = echarts.init(el, null, { renderer: 'canvas' })
    chartRef.current = chart
    if (option) chart.setOption(option, true)
    const observer = new ResizeObserver(() => {
      if (chart) chart.resize()
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      chart.dispose()
      chartRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (chartRef.current && option) {
      chartRef.current.setOption(option, true)
    }
  }, [option])

  return elRef
}
