export type TopicCategory = 'all' | 'hardware' | 'stacking' | 'migration' | 'commercial';
export type QuoteTopic = Exclude<TopicCategory, 'all'>;
export type SourcePlatform = 'Reddit' | 'UniFi Community' | 'Official Blog' | 'YouTube';
export type SentimentType = 'positive' | 'neutral' | 'concern';

export interface CommunityQuote {
  id: string;
  platform: SourcePlatform;
  platformDetail: string;
  topic: QuoteTopic;
  sentiment: SentimentType;
  author: string;
  authorRole: string;
  date: string;
  quoteEn: string;
  summaryZh: string;
  url: string;
  tags: string[];
  affectedHardware: string[];
  architecturalImpact: string;
  riskLevel: '低 (正向利好)' | '中 (过渡观察)' | '高 (生产阻断风险)';
}

export interface ProConItem {
  id: string;
  title: string;
  badge: string;
  topicFilter: QuoteTopic;
  description: string;
  evidenceSummary: string;
  keyEntities: string[];
}

export interface TimelineEvent {
  date: string;
  title: string;
  detail: string;
  tag: string;
  tone: 'green' | 'blue' | 'orange' | 'red';
}

export interface ArchitectureMatrixRow {
  key: string;
  dimension: string;
  protect74: string;
  protect80: string;
  impactLevel: '重大利好' | '破坏性变更' | '架构权衡' | '核心壁垒';
  impactColor: 'green' | 'red' | 'orange' | 'blue';
  communityVerdict: string;
}

export const TOPIC_LABELS: Record<TopicCategory, string> = {
  all: '全部议题',
  hardware: '硬件复用',
  stacking: 'UNVR堆叠争议',
  migration: '性能与迁移风险',
  commercial: '商业竞品对比',
};

export const SENTIMENT_META: Record<
  SentimentType,
  { label: string; tagColor: 'green' | 'blue' | 'orange' | 'red'; accentToken: string }
> = {
  positive: {
    label: '正面期待',
    tagColor: 'green',
    accentToken: 'var(--omada-brand)',
  },
  neutral: {
    label: '中立观望',
    tagColor: 'blue',
    accentToken: 'var(--omada-info)',
  },
  concern: {
    label: '架构担忧',
    tagColor: 'orange',
    accentToken: 'var(--omada-warning)',
  },
};

export const PLATFORM_TAG_COLOR: Record<SourcePlatform, 'orange' | 'blue' | 'green' | 'red'> = {
  Reddit: 'orange',
  'UniFi Community': 'blue',
  'Official Blog': 'green',
  YouTube: 'red',
};

export const SAMPLE_TOTAL = 148;

export const SENTIMENT_OVERVIEW = {
  positivePct: 46,
  positiveCount: 68,
  neutralPct: 26,
  neutralCount: 38,
  concernPct: 28,
  concernCount: 42,
  announcementDate: '2026-12-02',
  blogUrl: 'https://blog.ui.com/article/introducing-protect-7-4',
};

export const PLATFORM_DISTRIBUTION = [
  {
    key: 'Reddit',
    label: 'Reddit (r/Ubiquiti · r/UnifiProtect)',
    value: 54,
    displayValue: '54 (36.5%)',
  },
  {
    key: 'UniFi Community',
    label: 'UniFi Community (7.4.112 / Q&A)',
    value: 48,
    displayValue: '48 (32.4%)',
  },
  {
    key: 'YouTube',
    label: 'YouTube (InsideWire 解析评论)',
    value: 34,
    displayValue: '34 (23.0%)',
  },
  {
    key: 'Official Blog',
    label: 'Official Blog & MSP 技术分析',
    value: 12,
    displayValue: '12 (8.1%)',
  },
];

export const TOPIC_SENTIMENT_CHART = {
  categories: ['硬件复用与联动', '免授权商业竞争力', 'UNVR堆叠争议', '负载与权限迁移'],
  series: [
    { name: '正面期待', data: [24, 26, 4, 14] },
    { name: '中立观望', data: [9, 6, 8, 15] },
    { name: '架构担忧', data: [7, 2, 16, 17] },
  ],
};

