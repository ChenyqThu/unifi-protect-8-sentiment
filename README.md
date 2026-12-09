# UniFi Protect 8.0 × UniFi Access 全球社区舆情调研分析控制台

- **线上访问地址（Cloudflare Pages）**: https://unifi-protect-8-sentiment.pages.dev
- **部署预览快照**: https://8e3b15c4.unifi-protect-8-sentiment.pages.dev
- **源码仓库（GitHub）**: https://github.com/ChenyqThu/unifi-protect-8-sentiment

基于 **Vite + React 19 + TypeScript + `@chenyqthu/omada-ui-kit@0.7.1`** 构建的纯静态企业级单页调研分析网站，系统汇总并可视化呈现 Ubiquiti 2026-12-02 预告 **UniFi Protect 8.0 合并 UniFi Access** 后，来自 Reddit（`r/Ubiquiti`、`r/UnifiProtect`）、UniFi 官方社区（`community.ui.com`）、官方博客（`blog.ui.com`）与 YouTube（InsideWire）的全球社区真实反馈、正反观点对比与架构演进矩阵。

## 核心页面模块

1. **顶部概览与核心指标（KPI Cards + 平台/情绪图表）**
   - 展示 148 条采样技术讨论的情绪分布（正面期待 46% / 中立观望 26% / 架构担忧 28%）及 2026-12-02 官宣时间轴。
   - 集成可交互的平台分布环形图（点击平台直接下钻筛选原贴）与 4 大议题堆叠柱状图。
2. **正反观点对比看板**
   - 双栏对比「生态整合红利（硬件双角色并行、原生联动与统一时间线、免授权费商业 TCO）」与「商业落地雷区（UNVR 堆叠取消、单点故障与主机瓶颈、复杂权限迁移观望至 8.1/8.2、UniFi Security App 形态猜测）」。
3. **客户原贴与原话引用墙（12 条可溯源真实样本）**
   - 每条卡片包含平台标签、议题分类、作者与身份标识、英文原话引用（Blockquote）、中文核心提炼、深度透视抽屉以及可直接点击跳转的原贴真实 URL。
   - 支持按议题维度、来源平台、情绪态度及中英文关键词实时联动检索。
4. **Protect 7.4 独立架构 vs Protect 8.0 融合架构对比矩阵**
   - 从应用形态、Intercom Viewer 复用、UNVR Stacking 多机扩展、自动化联动、硬件负载与 SPOF、权限迁移及软件授权成本 7 个维度结构化对比。

## 目录结构

```text
unifi-protect-8-sentiment/
├── index.html                 # 页面入口与标题元数据
├── package.json               # 依赖与构建/验证/部署脚本
├── tsconfig.json              # TypeScript Solution 配置
├── tsconfig.app.json          # 前端源码严格类型检查配置
├── vite.config.ts             # Vite 纯静态 SPA 构建配置
├── wrangler.jsonc             # Cloudflare Pages 部署配置
└── src/
    ├── main.tsx               # React 19 挂载入口（引入 omada-ui-kit 样式）
    ├── index.css              # 深海军蓝顶栏 (#0f172a) + Omada 翡翠绿 (#00a870) 样式 tokens
    ├── data/
    │   └── researchData.ts    # 12 条真实社区原话、KPI、时间线、正反观点与 7.4 vs 8.0 矩阵数据
    └── App.tsx                # Omada 控制台主界面（含 OmadaAgentProvider 与交互抽屉）
```

## 本地开发与验证

```bash
npm install
npm run typecheck
npm run verify:omada
npm run build
npm run dev
```
