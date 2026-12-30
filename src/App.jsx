import { useState } from 'react'
import { viewDashboards, viewMeta } from './data/mockData'
import { useFitScreen } from './hooks/useFitScreen'
import TechBackdrop from './components/TechBackdrop'
import ScreenHeader from './components/ScreenHeader'
import MetricCard from './components/MetricCard'
import PanelBox from './components/PanelBox'
import SceneViewer from './components/SceneViewer'
import MapCanvas from './components/MapCanvas'
import TrendLineChart from './components/charts/TrendLineChart'
import GradientBarChart from './components/charts/GradientBarChart'
import DonutShareChart from './components/charts/DonutShareChart'
import RadarChart from './components/charts/RadarChart'
import GaugeGroup from './components/charts/GaugeGroup'
import ScheduleGantt from './components/charts/ScheduleGantt'

const CHART_REGISTRY = {
  trend: TrendLineChart,
  donut: DonutShareChart,
  bars: GradientBarChart,
}

function TopChart({ chart }) {
  const Chart = CHART_REGISTRY[chart.type]
  if (!Chart) return null
  return <Chart {...chart.props} />
}

function RightPanel({ panel }) {
  return (
    <PanelBox title={panel.title} en={panel.en} extra={panel.extra}>
      <div className="right-stack">
        <div className="stack-item">
          <GradientBarChart {...panel.bars} />
        </div>
        <div className="stack-item">
          <RadarChart {...panel.radar} />
        </div>
        <div className="stack-item">
          <TrendLineChart {...panel.line} showLegend />
        </div>
        <div className="stack-item gauges">
          <GaugeGroup items={panel.gauges} />
        </div>
      </div>
    </PanelBox>
  )
}

export default function App() {
  const [activeView, setActiveView] = useState('facility')
  const [sceneMode, setSceneMode] = useState('twin')
  const { scale, contentWidth } = useFitScreen()
  const dashboard = viewDashboards[activeView]

  const screenClass = [
    'screen',
    contentWidth > 2100 ? 'is-wide' : '',
    contentWidth > 2400 ? 'is-ultrawide' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="screen-root">
      <div
        className={screenClass}
        style={{ width: `${contentWidth}px`, transform: `scale(${scale})` }}
      >
        <TechBackdrop />
        <ScreenHeader activeView={activeView} onChangeView={setActiveView} />

        <main className="layout">
          {/* 左侧核心指标 */}
          <aside className="col-left">
            {dashboard.metrics.map((card) => (
              <MetricCard key={`${activeView}-${card.id}`} {...card} />
            ))}
          </aside>

          {/* 中间：顶部图表 + 数字孪生场景 */}
          <section className="col-center">
            <div className="top-charts">
              {dashboard.topCharts.map((item) => (
                <PanelBox key={item.key} title={item.title} en={item.en} className="top-panel">
                  <TopChart chart={item.chart} />
                </PanelBox>
              ))}
            </div>

            <PanelBox
              title="园林数字孪生场景"
              en="DIGITAL TWIN SCENE"
              className="scene-panel"
              extra={
                <span className="scene-extra">
                  <span className="scene-toggle" role="group" aria-label="场景模式">
                    <button
                      type="button"
                      className={sceneMode === 'twin' ? 'active' : ''}
                      onClick={() => setSceneMode('twin')}
                    >
                      数字孪生
                    </button>
                    <button
                      type="button"
                      className={sceneMode === 'map' ? 'active' : ''}
                      onClick={() => setSceneMode('map')}
                    >
                      一张图
                    </button>
                  </span>
                  <span className="live-dot" />
                  {sceneMode === 'twin' ? '实时渲染' : 'GIS 图层'}
                </span>
              }
            >
              {sceneMode === 'twin' ? (
                <SceneViewer tags={dashboard.sceneTags} />
              ) : (
                <MapCanvas view={activeView} viewLabel={viewMeta[activeView].label} />
              )}
            </PanelBox>
          </section>

          {/* 右侧监测面板 */}
          <section className="col-right">
            {dashboard.panels.map((panel) => (
              <RightPanel key={`${activeView}-${panel.title}`} panel={panel} />
            ))}
          </section>
        </main>

        {/* 底部计划甘特图 */}
        <PanelBox
          title={dashboard.schedule.title}
          en={dashboard.schedule.en}
          extra={dashboard.schedule.extra}
          className="bottom-panel"
        >
          <ScheduleGantt rows={dashboard.schedule.rows} />
        </PanelBox>
      </div>
    </div>
  )
}
