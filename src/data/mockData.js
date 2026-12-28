export const MAP_CENTER = [33.47, 118.19];
export const MAP_DEFAULT_ZOOM = 14;

export const viewMeta = {
  facility: {
    label: '设施概况',
    eyebrow: 'FACILITY',
    description: '基础设施分布与设备运行监测',
  },
  green: {
    label: '绿化概况',
    eyebrow: 'GREENING',
    description: '城市绿地、树木与古树名木统计',
  },
  maintenance: {
    label: '养护情况',
    eyebrow: 'MAINTENANCE',
    description: '养护动态、趋势与公司绩效',
  },
};

export const footerModules = [
  { id: 'green', label: '绿化生产' },
  { id: 'maintenance', label: '养护管理' },
  { id: 'enforcement', label: '园林执法' },
  { id: 'event', label: '事件管理' },
  { id: 'monitor', label: '变化监测' },
];

/* ---------- 设施概况 ---------- */
export const deviceHealth = {
  rate: 76,
  normal: 76,
  attention: 17,
  abnormal: 7,
  change: '+2.1%',
};

export const deviceRunTotal = '123,456';

export const deviceData = [
  { name: '01月', 正常: 454, 异常: 40 },
  { name: '02月', 正常: 462, 异常: 38 },
  { name: '03月', 正常: 471, 异常: 42 },
  { name: '04月', 正常: 466, 异常: 36 },
  { name: '05月', 正常: 478, 异常: 34 },
  { name: '06月', 正常: 485, 异常: 31 },
  { name: '07月', 正常: 492, 异常: 28 },
];

export const deviceDistribution = [
  { name: '基础设施', value: 4320, color: '#34d399' },
  { name: '外场设施', value: 2860, color: '#22d3ee' },
  { name: '补光灯设备', value: 1980, color: '#818cf8' },
  { name: '水利设施', value: 1640, color: '#fbbf24' },
];

export const facilityGroups = [
  {
    title: '基础设施',
    items: [
      { name: '通用设施', count: 2324, change: '+2.3%' },
      { name: '垃圾站', count: 486, change: '+1.2%' },
    ],
  },
  {
    title: '停车场',
    items: [
      { name: '停车场', count: 128, change: '+3.1%' },
      { name: '公厕', count: 96, change: '+0.8%' },
    ],
  },
  {
    title: '雕塑小品',
    items: [
      { name: '雕塑小品', count: 74, change: '0.0%' },
      { name: '喷泉', count: 36, change: '-0.5%' },
    ],
  },
  {
    title: '管理房',
    items: [
      { name: '管理房', count: 58, change: '+1.7%' },
      { name: '志愿者服务站', count: 42, change: '+2.4%' },
    ],
  },
  {
    title: '道路',
    items: [
      { name: '道路', count: 312, change: '+0.6%' },
      { name: '桥梁', count: 64, change: '+1.1%' },
    ],
  },
  {
    title: '安全设施',
    items: [
      { name: '安全设施', count: 892, change: '+2.8%' },
      { name: '机井', count: 215, change: '+0.3%' },
    ],
  },
  {
    title: '体育设施',
    items: [
      { name: '室外球场', count: 76, change: '+1.4%' },
      { name: '室内球场', count: 30, change: '+0.4%' },
    ],
  },
  {
    title: '步道',
    items: [
      { name: '步道', count: 168, change: '+2.1%' },
      { name: '健身场地', count: 124, change: '+1.9%' },
    ],
  },
];

/* ---------- 绿化概况 ---------- */
export const greenSummary = [
  { label: '建成区总面积', value: '145.3', unit: 'km²' },
  { label: '人口总数', value: '112.4', unit: '万', change: '+1.6%' },
  { label: '建成区绿化覆盖面积', value: '9,905', unit: '公顷', change: '-1.2%' },
];

export const urbanGreenTypes = [
  { name: '公园', value: 386.4 },
  { name: '广场', value: 128.6 },
  { name: '游园', value: 215.2 },
  { name: '水系绿地', value: 402.8 },
  { name: '防护绿地', value: 156.3 },
  { name: '道路绿地', value: 284.5 },
];

export const indicatorData = [
  { name: '建成区绿地率', value: '42.6%', change: '+2.6%' },
  { name: '人均公园绿地面积', value: '16.8 m²', change: '+0.9%' },
  { name: '绿化覆盖率', value: '46.3%', change: '+1.2%' },
  { name: '道路绿化普及率', value: '96.5%', change: '+0.8%' },
  { name: '湿地净化率', value: '88.2%', change: '+1.5%' },
  { name: '乔木占比', value: '62.4%', change: '+2.3%' },
  { name: '人均绿地建设面积', value: '18.5 m²', change: '+1.1%' },
  { name: '公园绿地服务半径覆盖率', value: '92.1%', change: '+3.4%' },
];

export const treeTotal = {
  value: '603,370',
  unit: '株',
  change: '+1.8%',
};

