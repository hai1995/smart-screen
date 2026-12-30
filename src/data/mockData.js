export const MAP_CENTER = [33.47, 118.19]
export const MAP_DEFAULT_ZOOM = 14

export const viewMeta = {
  facility: {
    label: '设施概况',
    en: 'FACILITY',
    description: '基础设施分布与设备运行监测',
  },
  green: {
    label: '绿化概况',
    en: 'GREENING',
    description: '城市绿地、树木与古树名木统计',
  },
  maintenance: {
    label: '养护情况',
    en: 'MAINTENANCE',
    description: '养护动态、趋势与公司绩效',
  },
}

export const headerStats = [
  { label: '绿地总面积', value: '12,345.6', unit: '公顷' },
  { label: '古树名木', value: '1,929', unit: '株' },
  { label: '在线设备', value: '1,286', unit: '台' },
  { label: '今日养护', value: '128', unit: '项' },
]

/* ---------- 原始业务数据 ---------- */
const facilityGroups = [
  { title: '基础设施', count: 2810 },
  { title: '停车场', count: 224 },
  { title: '雕塑小品', count: 110 },
  { title: '管理房', count: 100 },
  { title: '道路', count: 376 },
  { title: '安全设施', count: 1107 },
  { title: '体育设施', count: 106 },
  { title: '步道', count: 292 },
]

const deviceHealth = { rate: 76, change: '+2.1%' }

const deviceData = [
  { name: '01月', 正常: 454, 异常: 40 },
  { name: '02月', 正常: 462, 异常: 38 },
  { name: '03月', 正常: 471, 异常: 42 },
  { name: '04月', 正常: 466, 异常: 36 },
  { name: '05月', 正常: 478, 异常: 34 },
  { name: '06月', 正常: 485, 异常: 31 },
  { name: '07月', 正常: 492, 异常: 28 },
]

const deviceDistribution = [
  { name: '基础设施', value: 4320, color: '#3ee6ff' },
  { name: '外场设施', value: 2860, color: '#8b7cff' },
  { name: '补光灯设备', value: 1980, color: '#35e0a1' },
  { name: '水利设施', value: 1640, color: '#ffb84d' },
]

const urbanGreenTypes = [
  { name: '公园', value: 386.4, color: '#3ee6ff' },
  { name: '广场', value: 128.6, color: '#8b7cff' },
  { name: '游园', value: 215.2, color: '#35e0a1' },
  { name: '水系绿地', value: 402.8, color: '#4d8bff' },
  { name: '防护绿地', value: 156.3, color: '#ffb84d' },
  { name: '道路绿地', value: 284.5, color: '#ff5fa2' },
]

const treeTop5 = [
  { name: '梧桐', value: 143 },
  { name: '香樟', value: 128 },
  { name: '银杏', value: 112 },
  { name: '白桦', value: 96 },
  { name: '雪松', value: 84 },
]

const ancientTreeData = [
  { name: '100-299', value: 1268 },
  { name: '300-499', value: 482 },
  { name: '500-999', value: 156 },
  { name: '1000+', value: 23 },
]

const maintenanceCompanies = [
  { name: 'XX 绿建', short: '绿建', score: 95, tasks: 120, completed: 115, pending: 5 },
  { name: 'XX 园林工程公司', short: '园林工程', score: 92, tasks: 107, completed: 98, pending: 9 },
  { name: '星辰建设集团', short: '星辰', score: 89, tasks: 135, completed: 121, pending: 14 },
  { name: '绿洲生态科技', short: '绿洲', score: 86, tasks: 96, completed: 84, pending: 12 },
  { name: '恒泰市政园林', short: '恒泰', score: 83, tasks: 88, completed: 74, pending: 14 },
]

const facilityTrendData = [
  { year: '2021', 新增设施: 186, 改造提升: 92, 拆除更新: 38 },
  { year: '2022', 新增设施: 214, 改造提升: 108, 拆除更新: 44 },
  { year: '2023', 新增设施: 248, 改造提升: 126, 拆除更新: 51 },
  { year: '2024', 新增设施: 296, 改造提升: 142, 拆除更新: 46 },
  { year: '2025', 新增设施: 332, 改造提升: 168, 拆除更新: 39 },
  { year: '2026', 新增设施: 358, 改造提升: 184, 拆除更新: 32 },
]