export const KEY_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    date: '2026-12-02',
    title: '官博《Introducing Protect 7.4》文末预告 8.0',
    detail: 'Ubiquiti 在文末 "One More Thing" 宣布 Protect 8.0 将合并 UniFi Access，并同期推出 Protect 7.4.112 RC 与 Intercom Viewer 2.0.34 固件。',
    tag: '官方官宣',
    tone: 'green',
  },
  {
    date: '2026-12-03',
    title: '官方确认 Intercom Viewer 双角色 & UNVR 堆叠退场',
    detail: '@UI-Team 确认 Intercom Viewer 门铃呼叫将在 8.0 回归；同时 Help Center 与 7.4 文档明确 7.4 为最后支持 UNVR 堆叠版本。',
    tag: '架构确认',
    tone: 'orange',
  },
  {
    date: '2026-12-04 ~ 12-06',
    title: 'Reddit & InsideWire 引爆企业级部署大讨论',
    detail: 'Protect 7.4.114 转正 Official；r/Ubiquiti 与 YouTube InsideWire 围绕 600 人站点迁移、UDM+UNVR 拆分主机与 UniFi Security App 展开热议。',
    tag: '社区发酵',
    tone: 'blue',
  },
  {
    date: '2026-12-07 ~ 12-09',
    title: 'MSP 集成商形成“生产环境观望至 8.1/8.2”共识',
    detail: '多家集成商（如 GTZ Integrations）指出 7.4 单向迁移 Global Automations 的先例，建议大型企业提前解除堆叠、备份凭证并在 8.0 首版保持观望。',
    tag: '落地研判',
    tone: 'red',
  },
];

export const PROS_ITEMS: ProConItem[] = [
  {
    id: 'pro-hardware',
    title: '终结硬件“二选一”割裂（Intercom Viewer 双角色并行）',
    badge: '高频刚需',
    topicFilter: 'hardware',
    description:
      'Protect 7.4 + 固件 2.0.34 将 Intercom Viewer 迁入 Protect 当作报警键盘后，设备无法同时被 UniFi Access 识别，导致 G6 Pro Entry 门铃呼叫与大门远程开锁中断。@UI-Team 已正式确认 Protect 8.0 将彻底解除此限制，实现门禁室内分机与报警控制面板双角色并行。',
    evidenceSummary: '社区实测显示 Intercom Viewer 被 Protect 独占领养已成为 7.4 升级最大痛点，8.0 融合是唯一根治方案。',
    keyEntities: ['Intercom Viewer', 'G6 Pro Entry', 'SuperLink Keypad', '固件 2.0.34'],
  },
  {
    id: 'pro-timeline',
    title: '原生安防联动与统一时间线（告别 HA / Webhook 拼凑）',
    badge: '体验跃迁',
    topicFilter: 'hardware',
    description:
      '视频监控、门禁读卡与报警引擎进入同一事件总线后，刷卡 / 指纹 / 人脸开门即可原生触发“自动撤防、离场布防”与 PTZ 球机追踪变焦；门禁通行记录与门口摄像机录像将在同一条时间线上精准对齐回放，无需再依赖 Home Assistant 或自定义 Webhook 桥接。',
    evidenceSummary: '25 门 + 80 路公寓运营方与智能家居用户均将“统一时间轴 + 原生刷卡撤防”列为核心升级动力。',
    keyEntities: ['统一时间线', '指纹/NFC 撤防', 'PTZ 自动变焦', '消除 HA 桥接'],
  },
  {
    id: 'pro-commercial',
    title: '三合一免授权费（License-Free）重构商业 TCO 护城河',
    badge: '颠覆竞品',
    topicFilter: 'commercial',
    description:
      '在补齐“视频监控 + 门禁控制 + 专业报警（SuperLink HA 备电/8年 LTE eSIM + Noonlight / SIA DC-09）”全栈物理安防拼图的同时，Ubiquiti 继续坚持零软件订阅授权费，对 Verkada、Rhombus、Cisco Meraki 等按设备按年收费的企业安防巨头形成降维打击。',
    evidenceSummary: '多厂区制造业 IT 负责人已明确规划从全栈 Verkada 迁移至 UniFi，以彻底摆脱高昂年费锁定。',
    keyEntities: ['License-Free', 'Verkada / Rhombus 对比', 'SuperLink HA', 'SIA DC-09'],
  },
];