export const treeSnapshot = [
  { label: '公园广场', value: '190', unit: '个' },
  { label: '道路节点', value: '268', unit: '个' },
  { label: '绿道', value: '1,910', unit: '公里' },
  { label: '绿廊', value: '32', unit: '公里' },
];

export const treeTop5 = [
  { name: '梧桐', value: 143 },
  { name: '香樟', value: 128 },
  { name: '银杏', value: 112 },
  { name: '白桦', value: 96 },
  { name: '雪松', value: 84 },
];

export const ancientTreeData = [
  { name: '100-299', value: 1268 },
  { name: '300-499', value: 482 },
  { name: '500-999', value: 156 },
  { name: '1000+', value: 23 },
];

export const urbanGreenTotal = {
  label: '城市绿地总面积',
  value: '12,345.6',
  unit: '公顷',
};

/* ---------- 养护情况 ---------- */
export const maintenanceSummary = {
  total: 245,
  unit: '项',
  completion: 92,
  completed: 225,
  ongoing: 20,
};

export const facilityTrendData = [
  { year: '2021', 新增设施: 186, 改造提升: 92, 拆除更新: 38 },
  { year: '2022', 新增设施: 214, 改造提升: 108, 拆除更新: 44 },
  { year: '2023', 新增设施: 248, 改造提升: 126, 拆除更新: 51 },
  { year: '2024', 新增设施: 296, 改造提升: 142, 拆除更新: 46 },
  { year: '2025', 新增设施: 332, 改造提升: 168, 拆除更新: 39 },
  { year: '2026', 新增设施: 358, 改造提升: 184, 拆除更新: 32 },
];

export const maintenanceCompanies = [
  { name: 'XX 绿建', score: 95, tasks: 120, completed: 115, pending: 5 },
  { name: 'XX 园林工程公司', score: 92, tasks: 107, completed: 98, pending: 9 },
  { name: '星辰建设集团', score: 89, tasks: 135, completed: 121, pending: 14 },
  { name: '绿洲生态科技', score: 86, tasks: 96, completed: 84, pending: 12 },
  { name: '恒泰市政园林', score: 83, tasks: 88, completed: 74, pending: 14 },
];

export const maintenanceFeed = [
  { name: '古树一号', type: '园林绿化', action: '养护中 · 浇水', time: '09-10 20:20' },
  { name: '滨河公园东区', type: '公园绿地', action: '修剪完成 · 乔木整形', time: '09-10 18:45' },
  { name: '人民广场花坛', type: '花卉布置', action: '施肥作业 · 有机肥', time: '09-10 16:30' },
  { name: '城东绿道 3 号段', type: '绿道养护', action: '病虫害防治 · 已完成', time: '09-10 14:12' },
  { name: '生态湿地西岸', type: '水系绿地', action: '补植作业 · 水生植物', time: '09-10 11:05' },
];

/* ---------- 地图图层 ---------- */
export const mapLocations = {
  facility: [
    { id: 'f1', name: 'XX 中心花坛', category: '公共设施', position: [33.47, 118.19], status: '运行正常', color: '#34d399' },
    { id: 'f2', name: '城东公园停车场', category: '停车场', position: [33.475, 118.2], status: '运行正常', color: '#34d399' },
    { id: 'f3', name: 'XX 汽车客运站', category: '交通枢纽', position: [33.465, 118.18], status: '需巡检', color: '#fbbf24' },
    { id: 'f4', name: '滨河公共公厕', category: '公厕', position: [33.473, 118.183], status: '运行正常', color: '#34d399' },
  ],
  green: [
    { id: 'g1', name: 'XX 中心花坛', category: '公园绿地', position: [33.47, 118.19], status: '绿化良好', color: '#34d399' },
    { id: 'g2', name: '城东公园', category: '综合公园', position: [33.475, 118.2], status: '绿化良好', color: '#34d399' },
    { id: 'g3', name: '滨河绿道', category: '绿道', position: [33.466, 118.196], status: '养护中', color: '#22d3ee' },
  ],
  maintenance: [
    { id: 'm1', name: '古树一号养护点', category: '古树名木', position: [33.47, 118.19], status: '养护中', color: '#34d399' },
    { id: 'm2', name: '城东公园作业区', category: '公园养护', position: [33.475, 118.2], status: '作业中', color: '#22d3ee' },
    { id: 'm3', name: '人民广场花坛', category: '花卉养护', position: [33.468, 118.186], status: '待验收', color: '#fbbf24' },
  ],
};

export const mapZones = {
  facility: [
    {
      id: 'fz1',
      name: '中心城区设施密集区',
      color: '#34d399',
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
      color: '#34d399',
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
      color: '#22d3ee',
      positions: [
        [33.463, 118.19],
        [33.466, 118.189],
        [33.469, 118.202],
        [33.466, 118.203],
      ],
    },
  ],
  maintenance: [],
};