const facilityTotal = facilityGroups.reduce((sum, item) => sum + item.count, 0)
const deviceTotal = deviceDistribution.reduce((sum, item) => sum + item.value, 0)
const greenTypeTotal = urbanGreenTypes.reduce((sum, item) => sum + item.value, 0)
const ancientTotal = ancientTreeData.reduce((sum, item) => sum + item.value, 0)

const PALETTE = {
  cyan: '#3ee6ff',
  purple: '#8b7cff',
  green: '#35e0a1',
  pink: '#ff5fa2',
  amber: '#ffb84d',
  blue: '#4d8bff',
}

/* ---------- 三个业务视图的大屏配置 ---------- */
export const viewDashboards = {
  facility: {
    metrics: [
      {
        id: 'facility-total',
        title: '设施总数',
        en: 'FACILITIES',
        value: facilityTotal.toLocaleString(),
        unit: '项',
        trend: '+2.3%',
        up: true,
        icon: 'building',
        color: PALETTE.cyan,
        spark: [42, 48, 45, 54, 58, 56, 66, 70, 74, 82, 88, 96],
      },
      {
        id: 'device-total',
        title: '在管设备',
        en: 'DEVICES',
        value: deviceTotal.toLocaleString(),
        unit: '台',
        trend: '+2.1%',
        up: true,
        icon: 'gear',
        color: PALETTE.purple,
        spark: [56, 60, 58, 66, 64, 74, 72, 82, 80, 90, 94, 102],
      },
      {
        id: 'device-health',
        title: '设备健康率',
        en: 'DEVICE HEALTH',
        value: String(deviceHealth.rate),
        unit: '%',
        trend: deviceHealth.change,
        up: true,
        icon: 'heart',
        color: PALETTE.green,
        spark: [64, 68, 62, 72, 70, 76, 74, 80, 78, 84, 82, 88],
      },
      {
        id: 'patrol-today',
        title: '今日巡检',
        en: 'INSPECTION',
        value: '186',
        unit: '次',
        trend: '+4.8%',
        up: true,
        icon: 'activity',
        color: PALETTE.amber,
        spark: [30, 38, 34, 46, 42, 54, 50, 62, 60, 72, 68, 80],
      },
    ],
    topCharts: [
      {
        key: 'device-trend',
        title: '设备运行趋势',
        en: 'DEVICE OPERATION',
        chart: {
          type: 'trend',
          props: {
            categories: deviceData.map((item) => item.name),
            series: [
              { name: '正常', color: PALETTE.cyan, data: deviceData.map((item) => item.正常) },
              { name: '异常', color: PALETTE.pink, data: deviceData.map((item) => item.异常) },
            ],
            unit: ' 台',
          },
        },
      },
      {
        key: 'device-share',
        title: '设备分布',
        en: 'DEVICE SHARE',
        chart: {
          type: 'donut',
          props: {
            data: deviceDistribution,
            total: deviceTotal.toLocaleString(),
            unit: '台',
          },
        },
      },
      {
        key: 'facility-category',
        title: '设施分类统计',
        en: 'FACILITY CATEGORY',
        chart: {
          type: 'bars',
          props: {
            categories: ['基础', '停车', '雕塑', '管理', '道路', '安全', '体育', '步道'],
            series: [
              {
                name: '设施数量',
                color: PALETTE.cyan,
                data: facilityGroups.map((item) => item.count),
              },
            ],
            unit: ' 项',
            fontSize: 8,
          },
        },
      },
    ],
    panels: [
      {
        title: '设施运行监测',
        en: 'FACILITY MONITOR',
        extra: 'IOT · ONLINE',
        bars: {
          categories: ['基础设施', '停车场', '雕塑', '管理房', '道路', '安全'],
          series: [{ name: '完好率', color: PALETTE.cyan, data: [92, 88, 96, 90, 86, 94] }],
          unit: ' %',
        },
        radar: {
          indicators: [
            { name: '设施完好', max: 100 },
            { name: '巡检覆盖', max: 100 },
            { name: '响应速度', max: 100 },
            { name: '隐患整改', max: 100 },
            { name: '设备利用', max: 100 },
          ],
          data: [
            { name: '本月', color: PALETTE.cyan, value: [94, 88, 86, 90, 82] },
            { name: '上月', color: PALETTE.purple, value: [84, 80, 78, 84, 76] },
          ],
        },
        line: {
          categories: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
          series: [
            { name: '巡检次数', color: PALETTE.green, data: [22, 30, 26, 36, 30, 42, 38] },
            { name: '告警数', color: PALETTE.pink, data: [8, 14, 10, 18, 12, 20, 16] },
          ],
          unit: ' 次',
        },
        gauges: [
          { name: '设施完好率', value: 94, color: PALETTE.cyan },
          { name: '设备在线率', value: 98, color: PALETTE.green },
          { name: '巡检覆盖率', value: 92, color: PALETTE.purple },
        ],
      },
      {
        title: '设备效能监测',
        en: 'DEVICE EFFICIENCY',
        extra: 'SENSOR · IOT',
        bars: {
          categories: ['补光灯', '水利', '监控', '广播', '传感', '外场'],
          series: [{ name: '负载率', color: PALETTE.purple, data: [82, 74, 96, 68, 88, 78] }],
          unit: ' %',
        },
        radar: {
          indicators: [
            { name: '设备健康', max: 100 },
            { name: '在线率', max: 100 },
            { name: '运维响应', max: 100 },
            { name: '故障恢复', max: 100 },
            { name: '能耗控制', max: 100 },
          ],
          data: [
            { name: '实时', color: PALETTE.purple, value: [96, 94, 88, 90, 84] },
            { name: '基线', color: PALETTE.cyan, value: [88, 86, 80, 82, 76] },
          ],
        },
        line: {
          categories: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
          series: [
            { name: '告警数', color: PALETTE.pink, data: [8, 14, 10, 18, 12, 20, 16] },
            { name: '故障数', color: PALETTE.amber, data: [3, 6, 4, 8, 5, 9, 6] },
          ],
          unit: ' 次',
          fontSize: 9,
        },
        gauges: [
          { name: '设备健康率', value: 76, color: PALETTE.cyan },
          { name: '能耗达标率', value: 89, color: PALETTE.green },
          { name: '安全指数', value: 94, color: PALETTE.amber },
        ],
      },
    ],
    schedule: {
      title: '设施巡检计划',
      en: 'INSPECTION SCHEDULE',
      extra: '6 项在管 · 进度 63%',
      rows: [
        { name: '中心花坛巡检', zone: '核心区', start: 20, duration: 120, color: PALETTE.cyan, load: 92 },
        { name: '城东公园设备', zone: '东区', start: 90, duration: 150, color: PALETTE.purple, load: 86 },
        { name: '滨河公厕设施', zone: '滨河区', start: 160, duration: 130, color: PALETTE.green, load: 78 },
        { name: '人民广场设施', zone: '广场区', start: 250, duration: 180, color: PALETTE.pink, load: 90 },
        { name: '生态湿地水利', zone: '湿地区', start: 360, duration: 160, color: PALETTE.amber, load: 72 },
        { name: '体育公园照明', zone: '体育区', start: 440, duration: 140, color: PALETTE.blue, load: 68 },
      ],
    },
    sceneTags: [
      { id: 'f-center', name: '中心花坛', value: '设施 128 项', pos: [-1, 10, 4] },
      { id: 'f-parking', name: '城东公园停车场', value: '车位 128 个', pos: [42, 9, 26] },
      { id: 'f-toilet', name: '滨河公共公厕', value: '公厕 96 座', pos: [-38, 9, 24] },
      { id: 'f-house', name: '管理房', value: '58 处运行正常', pos: [-40, 9, -26] },
    ],
  },

  green: {
    metrics: [
      {
        id: 'green-area',
        title: '城市绿地总面积',
        en: 'GREEN AREA',
        value: greenTypeTotal.toLocaleString('zh-CN', { minimumFractionDigits: 1 }),
        unit: '公顷',
        trend: '+1.8%',
        up: true,
        icon: 'trees',
        color: PALETTE.cyan,
        spark: [44, 50, 48, 56, 60, 58, 68, 72, 76, 84, 88, 96],
      },
      {
        id: 'green-rate',
        title: '绿化覆盖率',
        en: 'GREEN COVERAGE',
        value: '46.3',
        unit: '%',
        trend: '+1.2%',
        up: true,
        icon: 'leaf',
        color: PALETTE.green,
        spark: [58, 62, 60, 68, 66, 74, 72, 80, 78, 86, 84, 92],
      },
      {
        id: 'tree-total',
        title: '树木总量',
        en: 'TREE RESOURCES',
        value: '603,370',
        unit: '株',
        trend: '+1.8%',
        up: true,
        icon: 'sprout',
        color: PALETTE.purple,
        spark: [52, 58, 56, 66, 64, 72, 70, 80, 78, 86, 90, 98],
      },
      {
        id: 'ancient-total',
        title: '古树名木',
        en: 'ANCIENT TREES',
        value: ancientTotal.toLocaleString(),
        unit: '株',
        trend: '+0.6%',
        up: true,
        icon: 'heart',
        color: PALETTE.amber,
        spark: [70, 72, 74, 76, 76, 78, 80, 80, 82, 84, 84, 86],
      },
    ],
    topCharts: [
      {
        key: 'green-trend',
        title: '绿化指标趋势',
        en: 'GREENING TREND',
        chart: {
          type: 'trend',
          props: {
            categories: ['2021', '2022', '2023', '2024', '2025', '2026'],
            series: [
              {
                name: '绿化覆盖率',
                color: PALETTE.cyan,
                data: [41.2, 42.5, 43.8, 44.9, 46.3, 47.1],
              },
              {
                name: '建成区绿地率',
                color: PALETTE.green,
                data: [38.1, 39.2, 40.4, 41.5, 42.6, 43.4],
              },
            ],
            unit: ' %',
          },
        },
      },
      {
        key: 'green-share',
        title: '城市地类占比',
        en: 'LAND GREEN SHARE',
        chart: {
          type: 'donut',
          props: {
            data: urbanGreenTypes,
            total: greenTypeTotal.toLocaleString('zh-CN', { minimumFractionDigits: 1 }),
            unit: '公顷',
          },
        },
      },
      {
        key: 'tree-top5',
        title: '树种资源 TOP5',
        en: 'TREE SPECIES TOP5',
        chart: {
          type: 'bars',
          props: {
            categories: treeTop5.map((item) => item.name),
            series: [
              {
                name: '数量',
                color: PALETTE.green,
                data: treeTop5.map((item) => item.value),
              },
            ],
            unit: ' 株',
          },
        },
      },
    ],
    panels: [
      {
        title: '绿化资源监测',
        en: 'GREEN RESOURCE',
        extra: 'GREEN · GIS',
        bars: {
          categories: ['公园', '广场', '游园', '水系', '防护', '道路'],
          series: [
            {
              name: '绿地面积',
              color: PALETTE.cyan,
              data: urbanGreenTypes.map((item) => item.value),
            },
          ],
          unit: ' 公顷',
        },
        radar: {
          indicators: [
            { name: '建成区绿地率', max: 100 },
            { name: '人均公园', max: 100 },
            { name: '绿化覆盖率', max: 100 },
            { name: '道路普及', max: 100 },
            { name: '乔木占比', max: 100 },
          ],
          data: [
            { name: '本年', color: PALETTE.cyan, value: [92, 86, 88, 94, 78] },
            { name: '去年', color: PALETTE.purple, value: [78, 74, 80, 86, 70] },
          ],
        },
        line: {
          categories: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
          series: [
            { name: '古树巡查', color: PALETTE.green, data: [22, 30, 26, 36, 30, 42, 38] },
            { name: '树木告警', color: PALETTE.pink, data: [14, 18, 16, 22, 20, 26, 24] },
          ],
          unit: ' 次',
        },
        gauges: [
          { name: '建成区绿地率', value: 42, color: PALETTE.cyan },
          { name: '绿化覆盖率', value: 46, color: PALETTE.green },
          { name: '乔木占比', value: 62, color: PALETTE.purple },
        ],
      },
      {
        title: '古树名木监测',
        en: 'ANCIENT TREE',
        extra: 'ANCIENT · CARE',
        bars: {
          categories: ['100-299', '300-499', '500-999', '1000+'],
          series: [
            {
              name: '古树数量',
              color: PALETTE.purple,
              data: ancientTreeData.map((item) => item.value),
            },
          ],
          unit: ' 株',
        },
        radar: {
          indicators: [
            { name: '健康率', max: 100 },
            { name: '复壮率', max: 100 },
            { name: '巡诊覆盖', max: 100 },
            { name: '保护标识', max: 100 },
            { name: '档案完整', max: 100 },
          ],
          data: [
            { name: '本年', color: PALETTE.purple, value: [96, 94, 88, 90, 84] },
            { name: '基线', color: PALETTE.cyan, value: [88, 86, 80, 82, 76] },
          ],
        },
        line: {
          categories: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
          series: [
            { name: '巡诊次数', color: PALETTE.green, data: [8, 14, 10, 18, 12, 20, 16] },
            { name: '异常处置', color: PALETTE.amber, data: [3, 6, 4, 8, 5, 9, 6] },
          ],
          unit: ' 次',
          fontSize: 9,
        },
        gauges: [
          { name: '古树健康率', value: 95, color: PALETTE.cyan },
          { name: '保护覆盖率', value: 92, color: PALETTE.green },
          { name: '复壮完成率', value: 88, color: PALETTE.amber },
        ],
      },
    ],
    schedule: {
      title: '绿化提升计划',
      en: 'GREENING SCHEDULE',
      extra: '6 项在管 · 进度 62%',
      rows: [
        { name: '城东公园改造', zone: '东区', start: 20, duration: 150, color: PALETTE.cyan, load: 82 },
        { name: '滨河绿道贯通', zone: '滨河区', start: 80, duration: 160, color: PALETTE.purple, load: 76 },
        { name: '湿地生态修复', zone: '湿地区', start: 170, duration: 150, color: PALETTE.green, load: 68 },
        { name: '行道树补植', zone: '道路网', start: 260, duration: 140, color: PALETTE.pink, load: 88 },
        { name: '古树复壮工程', zone: '古树群', start: 340, duration: 170, color: PALETTE.amber, load: 74 },
        { name: '口袋公园建设', zone: '核心区', start: 450, duration: 130, color: PALETTE.blue, load: 64 },
      ],
    },
    sceneTags: [
      { id: 'g-east', name: '城东公园', value: '绿地 386.4 公顷', pos: [34, 11, -10] },
      { id: 'g-river', name: '滨河生态绿道', value: '绿道 1,910 公里', pos: [-30, 9, 24] },
      { id: 'g-wetland', name: '生态湿地', value: '湿地 402.8 公顷', pos: [22, 10, -12] },
      { id: 'g-ancient', name: '古树群落', value: '古树 1,929 株', pos: [-14, 12, -22] },
    ],
  },

  maintenance: {
    metrics: [
      {
        id: 'task-total',
        title: '养护任务总量',
        en: 'MAINTENANCE TASKS',
        value: '245',
        unit: '项',
        trend: '+8.6%',
        up: true,
        icon: 'wrench',
        color: PALETTE.cyan,
        spark: [38, 44, 42, 52, 56, 54, 64, 68, 74, 80, 86, 94],
      },
      {
        id: 'task-completion',
        title: '按时完成率',
        en: 'COMPLETION RATE',
        value: '92',
        unit: '%',
        trend: '+2.4%',
        up: true,
        icon: 'check',
        color: PALETTE.green,
        spark: [60, 64, 62, 70, 68, 76, 74, 82, 80, 88, 90, 96],
      },
      {
        id: 'task-completed',
        title: '已完成任务',
        en: 'COMPLETED',
        value: '225',
        unit: '项',
        trend: '+6.1%',
        up: true,
        icon: 'clipboard',
        color: PALETTE.purple,
        spark: [48, 54, 52, 62, 60, 70, 68, 76, 74, 84, 82, 90],
      },
      {
        id: 'companies',
        title: '养护公司',
        en: 'CONTRACTORS',
        value: '5',
        unit: '家',
        trend: '0.0%',
        up: true,
        icon: 'company',
        color: PALETTE.amber,
        spark: [50, 50, 52, 52, 54, 54, 54, 56, 56, 56, 58, 58],
      },
    ],
    topCharts: [
      {
        key: 'maintenance-trend',
        title: '养护完成趋势',
        en: 'MAINTENANCE TREND',
        chart: {
          type: 'trend',
          props: {
            categories: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月'],
            series: [
              { name: '完成工单', color: PALETTE.cyan, data: [168, 182, 176, 198, 210, 224, 232, 245] },
              { name: '计划工单', color: PALETTE.purple, data: [180, 190, 185, 205, 220, 235, 240, 255] },
              { name: '延期工单', color: PALETTE.amber, data: [12, 10, 11, 9, 8, 7, 6, 5] },
            ],
            unit: ' 项',
          },
        },
      },
      {
        key: 'maintenance-share',
        title: '养护类型占比',
        en: 'TASK SHARE',
        chart: {
          type: 'donut',
          props: {
            data: [
              { name: '绿化养护', value: 86, color: PALETTE.cyan },
              { name: '设施维护', value: 62, color: PALETTE.purple },
              { name: '卫生保洁', value: 54, color: PALETTE.green },
              { name: '古树保护', value: 43, color: PALETTE.pink },
            ],
            total: '245',
            unit: '项',
          },
        },
      },
      {
        key: 'facility-trend',
        title: '区域设施增减趋势',
        en: 'FACILITY TREND',
        chart: {
          type: 'bars',
          props: {
            categories: facilityTrendData.map((item) => item.year),
            series: [
              {
                name: '新增设施',
                color: PALETTE.cyan,
                data: facilityTrendData.map((item) => item.新增设施),
              },
              {
                name: '改造提升',
                color: PALETTE.purple,
                data: facilityTrendData.map((item) => item.改造提升),
              },
              {
                name: '拆除更新',
                color: PALETTE.green,
                data: facilityTrendData.map((item) => item.拆除更新),
              },
            ],
            unit: ' 项',
            showLegend: true,
          },
        },
      },
    ],
    panels: [
      {
        title: '养护效能监测',
        en: 'MAINTENANCE EFFICIENCY',
        extra: 'TASK · QC',
        bars: {
          categories: maintenanceCompanies.map((item) => item.short),
          series: [
            {
              name: '任务量',
              color: PALETTE.cyan,
              data: maintenanceCompanies.map((item) => item.tasks),
            },
          ],
          unit: ' 项',
        },
        radar: {
          indicators: [
            { name: '完成率', max: 100 },
            { name: '及时率', max: 100 },
            { name: '质量评分', max: 100 },
            { name: '成本控制', max: 100 },
            { name: '安全文明', max: 100 },
          ],
          data: [
            { name: '本月', color: PALETTE.cyan, value: [92, 86, 88, 94, 78] },
            { name: '上月', color: PALETTE.purple, value: [78, 74, 80, 86, 70] },
          ],
        },
        line: {
          categories: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
          series: [
            { name: '养护工单', color: PALETTE.green, data: [22, 30, 26, 36, 30, 42, 38] },
            { name: '超时工单', color: PALETTE.pink, data: [14, 18, 16, 22, 20, 26, 24] },
          ],
          unit: ' 单',
        },
        gauges: [
          { name: '任务完成率', value: 92, color: PALETTE.cyan },
          { name: '及时响应率', value: 94, color: PALETTE.green },
          { name: '验收合格率', value: 96, color: PALETTE.purple },
        ],
      },
      {
        title: '区域养护监测',
        en: 'AREA PATROL',
        extra: 'AREA · PATROL',
        bars: {
          categories: ['中心城区', '城东片区', '滨河片区', '人民广场', '生态湿地', '绿道沿线'],
          series: [
            {
              name: '养护任务',
              color: PALETTE.purple,
              data: [58, 46, 38, 32, 34, 37],
            },
          ],
          unit: ' 项',
          fontSize: 8,
        },
        radar: {
          indicators: [
            { name: '作业覆盖', max: 100 },
            { name: '响应速度', max: 100 },
            { name: '养护质量', max: 100 },
            { name: '巡检频次', max: 100 },
            { name: '市民满意度', max: 100 },
          ],
          data: [
            { name: '本月', color: PALETTE.purple, value: [96, 94, 88, 90, 84] },
            { name: '基线', color: PALETTE.cyan, value: [88, 86, 80, 82, 76] },
          ],
        },
        line: {
          categories: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
          series: [
            { name: '巡检次数', color: PALETTE.cyan, data: [8, 14, 10, 18, 12, 20, 16] },
            { name: '问题整改', color: PALETTE.amber, data: [3, 6, 4, 8, 5, 9, 6] },
          ],
          unit: ' 次',
          fontSize: 9,
        },
        gauges: [
          { name: '按时完成率', value: 92, color: PALETTE.cyan },
          { name: '巡检覆盖率', value: 95, color: PALETTE.green },
          { name: '市民满意度', value: 97, color: PALETTE.amber },
        ],
      },
    ],
    schedule: {
      title: '养护作业计划',
      en: 'MAINTENANCE SCHEDULE',
      extra: '6 项在管 · 进度 63%',
      rows: [
        { name: '古树一号养护', zone: '古树区', start: 20, duration: 110, color: PALETTE.cyan, load: 88 },
        { name: '滨河公园东区', zone: '滨河区', start: 70, duration: 150, color: PALETTE.purple, load: 92 },
        { name: '人民广场花坛', zone: '广场区', start: 150, duration: 130, color: PALETTE.green, load: 80 },
        { name: '城东绿道3号段', zone: '绿道区', start: 230, duration: 140, color: PALETTE.pink, load: 75 },
        { name: '生态湿地西岸', zone: '湿地区', start: 320, duration: 160, color: PALETTE.amber, load: 70 },
        { name: '中心花坛养护', zone: '核心区', start: 440, duration: 120, color: PALETTE.blue, load: 84 },
      ],
    },
    sceneTags: [
      { id: 'm-ancient', name: '古树一号养护点', value: '养护中 · 浇水', pos: [-14, 11, -22] },
      { id: 'm-east', name: '城东公园作业区', value: '修剪 · 乔木整形', pos: [34, 11, -10] },
      { id: 'm-plaza', name: '人民广场花坛', value: '施肥 · 有机肥', pos: [1, 11, 8] },
      { id: 'm-river', name: '滨河绿道作业段', value: '防治 · 已完成', pos: [-30, 9, 24] },
    ],
  },
}