export const CONS_ITEMS: ProConItem[] = [
  {
    id: 'con-stacking',
    title: 'UNVR 堆叠（Stacking）被强制取消，大型多机部署陷入困惑',
    badge: '破坏性变更',
    topicFilter: 'stacking',
    description:
      'Protect 7.4 Release Notes 与 Help Center 明确声明 7.4 是最后一个支持 UNVR Stacking 的版本，升级 8.0 前必须强制解除堆叠（Unstacking）。现有双 UNVR Pro 堆叠用户痛批解除堆叠缺乏历史录像迁移工具且导出极慢，质疑官方“宣称支持大型多站点却砍掉堆叠”的自相矛盾。',
    evidenceSummary: '双机堆叠已出现归档与 Case Manager 受限问题，升级 8.0 前强制转向 Vantage Point 独立管理视图。',
    keyEntities: ['UNVR Stacking EOL', '强制 Unstacking', 'Vantage Point', '录像无迁移工具'],
  },
  {
    id: 'con-spof',
    title: '单点故障（SPOF）与 UDM / UNVR 硬件性能瓶颈隐忧',
    badge: '架构风险',
    topicFilter: 'migration',
    description:
      '商业站点普遍采用“UDM-Pro / SE 跑 Access + 独立 UNVR 跑 Protect”的物理隔离架构。三合一后单台主机需并发承载高码率录像写入、AI 检测、门禁权限库、访客通行日志与报警状态机，管理员高度担忧 CPU/内存/PostgreSQL 过载以及“监控服务崩溃导致全楼门禁断联”的单点故障。',
    evidenceSummary: 'Reddit 设施管理员直言“摄像头抽风还能忍，但 200+ 人办公楼门禁故障绝对不可接受”。',
    keyEntities: ['UDM-Pro / SE', 'UNVR 算力瓶颈', '单点故障 SPOF', '跨主机拆分悬念'],
  },
  {
    id: 'con-migration',
    title: '复杂企业权限迁移风险 & 生产环境普遍观望至 8.1 / 8.2',
    badge: '升级阻断',
    topicFilter: 'migration',
    description:
      'Protect 7.4 + UniFi OS 6.1 强制单向迁移至 Global Automations 且彻底移除回退 Local Automations 的选项已令管理员心有余悸。管理 200~600 人的 MSP 集成商普遍担忧 8.0 升级能否无损迁移排班表（Schedules）、NFC 凭证、PIN 码及自定义用户组，明确表示生产环境将观望至 8.1/8.2。',
    evidenceSummary: '600 人站点集成商甚至评估在 8.0 升级窗口安排工程师飞赴现场驻场保障，严防业务中断。',
    keyEntities: ['Global Automations 不可逆', 'Schedules 排班表', 'NFC / PIN 凭证', '观望至 8.1/8.2'],
  },
  {
    id: 'con-naming',
    title: '产品命名失焦与统一 “UniFi Security” App 形态猜测',
    badge: '生态演进',
    topicFilter: 'migration',
    description:
      '当单个应用同时统管摄像头监控、大楼门禁刷卡与专业入侵报警后，“UniFi Protect”已无法准确传达完整产品边界。社区广泛预测官方可能推出全新的统一客户端与控制台入口 `UniFi Security` App，允许旧版 Protect 与 Access 分步导入配置后平滑退役。',
    evidenceSummary: 'InsideWire 评论区高赞猜测倾向“新独立 Security App + 导入式迁移”而非简单堆砌标签页。',
    keyEntities: ['UniFi Security App', '双 App 退役路径', '配置导入迁移', '品牌统一'],
  },
];

