# XX 智慧园林平台

基于 React 19 + Vite + Tailwind CSS v4 构建的智慧园林可视化大屏，围绕「设施概况」「绿化概况」「养护情况」三个业务视图，提供地图图层、实时指标与数据可视化面板。

## ✨ 功能特性

- **设施概况**：设施分类统计、设备健康率、设备运行情况与设备分布
- **绿化概况**：建成区绿化指标、城市地类概况、树木资源与古树名木树龄
- **养护情况**：养护任务总览、养护动态时间线、区域设施增减趋势与公司绩效
- **一张图地图**：Leaflet + Esri 暗色底图，自定义发光标记、区域图层与地图工具栏
- **可折叠面板**：左右面板支持收起/展开，底部业务 Dock 快速切换模块
- **响应式适配**：窄屏自动收起数据面板，适配常见桌面与笔记本分辨率

## 🛠️ 技术栈

- **前端框架**：React 19
- **构建工具**：Vite 7
- **样式方案**：Tailwind CSS v4 + 玻璃拟态设计
- **图标**：lucide-react
- **地图**：Leaflet + React-Leaflet
- **图表**：Recharts 3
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
│   │   ├── Header.jsx        # 顶部品牌栏、天气与实时时钟
│   │   ├── LeftPanel.jsx     # 功能视图导航与分类/指标列表
│   │   ├── RightPanel.jsx    # 各视图图表卡片（健康率、趋势、排行等）
│   │   ├── MapCanvas.jsx     # Leaflet 地图、图层与地图工具栏
│   │   ├── BottomDock.jsx    # 底部业务模块 Dock
│   │   └── ui.jsx            # 通用卡片、进度条、环形仪表与 Tooltip
│   ├── data/mockData.js      # 演示数据
│   ├── App.jsx               # 页面编排与面板状态
│   ├── index.css             # Tailwind 主题、动画与 Leaflet 定制样式
│   └── main.jsx              # 应用入口
├── .github/workflows/static.yml  # GitHub Pages 自动部署
├── index.html
├── vite.config.js
└── package.json
```

## 🗺️ 视图说明

| 视图 | 左侧面板 | 右侧数据面板 |
| --- | --- | --- |
| 设施概况 | 8 大类设施及数量、变化趋势 | 设备健康率、月度运行情况、设备分布 |
| 绿化概况 | 建成区指标、城市地类、绿地指标 | 树木总量与资源、树种 TOP5、古树名木树龄 |
| 养护情况 | 养护动态时间线 | 养护任务完成率、设施增减趋势、公司绩效排行 |

## 📄 许可证

MIT License