/* ---------- 地图图层 ---------- */
export const mapLocations = {
  facility: [
    { id: 'f1', name: 'XX 中心花坛', category: '公共设施', position: [33.47, 118.19], status: '运行正常', color: '#3ee6ff' },
    { id: 'f2', name: '城东公园停车场', category: '停车场', position: [33.475, 118.2], status: '运行正常', color: '#35e0a1' },
    { id: 'f3', name: 'XX 汽车客运站', category: '交通枢纽', position: [33.465, 118.18], status: '需巡检', color: '#ffb84d' },
    { id: 'f4', name: '滨河公共公厕', category: '公厕', position: [33.473, 118.183], status: '运行正常', color: '#35e0a1' },
  ],
  green: [
    { id: 'g1', name: 'XX 中心花坛', category: '公园绿地', position: [33.47, 118.19], status: '绿化良好', color: '#3ee6ff' },
    { id: 'g2', name: '城东公园', category: '综合公园', position: [33.475, 118.2], status: '绿化良好', color: '#35e0a1' },
    { id: 'g3', name: '滨河绿道', category: '绿道', position: [33.466, 118.196], status: '养护中', color: '#8b7cff' },
  ],
  maintenance: [
    { id: 'm1', name: '古树一号养护点', category: '古树名木', position: [33.47, 118.19], status: '养护中', color: '#3ee6ff' },
    { id: 'm2', name: '城东公园作业区', category: '公园养护', position: [33.475, 118.2], status: '作业中', color: '#35e0a1' },
    { id: 'm3', name: '人民广场花坛', category: '花卉养护', position: [33.468, 118.186], status: '待验收', color: '#ffb84d' },
  ],
}

export const mapZones = {
  facility: [
    {
      id: 'fz1',
      name: '中心城区设施密集区',
      color: '#3ee6ff',
      positions: [
        [33.464, 118.178],
        [33.476, 118.178],
        [33.478, 118.196],
        [33.466, 118.198],
      ],
    },
  ],
  green: [
    {
      id: 'gz1',
      name: '城东公园绿化区',
      color: '#35e0a1',
      positions: [
        [33.472, 118.195],
        [33.478, 118.196],
        [33.479, 118.204],
        [33.473, 118.205],
      ],
    },
    {
      id: 'gz2',
      name: '滨河生态绿廊',
      color: '#3ee6ff',
      positions: [
        [33.463, 118.19],
        [33.466, 118.189],
        [33.469, 118.202],
        [33.466, 118.203],
      ],
    },
  ],
  maintenance: [],
}