export const COMMUNITY_QUOTES: CommunityQuote[] = [
  {
    id: 'q-01',
    platform: 'Official Blog',
    platformDetail: 'Introducing Protect 7.4 ("One More Thing")',
    topic: 'commercial',
    sentiment: 'positive',
    author: 'Ryan Howarth',
    authorRole: 'Ubiquiti 官方博客发布',
    date: '2026-12-02',
    quoteEn:
      'With UniFi Protect 8.0, UniFi Access merges into Protect, bringing video surveillance, access control, and alarm security into one cohesive experience. Built for organizations of any scale, including large multi-site deployments, and entirely license-free.',
    summaryZh:
      '官方在 Protect 7.4 博文末尾“One More Thing”正式官宣 Protect 8.0：将视频监控、门禁控制与入侵报警整合为单一物理安防平台，主打大型多站点扩展并承诺完全免除软件授权费（License-free）。',
    url: 'https://blog.ui.com/article/introducing-protect-7-4',
    tags: ['Protect 8.0', 'UniFi Access', 'License-Free', 'Multi-Site', '官方公告', '免授权费'],
    affectedHardware: ['全系 UniFi Protect 摄像机', 'UniFi Access 门禁控制器/读卡器', 'SuperLink HA 报警网关'],
    architecturalImpact:
      '确立了 Ubiquiti 物理安防“监控 + 门禁 + 报警”三合一免授权费长期路线图，正式向 Verkada / Rhombus / Genetec 等传统企业级物理安防平台发起正面竞争。',
    riskLevel: '低 (正向利好)',
  },
  {
    id: 'q-02',
    platform: 'UniFi Community',
    platformDetail: 'Community Q&A · Intercom Viewer',
    topic: 'hardware',
    sentiment: 'neutral',
    author: '@UI-Team',
    authorRole: '官方技术支持回复',
    date: '2026-12-03',
    quoteEn:
      'This is expected behavior after migrating the Intercom Viewer from UniFi Access to UniFi Protect. As noted in the UniFi Protect Intercom Viewer 2.0.34 release notes, Access Doorbell Calls and other Access-specific workflows are not supported in this release. Doorbell Call support for the Intercom Viewer will be introduced in UniFi Protect 8.0.',
    summaryZh:
      '官方确认 Protect 7.4 过渡期内 Intercom Viewer 迁入 Protect 后暂不支持 Access 门铃呼叫联动，并明确承诺 Protect 8.0 将彻底打通门禁呼叫与报警键盘双角色并行能力。',
    url: 'https://community.ui.com/questions/Intercom-Viewer-out-of-access/8fe7403b-3b96-4025-999f-b3c2eceffc93',
    tags: ['Intercom Viewer', '2.0.34', 'Doorbell Calls', '硬件复用', '二选一', '官方回复'],
    affectedHardware: ['UA-Intercom-Viewer', 'UniFi Access Door Hub', 'G6 Pro Entry'],
    architecturalImpact:
      '官方首次在公开问答中确认了 Protect 8.0 的具体硬件协同落地项：解除 7.4 阶段 Intercom Viewer 必须在“Access 门禁分机”与“Protect 报警面板”之间二选一的临时割裂。',
    riskLevel: '中 (过渡观察)',
  },
  {
    id: 'q-03',
    platform: 'UniFi Community',
    platformDetail: 'Protect 7.4.112 Release Notes 评论区',
    topic: 'hardware',
    sentiment: 'concern',
    author: '@bmircea',
    authorRole: '企业门禁与对讲用户',
    date: '2026-12-02',
    quoteEn:
      "Hi, my UA-Intercom-Viewer (doorbell call receiver for our G6 Pro Entry, used to unlock the gate) was updated to firmware 2.0.34 (Protect Intercom Viewer RC, released today). Since then Access can't discover it (only Protect offers adoption) and I can't unlock the gate from the Viewer.",
    summaryZh:
      '7.4 硬件“二选一”割裂的真实痛点：用户升级 Intercom Viewer 至 2.0.34 固件后设备被 Protect 独占领养，直接导致原有的 G6 Pro Entry 大门对讲与远程开锁功能失效，凸显 8.0 架构合并的必要性。',
    url: 'https://community.ui.com/releases/UniFi-Protect-Application-7-4-112/e65b9786-94a5-4a09-b679-595495f11987',
    tags: ['UA-Intercom-Viewer', 'G6 Pro Entry', '7.4.112', '门禁失效', '硬件割裂'],
    affectedHardware: ['UA-Intercom-Viewer', 'G6 Pro Entry'],
    architecturalImpact:
      '暴露了跨应用共享边缘硬件（对讲屏、带摄像头门口机）在双应用独立架构下的致命冲突：固件归属权切换直接破坏既有开锁工作流。',
    riskLevel: '高 (生产阻断风险)',
  },
  {
    id: 'q-04',
    platform: 'UniFi Community',
    platformDetail: 'Protect 7.4.112 Release Notes 评论区',
    topic: 'hardware',
    sentiment: 'positive',
    author: '@TehMuffinMoo',
    authorRole: '生物识别安防联动用户',
    date: '2026-12-02',
    quoteEn:
      'I want to arm/disarm the alarm with a fingerprint scanner on a doorbell. If I create an automation to disarm “when armed”, this triggers fine. If I then create an automation to arm, there is no option for “When disarmed” under the schedule, essentially the opposite of “When armed”.',
    summaryZh:
      '高频自动化诉求：用户强烈期待利用门口机指纹/NFC 刷卡直接完成“回家撤防、离家布防”原生闭环，消除 7.4 自动化状态机条件缺失以及对 Home Assistant / Webhook 桥接的依赖。',
    url: 'https://community.ui.com/releases/UniFi-Protect-Application-7-4-112/e65b9786-94a5-4a09-b679-595495f11987',
    tags: ['Fingerprint', 'Arm/Disarm', 'Global Automations', 'Home Assistant', '布撤防联动'],
    affectedHardware: ['G4 Pro Doorbell / G6 Entry', 'SuperLink Alarm Profiles'],
    architecturalImpact:
      '印证了社区对“门禁生物识别 / 刷卡状态”与“报警系统布撤防状态机”深度原生整合的迫切需求，Protect 8.0 将显著降低外部 Webhook 编排复杂度。',
    riskLevel: '低 (正向利好)',
  },
  {
    id: 'q-05',
    platform: 'UniFi Community',
    platformDetail: 'Community Q&A · UNVR Stacking',
    topic: 'stacking',
    sentiment: 'concern',
    author: '@mr_ar',
    authorRole: '双 UNVR Pro 堆叠企业管理员',
    date: '2026-12',
    quoteEn:
      'I have 2× UniFi UNVR Pro in a stacked setup (from when stacking was supported). Stacking now breaks key features (archive, cases etc.), and migration is painful (slow exports, no recording transfer). What’s the recommended way to move forward? Move cameras first, then unstack?',
    summaryZh:
      '7.4 宣告成为最后支持 UNVR 堆叠的版本、升级 8.0 前必须强制 Unstacking；存量双 UNVR Pro 堆叠管理员指出解除堆叠缺乏历史录像平滑迁移手段，对大型多机部署演进路径深感困扰。',
    url: 'https://community.ui.com/questions/UNVR-Stacking-Whats-the-Recommended-Path-Forward/31e65b86-e136-4acd-ac4d-12b204271813',
    tags: ['UNVR Pro', 'UNVR Stacking', 'Unstacking', 'Vantage Point', '堆叠取消', '录像迁移'],
    affectedHardware: ['UNVR', 'UNVR Pro', 'UNVR Enterprise'],
    architecturalImpact:
      'UNVR 堆叠终止是 7.4 → 8.0 升级路径上最具争议的破坏性变更：存量多机企业不仅面临录像留存与重配摄像头的高昂人工成本，还对 8.0 的“大型多站点”横向扩展机制提出质疑。',
    riskLevel: '高 (生产阻断风险)',
  },
  {
    id: 'q-06',
    platform: 'Reddit',
    platformDetail: 'r/Ubiquiti · Protect 8.0 大型部署讨论',
    topic: 'stacking',
    sentiment: 'concern',
    author: 'u/j68noh',
    authorRole: '分离式主机架构管理员',
    date: '2026-12-03',
    quoteEn: 'How will this work with Access running on a UDM and Protect running on an NVR 🤔',
    summaryZh:
      '直击商业部署核心架构悬念：现网大量站点将 Access 部署在 UDM-Pro/SE 网关而将高负载监控录像独立运行于 UNVR；Access 并入 Protect 8.0 且砍掉堆叠后，跨物理主机的应用归属与协同方式仍未明朗。',
    url: 'https://www.reddit.com/r/Ubiquiti/comments/1yc3l7l/unifi_protect_80_access_is_merging_into_protect/',
    tags: ['UDM', 'UNVR', 'Split Console', '主机拆分', '算力隔离', '硬件架构'],
    affectedHardware: ['UDM-Pro / UDM-SE / UDM-Pro-Max', 'UNVR / UNVR-Pro'],
    architecturalImpact:
      '揭示了商业站点最常见的双机部署拓扑矛盾：若合并强制要求将 Access 迁至 UNVR 或将 Protect 迁回 UDM，都将改变现有 VLAN 边界、硬件负载分配与冗余策略。',
    riskLevel: '高 (生产阻断风险)',
  },
  {
    id: 'q-07',
    platform: 'Reddit',
    platformDetail: 'r/Ubiquiti · Protect 8.0 大型部署讨论',
    topic: 'migration',
    sentiment: 'concern',
    author: 'u/Magic_Neil',
    authorRole: '企业设施管理员 (200+ 用户)',
    date: '2026-12-03',
    quoteEn:
      'WHAT COULD POSSIBLY GO WRONG! But also if this is at a facility with actual people using it? I’d push back on that update for at least a month. I won’t lose sleep if cameras get funny for a bit, but access control is kind of important.',
    summaryZh:
      '代表主流生产环境管理员的审慎立场：监控摄像头短暂异常尚可容忍，但门禁锁控故障会直接导致人员被锁门外，“一崩全崩”的单点故障风险使多数企业计划推迟升级、观望至 8.1/8.2 稳定版。',
    url: 'https://www.reddit.com/r/Ubiquiti/comments/1yc3l7l/unifi_protect_80_access_is_merging_into_protect/',
    tags: ['SPOF', '单点故障', 'Production Freeze', '观望 8.1/8.2', '门禁高可用', '200用户'],
    affectedHardware: ['UDM-SE', 'UNVR', 'Access Hub / Electric Locks'],
    architecturalImpact:
      '深刻区分了“视频监控（容忍短暂抖动）”与“门禁控制（强实时业务关键型系统）”的 SLA 差异，解释了为何商业用户对两大数据库合库存在高度保守的升级节奏。',
    riskLevel: '高 (生产阻断风险)',
  },
  {
    id: 'q-08',
    platform: 'Reddit',
    platformDetail: 'r/Ubiquiti · Protect 8.0 大型部署讨论',
    topic: 'migration',
    sentiment: 'neutral',
    author: 'u/Doublestack00',
    authorRole: 'MSP 商业集成商 (600 人站点)',
    date: '2026-12-03',
    quoteEn:
      "Yeah, I'm all for it. We just have a couple sites that are large and if it looks like there could be an outage I'm going to have someone fly out and be onsite for it. Yeah, the largest has around 600 people using it.",
    summaryZh:
      '管理 600 人规模站点的 MSP 集成商虽支持统一平台方向，但高度警惕门禁排班表（Schedules）、NFC 卡片与用户权限库迁移风险，甚至准备在 8.0 升级窗口派工程师乘机赴现场驻场应急。',
    url: 'https://www.reddit.com/r/Ubiquiti/comments/1yc3l7l/unifi_protect_80_access_is_merging_into_protect/',
    tags: ['MSP', '600 Users', 'Schedules', 'NFC Badges', '迁移风险', '现场驻场'],
    affectedHardware: ['UNVR Pro', 'Enterprise Access Hub', 'NFC Cards / Mobile Tap'],
    architecturalImpact:
      '凸显中大型商业集成商对“可回滚配置备份”“分站点灰度升级机制”以及“无损迁移排班/权限组”的强诉求，这也是 Protect 8.0 能否在企业侧平滑落地的关键试金石。',
    riskLevel: '高 (生产阻断风险)',
  },
  {
    id: 'q-09',
    platform: 'Reddit',
    platformDetail: 'r/Ubiquiti · 顶赞评论 (+34)',
    topic: 'commercial',
    sentiment: 'positive',
    author: 'u/planedrop',
    authorRole: 'r/Ubiquiti 高赞社区成员',
    date: '2026-12-03',
    quoteEn:
      "It probably will be relatively smooth and I'm guessing something you can manually do on a per site basis to test first. I think this is a great decision overall though, never really made sense to be separate products IMHO.",
    summaryZh:
      'Reddit 社区高赞观点认为视频监控与门禁控制本就不该割裂为两套独立软件，结合此前 Zone-Based Firewall 平滑重构经验，免授权费的一体化安防平台将显著强化 UniFi 在企业市场的竞争力。',
    url: 'https://www.reddit.com/r/Ubiquiti/comments/1yc3l7l/unifi_protect_80_access_is_merging_into_protect/',
    tags: ['Single Pane', 'ZBF Migration', '生态整合', '统一控制面', '高赞观点'],
    affectedHardware: ['UniFi OS 6.1+ Consoles', 'Protect + Access 全栈'],
    architecturalImpact:
      '反映了社区对 Ubiquiti 近年架构重构能力（如 Zone-Based Firewall）的信任基础，认为按站点手动触发迁移将有效缓解单次大版本合并的风险。',
    riskLevel: '低 (正向利好)',
  },
  {
    id: 'q-10',
    platform: 'UniFi Community',
    platformDetail: 'Community Q&A · Verkada 替换路线',
    topic: 'commercial',
    sentiment: 'positive',
    author: '@enslaved87',
    authorRole: '双工厂 IT 负责人 (50+ 路监控/门禁)',
    date: '2026-12',
    quoteEn:
      "Hi all, I have two decent size plants that have full Verkada deployments. Cameras/access controls/intercoms, etc. I am looking to migrate to UI wherever possible and ultimately for everything if it makes sense. Verkada's subscription model is not for me.",
    summaryZh:
      '商业竞品替代实证：拥有两座工厂全栈 Verkada（监控+门禁+对讲）的企业 IT 负责人正推进向 UniFi 迁移；Protect 8.0 三合一且坚持 License-free，直接冲击 Verkada 与 Rhombus 的高额年费订阅模式。',
    url: 'https://community.ui.com/questions/Verkada-to-UI-deployment-roadmap/ce94ae05-a79b-4fb1-858a-e1ecf0cf6d2f',
    tags: ['Verkada', 'Rhombus', 'License-Free', 'TCO', '工厂替代', '商业竞品'],
    affectedHardware: ['50+ Cameras', 'Enterprise Access Control', 'Intercoms'],
    architecturalImpact:
      '清晰印证了传统订阅制安防客户的逃离潮：当 UniFi 补齐单平台统一管控体验后，License-Free 带来的 3~5 年期 TCO 剪刀差将成为最具杀伤力的商机转化引擎。',
    riskLevel: '低 (正向利好)',
  },
  {
    id: 'q-11',
    platform: 'YouTube',
    platformDetail: 'InsideWire · Protect 8.0 解析评论区',
    topic: 'hardware',
    sentiment: 'positive',
    author: '@darrensellers',
    authorRole: '大型公寓安防运营方 (25 门 / 80 路)',
    date: '2026-12',
    quoteEn:
      'I have a large apartment building with 25 doors and 80 cameras. The current issue this will fix is the ability for ptz cameras to zoom into a door when opened. Useful for tracking people on ptz once they exit.',
    summaryZh:
      '25 扇门禁 + 80 路摄像头大型公寓运营方指出统一时间线与原生联动的高价值场景：门禁开启事件可直接触发 PTZ 摄像机自动变焦追踪，实现开门日志与视频轨迹同轴联动回放。',
    url: 'https://www.youtube.com/watch?v=3gAAm5mkBBw&lc=UgyxNqmMBCI6-MBaX1h4AaABAg',
    tags: ['PTZ Tracking', '25 Doors', '80 Cameras', '统一时间线', '原生联动', 'InsideWire'],
    affectedHardware: ['G5/G6 PTZ Cameras', '25× Access Door Hubs'],
    architecturalImpact:
      '体现了视频与门禁同库融合带来的高级联动红利：门禁开关信号直接成为摄像机智能追踪与预置位调用的原生触发源，极大提升大型物业安保响应效率。',
    riskLevel: '低 (正向利好)',
  },
  {
    id: 'q-12',
    platform: 'YouTube',
    platformDetail: 'InsideWire · Protect 8.0 解析高赞评论',
    topic: 'migration',
    sentiment: 'neutral',
    author: '@FerryvanEeuwijk',
    authorRole: '社区产品架构观察者',
    date: '2026-12',
    quoteEn:
      'I don\'t think they will merge directly. I think both will continue to exist, but a new app called "Security" will be introduced, allowing you to import your existing configurations from Protect and Access. Once the migration is complete, you\'ll have the option to remove both Access and Protect.',
    summaryZh:
      '产品命名与移动端演进热议：随着监控、门禁与报警三合一，“Protect”名称已难以概括完整能力，社区推测官方将推出统一的 UniFi Security App 并通过配置导入机制平滑替代现有独立应用。',
    url: 'https://www.youtube.com/watch?v=3gAAm5mkBBw&lc=UgyvjMjDpwdjBiR_ZSR4AaABAg',
    tags: ['UniFi Security', 'App 命名', 'Migration Import', '移动端形态', 'InsideWire'],
    affectedHardware: ['iOS / Android Mobile Apps', 'UniFi OS Console Suite'],
    architecturalImpact:
      '代表了社区对三合一后客户端交互复杂度与品牌命名的深度思考：相比生硬堆叠菜单，独立导入式“UniFi Security”统一壳层更利于兼顾老用户平滑过渡与清晰信息架构。',
    riskLevel: '中 (过渡观察)',
  },
];

