import { useEffect, useState } from 'react'

function compute(width, height) {
  if (typeof window === 'undefined') return { scale: 1, contentWidth: width }
  const scale = Math.min(window.innerWidth / width, window.innerHeight / height)
  return {
    scale,
    contentWidth: Math.max(width, Math.round(window.innerWidth / scale)),
  }
}

/**
 * 大屏自适应（参考 smart-port-digital-twin）：
 * - 以 1920x1080 设计稿为基准等比缩放，任意分辨率不变形
 * - 超宽屏（21:9 等）画布宽度随窗口扩展，中间列弹性铺满
 */
export function useFitScreen(width = 1920, height = 1080) {
  const [state, setState] = useState(() => compute(width, height))

  useEffect(() => {
    const update = () => setState(compute(width, height))
    update()
    window.addEventListener('resize', update)
    window.addEventListener('orientationchange', update)
    return () => {
      window.removeEventListener('resize', update)
      window.removeEventListener('orientationchange', update)
    }
  }, [width, height])

  return state
}
