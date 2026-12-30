# XX 智慧园林数字孪生运营中心

基于 React 19 + Vite + Tailwind CSS v4 构建的智慧园林可视化大屏，参考 `smart-port-digital-twin` 的大屏实现，围绕「设施概况」「绿化概况」「养护情况」三个业务视图，提供 1920×1080 等比自适应布局、科技风 HUD 视觉、ECharts 数据可视化、Three.js 数字孪生场景与 Leaflet 一张图。

## ✨ 功能特性

- **大屏自适应**：以 1920×1080 设计稿等比缩放，21:9 / 超宽屏自动拓展中间列
- **科技风 HUD 视觉**：网格、电路纹理、同心圆弧、四角边框、扫描光与面板角标
- **三类业务视图**：顶部标签切换设施概况 / 绿化概况 / 养护情况，指标、图表、场景标注与计划联动
- **ECharts 图表**：渐变面积折线、渐变柱状、环形占比、雷达、仪表盘、Spark 迷你趋势与甘特图
- **园林数字孪生场景**：Three.js 程序化园林场景（园林岛、亭阁、水景、树木、流光主路、WebGL 泛光与 3D 空间标注），WebGL 不可用时自动降级为 2D 沙盘预览
- **一张图地图**：Leaflet + Esri 暗色底图，自定义发光标记、区域图层与地图工具栏，可随时在场景面板切换
- **底部计划甘特**：按视图展示巡检 / 绿化提升 / 养护作业计划

## 🛠️ 技术栈

- **前端框架**：React 19
- **构建工具**：Vite 7
- **样式方案**：Tailwind CSS v4 + 大屏 HUD 定制样式
- **图标**：lucide-react
- **图表**：ECharts 5
- **数字孪生**：Three.js 0.170（OrbitControls / UnrealBloomPass）
- **地图**：Leaflet + React-Leaflet
- **部署**：GitHub Pages（GitHub Actions 自动部署）

## 🚀 快速开始

```bash
npm install
npm run dev
```

访问 http://localhost:5173/smart-screen/ 查看应用。

```bash
npm run build     # 构建生产版本到 dist
npm run preview   # 本地预览构建产物
```

## 📁 项目结构

```
smart-screen/
├── src/
│   ├── components/
│   │   ├── ScreenHeader.jsx   # HUD 顶部标题栏、视图切换与统计指标
│   │   ├── TechBackdrop.jsx   # 科技风网格、电路、圆弧与扫描光背景
│   │   ├── MetricCard.jsx     # 左侧核心指标卡（Spark 趋势）
│   │   ├── PanelBox.jsx       # 面板容器（标题 / 英文 / 角标）
│   │   ├── SceneViewer.jsx    # Three.js 园林数字孪生场景与 2D 降级
│   │   ├── MapCanvas.jsx      # Leaflet 一张图、图层与地图工具栏
│   │   └── charts/            # ECharts React 图表组件
│   ├── charts/theme.js        # ECharts 配色、渐变与 tooltip 主题
│   ├── hooks/
│   │   ├── useFitScreen.js    # 1920×1080 等比缩放与超宽屏适配
│   │   └── useEChart.js       # ECharts 实例与 ResizeObserver 管理
│   ├── data/mockData.js       # 演示数据与三视图大屏配置
│   ├── App.jsx                # 大屏布局与视图/场景状态
│   ├── index.css              # 大屏样式、HUD 背景、Leaflet 定制
│   └── main.jsx               # 应用入口
├── .github/workflows/static.yml  # GitHub Pages 自动部署
├── index.html
├── vite.config.js
└── package.json
```

## 🗺️ 视图说明

| 视图 | 左侧指标卡 | 顶部图表 | 右侧监测面板 | 底部计划 |
| --- | --- | --- | --- | --- |
| 设施概况 | 设施总数、在管设备、设备健康率、今日巡检 | 设备运行趋势、设备分布、设施分类统计 | 设施运行监测、设备效能监测 | 设施巡检计划 |
| 绿化概况 | 绿地总面积、绿化覆盖率、树木总量、古树名木 | 绿化指标趋势、城市地类占比、树种 TOP5 | 绿化资源监测、古树名木监测 | 绿化提升计划 |
| 养护情况 | 养护任务、按时完成率、已完成任务、养护公司 | 养护完成趋势、养护类型占比、区域设施增减 | 养护效能监测、区域养护监测 | 养护作业计划 |

## 📄 许可证

MIT License