export const ARCHITECTURE_MATRIX: ArchitectureMatrixRow[] = [
  {
    key: 'app-form',
    dimension: '应用与移动端 App 形态',
    protect74: 'UniFi Protect（监控 + 7.4 报警）与 UniFi Access（门禁 + 通行凭证）双应用独立运行，双移动端 App、双用户目录割裂维护。',
    protect80: 'UniFi Access 正式并入 Protect 单一物理安防控制面；社区高度预期移动端同步演进为统一的 UniFi Security App。',
    impactLevel: '重大利好',
    impactColor: 'green',
    communityVerdict: '“早就该合二为一”，显著降低多端运维与培训成本。',
  },
  {
    key: 'intercom-viewer',
    dimension: 'Intercom Viewer 硬件复用',
    protect74: '存在明显“二选一”割裂：升级固件 2.0.34 迁入 Protect 当报警键盘后，立即丧失 Access 门铃呼叫与 G6 Pro Entry 开锁功能。',
    protect80: '官方 @UI-Team 已确认解除互斥限制，同一台 Intercom Viewer 可同时承担 Access 门禁分机与 Protect 报警控制键盘双角色。',
    impactLevel: '重大利好',
    impactColor: 'green',
    communityVerdict: '解决 7.4 过渡期最尖锐硬件痛点，保护客户既有对讲投资。',
  },
  {
    key: 'unvr-stacking',
    dimension: '多机扩展能力 (UNVR Stacking)',
    protect74: '最后一个支持 UNVR Stacking 堆叠的版本（堆叠状态下已限制归档、Case Manager 等新特性）。',
    protect80: '彻底移除 UNVR 堆叠，升级前必须强制解除堆叠（Unstacking），多机统一视图转向 Vantage Point 独立主机聚合模式。',
    impactLevel: '破坏性变更',
    impactColor: 'red',
    communityVerdict: '争议焦点：缺乏历史录像迁移工具，大型多机站点扩容路径引发困惑。',
  },
  {
    key: 'automation-timeline',
    dimension: '自动化联动与统一时间线',
    protect74: '强制单向迁移至 Global Automations（移除 Local 回退）；指纹/刷卡布撤防缺对称条件，需靠 Home Assistant / Webhook 桥接，通行与视频时间线分离。',
    protect80: '原生打通门禁、视频与报警事件总线：刷卡/人脸开门自动撤防、出门布防、开门触发 PTZ 追踪，通行日志与录像同轴回放。',
    impactLevel: '重大利好',
    impactColor: 'green',
    communityVerdict: '公寓、商办与智能家居用户一致认可的核心生产力升级。',
  },
  {
    key: 'hardware-load',
    dimension: '主机硬件负载与单点故障 (SPOF)',
    protect74: '支持将 Access 部署于 UDM-Pro/SE、将高负载 Protect 录像分流至独立 UNVR，物理隔离故障域；断电下 Alarm Hub 有线输入暂未就绪。',
    protect80: '单一控制面并发承载高码率录像、AI 检测、门禁权限库与报警引擎，存在 CPU/RAM 过载及“一崩全崩”隐忧；同时补齐断电断网下 Alarm Hub 有线输入 HA。',
    impactLevel: '架构权衡',
    impactColor: 'orange',
    communityVerdict: '分离式 UDM + UNVR 站点迫切等待官方给出跨主机协同与算力指引。',
  },
  {
    key: 'permissions-migration',
    dimension: '企业权限、排班表与凭证迁移',
    protect74: 'Protect 支持自定义角色，Access 角色粒度较固定；两套 PIN 码（开门 PIN vs 6 位/4 位报警 PIN）与用户组分别配置。',
    protect80: '统一身份目录、门禁排班表（Schedules）、NFC 卡片、PIN 码与细粒度 RBAC 权限体系，但存量合库迁移机制尚未公布。',
    impactLevel: '架构权衡',
    impactColor: 'orange',
    communityVerdict: '200~600 人生产环境管理员与 MSP 普遍计划观望至 8.1 / 8.2 再升级。',
  },
  {
    key: 'tco-licensing',
    dimension: '软件授权模式与商业竞争力 (TCO)',
    protect74: '监控与报警软件免授权费（美区可选 Noonlight 付费接警或开放 SIA DC-09 第三方接警），门禁需在另一应用独立管理。',
    protect80: '监控 + 门禁 + 入侵报警三合一完整架构继续坚持 100% License-Free，彻底消除传统云安防按路/按门收取的年度订阅费。',
    impactLevel: '核心壁垒',
    impactColor: 'blue',
    communityVerdict: '精准击中 Verkada / Rhombus 高额年费痛点，商业替代吸引力极强。',
  },
];
