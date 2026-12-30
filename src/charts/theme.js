import * as echarts from 'echarts'

export const palette = {
  cyan: '#3ee6ff',
  blue: '#4d8bff',
  purple: '#8b7cff',
  green: '#35e0a1',
  pink: '#ff5fa2',
  amber: '#ffb84d',
}

export const axisLabelStyle = { color: '#7fa8b8', fontSize: 10 }

export const axisLineStyle = {
  lineStyle: { color: 'rgba(85, 150, 175, 0.35)' },
}

export const splitLineStyle = {
  lineStyle: { color: 'rgba(85, 150, 175, 0.12)', type: 'dashed' },
}

export const tooltipStyle = {
  backgroundColor: 'rgba(6, 22, 34, 0.92)',
  borderColor: 'rgba(62, 181, 214, 0.45)',
  borderWidth: 1,
  textStyle: { color: '#cfe9f5', fontSize: 11 },
  extraCssText: 'box-shadow: 0 0 16px rgba(30,150,190,0.35); border-radius: 3px;',
}

/** 面积渐变 */
export function areaGradient(color, topAlpha = 0.5, bottomAlpha = 0) {
  return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: hexToRgba(color, topAlpha) },
    { offset: 1, color: hexToRgba(color, bottomAlpha) },
  ])
}

/** 柱状渐变 */
export function barGradient(color, reverse = false) {
  const stops = reverse
    ? [
        { offset: 0, color: hexToRgba(color, 0.15) },
        { offset: 1, color: hexToRgba(color, 0.95) },
      ]
    : [
        { offset: 0, color: hexToRgba(color, 0.95) },
        { offset: 1, color: hexToRgba(color, 0.12) },
      ]
  return new echarts.graphic.LinearGradient(0, reverse ? 1 : 0, 0, reverse ? 0 : 1, stops)
}

/** 水平渐变（甘特条） */
export function horizontalGradient(color, fromAlpha = 0.5, toAlpha = 1) {
  return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
    { offset: 0, color: hexToRgba(color, fromAlpha) },
    { offset: 1, color: hexToRgba(color, toAlpha) },
  ])
}

export function hexToRgba(hex, alpha = 1) {
  const value = hex.replace('#', '')
  const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value
  const int = parseInt(full, 16)
  const r = (int >> 16) & 255
  const g = (int >> 8) & 255
  const b = int & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
