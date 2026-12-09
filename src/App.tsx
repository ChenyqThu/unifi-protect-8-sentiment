import React, { useMemo, useState } from 'react';
import {
  Col,
  Row,
  OmadaProvider,
  SAlert,
  SAppShell,
  SAvatar,
  SButton,
  SCard,
  SEmpty,
  SInput,
  SKpiCard,
  SPageHeader,
  SSelect,
  STable,
  STabs,
  STag,
  useOmadaTheme,
  type ColumnsType,
  type SNavGroup,
  type STagColor,
} from '@chenyqthu/omada-ui-kit/core';
import { SDetailInspectorDrawer } from '@chenyqthu/omada-ui-kit/blocks';
import { SBarChart, SDonutSummaryCard } from '@chenyqthu/omada-ui-kit/charts';
import { SIcon } from '@chenyqthu/omada-ui-kit/assets';
import { OmadaAgentProvider, useOmadaAgentAction } from '@chenyqthu/omada-ui-kit/agent';
import {
  ARCHITECTURE_MATRIX,
  COMMUNITY_QUOTES,
  CONS_ITEMS,
  KEY_TIMELINE_EVENTS,
  PLATFORM_DISTRIBUTION,
  PLATFORM_TAG_COLOR,
  PROS_ITEMS,
  SAMPLE_TOTAL,
  SENTIMENT_META,
  SENTIMENT_OVERVIEW,
  TOPIC_LABELS,
  TOPIC_SENTIMENT_CHART,
  type ArchitectureMatrixRow,
  type CommunityQuote,
  type QuoteTopic,
  type SentimentType,
  type SourcePlatform,
  type TopicCategory,
} from './data/researchData';

type PlatformFilter = 'all' | SourcePlatform;
type SentimentFilter = 'all' | SentimentType;

const VALID_TOPICS = new Set<TopicCategory>([
  'all',
  'hardware',
  'stacking',
  'migration',
  'commercial',
]);

const VALID_PLATFORMS = new Set<PlatformFilter>([
  'all',
  'Reddit',
  'UniFi Community',
  'Official Blog',
  'YouTube',
]);

const VALID_SENTIMENTS = new Set<SentimentFilter>(['all', 'positive', 'neutral', 'concern']);

const SECTION_DOM_IDS: Record<string, string> = {
  overview: 'section-overview',
  'pros-cons': 'section-pros-cons',
  quotes: 'section-quotes',
  matrix: 'section-matrix',
};

const DashboardContent: React.FC = () => {
  const { resolvedTheme, setThemeMode } = useOmadaTheme();

  const [activeNav, setActiveNav] = useState<string>('overview');
  const [topicFilter, setTopicFilter] = useState<TopicCategory>('all');
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('all');
  const [sentimentFilter, setSentimentFilter] = useState<SentimentFilter>('all');
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [activeQuote, setActiveQuote] = useState<CommunityQuote | null>(null);

  const navigateToSection = (sectionKey: string) => {
    setActiveNav(sectionKey);
    const domId = SECTION_DOM_IDS[sectionKey];
    if (domId && typeof document !== 'undefined') {
      const target = document.getElementById(domId);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const resetAllFilters = () => {
    setTopicFilter('all');
    setPlatformFilter('all');
    setSentimentFilter('all');
    setSearchKeyword('');
  };

  const jumpToQuotesWithTopic = (topic: QuoteTopic) => {
    setTopicFilter(topic);
    setPlatformFilter('all');
    setSentimentFilter('all');
    navigateToSection('quotes');
  };

  useOmadaAgentAction({
    id: 'sentiment.filterQuotes',
    label: 'Filter Community Verbatim Quotes',
    description:
      'Filters the community quote wall by { topic, platform, sentiment, keyword } and scrolls to the quotes section.',
    handler: (payload) => {
      const input = (payload && typeof payload === 'object' ? payload : {}) as Record<
        string,
        unknown
      >;
      if (typeof input.topic === 'string' && VALID_TOPICS.has(input.topic as TopicCategory)) {
        setTopicFilter(input.topic as TopicCategory);
      }
      if (
        typeof input.platform === 'string' &&
        VALID_PLATFORMS.has(input.platform as PlatformFilter)
      ) {
        setPlatformFilter(input.platform as PlatformFilter);
      }
      if (
        typeof input.sentiment === 'string' &&
        VALID_SENTIMENTS.has(input.sentiment as SentimentFilter)
      ) {
        setSentimentFilter(input.sentiment as SentimentFilter);
      }
      if (typeof input.keyword === 'string') {
        setSearchKeyword(input.keyword);
      }
      navigateToSection('quotes');
      return {
        topic: input.topic ?? topicFilter,
        platform: input.platform ?? platformFilter,
        sentiment: input.sentiment ?? sentimentFilter,
        keyword: input.keyword ?? searchKeyword,
      };
    },
  });

  useOmadaAgentAction({
    id: 'sentiment.resetFilters',
    label: 'Reset All Quote Filters',
    description: 'Clears topic, platform, sentiment, and keyword search filters.',
    handler: () => {
      resetAllFilters();
      return { totalVisible: COMMUNITY_QUOTES.length };
    },
  });

  useOmadaAgentAction({
    id: 'sentiment.switchTheme',
    label: 'Switch Omada Console Theme',
    description: 'Toggles Light or Dark mode on the Omada Intelligence Console.',
    handler: (mode) => {
      const next = mode === 'dark' ? 'dark' : mode === 'light' ? 'light' : resolvedTheme === 'dark' ? 'light' : 'dark';
      setThemeMode(next);
      return { theme: next };
    },
  });

  const topicCounts = useMemo(() => {
    const counts: Record<TopicCategory, number> = {
      all: COMMUNITY_QUOTES.length,
      hardware: 0,
      stacking: 0,
      migration: 0,
      commercial: 0,
    };
    for (const q of COMMUNITY_QUOTES) {
      counts[q.topic] += 1;
    }
    return counts;
  }, []);

  const filteredQuotes = useMemo(() => {
    const query = searchKeyword.trim().toLowerCase();
    return COMMUNITY_QUOTES.filter((item) => {
      const matchTopic = topicFilter === 'all' || item.topic === topicFilter;
      const matchPlatform = platformFilter === 'all' || item.platform === platformFilter;
      const matchSentiment = sentimentFilter === 'all' || item.sentiment === sentimentFilter;
      if (!matchTopic || !matchPlatform || !matchSentiment) {
        return false;
      }
      if (!query) {
        return true;
      }
      const haystack = [
        item.quoteEn,
        item.summaryZh,
        item.author,
        item.authorRole,
        item.platform,
        item.platformDetail,
        TOPIC_LABELS[item.topic],
        ...item.tags,
        ...item.affectedHardware,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [topicFilter, platformFilter, sentimentFilter, searchKeyword]);

  const hasActiveFilters =
    topicFilter !== 'all' ||
    platformFilter !== 'all' ||
    sentimentFilter !== 'all' ||
    searchKeyword.trim().length > 0;

  const navGroups: SNavGroup[] = useMemo(
    () => [
      {
        key: 'research-modules',
        label: '舆情调研看板',
        items: [
          {
            key: 'overview',
            label: '概览与情绪指标',
            icon: <SIcon name="dashboard-tab-overview" size={18} />,
          },
          {
            key: 'pros-cons',
            label: '正反观点对比',
            icon: <SIcon name="sidebar-icon-icon-security-on" size={18} />,
            badge: '3 vs 4',
          },
          {
            key: 'quotes',
            label: '原贴与引用墙',
            icon: <SIcon name="sidebar-icon-icon-audit-log-on" size={18} />,
            badge: COMMUNITY_QUOTES.length,
          },
          {
            key: 'matrix',
            label: '7.4 vs 8.0 矩阵',
            icon: <SIcon name="sidebar-icon-icon-camera-on" size={18} />,
          },
        ],
      },
      {
        key: 'quick-topics',
        label: '热点议题直达',
        items: [
          {
            key: 'topic-hardware',
            label: '硬件复用与联动',
            icon: <SIcon name="dashboard-tab-application" size={18} />,
            badge: topicCounts.hardware,
          },
          {
            key: 'topic-stacking',
            label: 'UNVR 堆叠争议',
            icon: <SIcon name="sidebar-icon-icon-alert-on" size={18} />,
            badge: topicCounts.stacking,
          },
          {
            key: 'topic-migration',
            label: '性能与迁移风险',
            icon: <SIcon name="sidebar-icon-icon-alert-on" size={18} />,
            badge: topicCounts.migration,
          },
          {
            key: 'topic-commercial',
            label: '免授权商业对比',
            icon: <SIcon name="sidebar-icon-icon-security-on" size={18} />,
            badge: topicCounts.commercial,
          },
        ],
      },
    ],
    [topicCounts],
  );

  const handleSidebarSelect = (key: string) => {
    if (key.startsWith('topic-')) {
      const topic = key.replace('topic-', '') as QuoteTopic;
      jumpToQuotesWithTopic(topic);
      return;
    }
    navigateToSection(key);
  };

  const matrixColumns: ColumnsType<ArchitectureMatrixRow> = useMemo(
    () => [
      {
        title: '核心对比维度',
        dataIndex: 'dimension',
        key: 'dimension',
        width: 190,
        render: (text: string) => <strong style={{ color: 'var(--omada-text-primary)' }}>{text}</strong>,
      },
      {
        title: 'UniFi Protect 7.4（独立双应用架构）',
        dataIndex: 'protect74',
        key: 'protect74',
        render: (text: string) => <div className="matrix-cell-muted">{text}</div>,
      },
      {
        title: 'UniFi Protect 8.0（Access 融合架构）',
        dataIndex: 'protect80',
        key: 'protect80',
        render: (text: string) => <div className="matrix-cell-text">{text}</div>,
      },
      {
        title: '演进评级',
        dataIndex: 'impactLevel',
        key: 'impactLevel',
        width: 112,
        render: (label: ArchitectureMatrixRow['impactLevel'], row: ArchitectureMatrixRow) => (
          <STag color={row.impactColor} variant="solid">
            {label}
          </STag>
        ),
      },
      {
        title: '全球社区共识研判',
        dataIndex: 'communityVerdict',
        key: 'communityVerdict',
        width: 240,
        render: (text: string) => <div className="matrix-cell-muted">{text}</div>,
      },
    ],
    [],
  );

  return (
    <SAppShell
      edition="pro"
      shellVariant="controller"
      activeKey={activeNav}
      onSelect={handleSidebarSelect}
      navGroups={navGroups}
      orgTags={['Competitive Intel', 'UniFi Protect 8.0']}
      userName="Omada Intelligence"
      userEmail="research@omada-intel.local"
      notificationCount={4}
      onNotificationClick={() => navigateToSection('quotes')}
      topBarExtra={
        <SButton
          size="small"
          variant="primary"
          href={SENTIMENT_OVERVIEW.blogUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          官方 7.4 / 8.0 博文 ↗
        </SButton>
      }
    >
      <div className="research-shell-main">
        {/* Module 1: Overview, KPI Cards & Visual Analytics */}
        <section id="section-overview" className="research-section">
          <SPageHeader
            title="UniFi Protect 8.0 合并 UniFi Access 全球社区舆情调研分析"
            description="深度追踪 2026-12-02 Ubiquiti 官宣三合一物理安防平台后，Reddit (r/Ubiquiti · r/UnifiProtect)、UniFi 官方社区与 YouTube InsideWire 的商业集成商与用户反馈"
            extra={
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <SButton variant="secondary" onClick={() => navigateToSection('matrix')}>
                  7.4 vs 8.0 架构矩阵
                </SButton>
                <SButton
                  variant="primary"
                  icon={<SIcon name="link" size={15} />}
                  onClick={() => navigateToSection('quotes')}
                >
                  浏览 12 条原贴证据墙
                </SButton>
              </div>
            }
          />

          <div style={{ marginBottom: 16 }}>
            <SAlert
              type="info"
              title="核心事件脉络（2026-12-02 官宣）— “One platform. Every layer of physical security. No licenses.”"
              description="Ubiquiti 在《Introducing Protect 7.4》文末 'One More Thing' 正式预告 UniFi Protect 8.0：将 UniFi Access 门禁系统并入 Protect，形成视频监控 + 门禁控制 + 入侵报警（SuperLink HA / Noonlight / SIA DC-09）三合一免授权费平台；但同步落地的 Protect 7.4 强制取消 UNVR 堆叠（Stacking）并单向迁移 Global Automations，引爆全球企业管理员与 MSP 集成商的正反激辩。"
            />
          </div>

          <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
            <Col xs={24} sm={12} xl={6}>
              <SKpiCard
                title="正面期待占比 (生态整合红利)"
                value={`${SENTIMENT_OVERVIEW.positivePct}%`}
                accentColor="var(--omada-brand)"
                icon={<SIcon name="guard-devices" size={36} />}
                meta={
                  <span className="kpi-meta-accent">
                    {SENTIMENT_OVERVIEW.positiveCount} / {SAMPLE_TOTAL} 样本 · Intercom 双角色复用、统一时间线与免授权费 TCO
                  </span>
                }
                onClick={() => {
                  setSentimentFilter('positive');
                  setTopicFilter('all');
                  setPlatformFilter('all');
                  navigateToSection('quotes');
                }}
              />
            </Col>
            <Col xs={24} sm={12} xl={6}>
              <SKpiCard
                title="中立观望占比 (升级节奏保守)"
                value={`${SENTIMENT_OVERVIEW.neutralPct}%`}
                accentColor="var(--omada-info)"
                icon={<SIcon name="ipc-surveillance-network" size={36} />}
                meta={
                  <span className="kpi-meta-accent">
                    {SENTIMENT_OVERVIEW.neutralCount} / {SAMPLE_TOTAL} 样本 · 等待 8.0 Release Notes，生产环境观望至 8.1/8.2
                  </span>
                }
                onClick={() => {
                  setSentimentFilter('neutral');
                  setTopicFilter('all');
                  setPlatformFilter('all');
                  navigateToSection('quotes');
                }}
              />
            </Col>
            <Col xs={24} sm={12} xl={6}>
              <SKpiCard
                title="架构担忧占比 (商业落地雷区)"
                value={`${SENTIMENT_OVERVIEW.concernPct}%`}
                accentColor="var(--omada-warning)"
                icon={<SIcon name="alert" size={36} />}
                meta={
                  <span className="kpi-meta-accent">
                    {SENTIMENT_OVERVIEW.concernCount} / {SAMPLE_TOTAL} 样本 · UNVR 堆叠取消、单点故障与 600 人权限迁移风险
                  </span>
                }
                onClick={() => {
                  setSentimentFilter('concern');
                  setTopicFilter('all');
                  setPlatformFilter('all');
                  navigateToSection('quotes');
                }}
              />
            </Col>
            <Col xs={24} sm={12} xl={6}>
              <SKpiCard
                title="关键官宣节点 & 覆盖平台"
                value={SENTIMENT_OVERVIEW.announcementDate}
                accentColor="var(--omada-brand)"
                icon={<SIcon name="nvr" size={36} />}
                meta={
                  <span className="kpi-meta-accent">
                    4 大核心信源（Reddit / 官方社区 / YouTube InsideWire / 官方博客）
                  </span>
                }
                onClick={() => navigateToSection('matrix')}
              />
            </Col>
          </Row>

          <Row gutter={[16, 16]}>
            <Col xs={24} lg={10}>
              <SDonutSummaryCard
                title="核心讨论平台样本分布"
                centerValue={String(SAMPLE_TOTAL)}
                centerLabel="有效讨论样本"
                layout="vertical"
                extra={<STag color="green">点击平台可筛选原贴</STag>}
                data={PLATFORM_DISTRIBUTION.map((item) => ({
                  ...item,
                  clickable: true,
                }))}
                onItemClick={(item) => {
                  const p = item.key as SourcePlatform;
                  if (VALID_PLATFORMS.has(p)) {
                    setPlatformFilter(p);
                    setTopicFilter('all');
                    setSentimentFilter('all');
                    navigateToSection('quotes');
                  }
                }}
              />
            </Col>
            <Col xs={24} lg={14}>
              <SCard
                title="核心议题维度情绪分布对比 & 舆情演进时间轴"
                subtitle="按 4 大核心技术/商业议题拆解正面期待、中立观望与架构担忧样本数"
                extra={<STag color="blue">2026-12-02 ~ 12-09</STag>}
              >
                <SBarChart
                  stacked
                  height={232}
                  categories={TOPIC_SENTIMENT_CHART.categories}
                  series={TOPIC_SENTIMENT_CHART.series}
                  unit="条"
                  showLegend
                  legendPosition="top"
                />
                <div className="timeline-grid">
                  {KEY_TIMELINE_EVENTS.map((ev) => (
                    <div key={ev.date} className="timeline-step">
                      <div className="timeline-step-head">
                        <span className="timeline-date">{ev.date}</span>
                        <STag color={ev.tone}>{ev.tag}</STag>
                      </div>
                      <div className="timeline-title">{ev.title}</div>
                      <div className="timeline-detail">{ev.detail}</div>
                    </div>
                  ))}
                </div>
              </SCard>
            </Col>
          </Row>
        </section>

        {/* Module 2: Dual-Column Pros vs Cons Board */}
        <section id="section-pros-cons" className="research-section">
          <div className="research-section-header">
            <div>
              <h2 className="research-section-title">
                <SIcon name="sidebar-icon-icon-security-on" size={20} />
                正反观点对比看板：生态整合红利 vs 商业落地雷区
              </h2>
              <p className="research-section-subtitle">
                结构化提炼社区呼声最高的三大正向驱动力，以及商业集成商（MSP）与大型企业管理员集中质疑的四大风险雷区
              </p>
            </div>
            <STag color="green" variant="subtle">
              点击卡片底部按钮可直达对应原贴证据
            </STag>
          </div>

          <Row gutter={[16, 16]}>
            <Col xs={24} lg={12}>
              <SCard
                title="生态整合红利 — 正面支持与高频诉求"
                subtitle="三大核心驱动力推动家庭高端玩家与商业用户期待 Protect 8.0"
                extra={
                  <STag color="green" variant="solid">
                    正面期待 46%
                  </STag>
                }
              >
                <div className="procon-list">
                  {PROS_ITEMS.map((item) => (
                    <div key={item.id} className="procon-item">
                      <div className="procon-item-header">
                        <h3 className="procon-item-title">{item.title}</h3>
                        <STag color="green">{item.badge}</STag>
                      </div>
                      <p className="procon-item-desc">{item.description}</p>
                      <div className="procon-item-footer">
                        <div className="procon-chips">
                          {item.keyEntities.map((entity) => (
                            <STag key={entity} color="grey">
                              {entity}
                            </STag>
                          ))}
                        </div>
                        <SButton
                          size="small"
                          variant="outline"
                          onClick={() => jumpToQuotesWithTopic(item.topicFilter)}
                        >
                          查看相关原贴 →
                        </SButton>
                      </div>
                    </div>
                  ))}
                </div>
              </SCard>
            </Col>

            <Col xs={24} lg={12}>
              <SCard
                title="商业落地雷区 — 核心争议与企业部署担忧"
                subtitle="四大架构与迁移痛点导致多数生产环境管理员选择观望至 8.1/8.2"
                extra={
                  <STag color="orange" variant="solid">
                    担忧 + 观望 54%
                  </STag>
                }
              >
                <div className="procon-list">
                  {CONS_ITEMS.map((item) => (
                    <div key={item.id} className="procon-item procon-item--con">
                      <div className="procon-item-header">
                        <h3 className="procon-item-title">{item.title}</h3>
                        <STag color={item.id === 'con-stacking' ? 'red' : 'orange'}>
                          {item.badge}
                        </STag>
                      </div>
                      <p className="procon-item-desc">{item.description}</p>
                      <div className="procon-item-footer">
                        <div className="procon-chips">
                          {item.keyEntities.map((entity) => (
                            <STag key={entity} color="grey">
                              {entity}
                            </STag>
                          ))}
                        </div>
                        <SButton
                          size="small"
                          variant="secondary"
                          onClick={() => jumpToQuotesWithTopic(item.topicFilter)}
                        >
                          查看争议原贴 →
                        </SButton>
                      </div>
                    </div>
                  ))}
                </div>
              </SCard>
            </Col>
          </Row>
        </section>

        {/* Module 3: Customer Verbatim Quote Wall (Core Module) */}
        <section id="section-quotes" className="research-section">
          <div className="research-section-header">
            <div>
              <h2 className="research-section-title">
                <SIcon name="sidebar-icon-icon-audit-log-on" size={20} />
                客户原贴与原话引用墙（12 条全真实可溯源样本）
              </h2>
              <p className="research-section-subtitle">
                精选 Reddit (r/Ubiquiti)、UniFi 官方社区（7.4.112 Release Notes & Q&A）、官方博客与 YouTube InsideWire 真实原话，均附直接跳转原贴链接
              </p>
            </div>
            <STag color="blue">
              当前展示 {filteredQuotes.length} / {COMMUNITY_QUOTES.length} 条
            </STag>
          </div>

          <SCard>
            <div className="quote-filter-bar">
              <STabs
                agentId="quotes.topicTabs"
                variant="capsule"
                aria-label="按议题维度筛选原贴"
                activeKey={topicFilter}
                onChange={(key) => setTopicFilter(key as TopicCategory)}
                items={[
                  { key: 'all', label: TOPIC_LABELS.all, count: topicCounts.all },
                  { key: 'hardware', label: TOPIC_LABELS.hardware, count: topicCounts.hardware },
                  { key: 'stacking', label: TOPIC_LABELS.stacking, count: topicCounts.stacking },
                  { key: 'migration', label: TOPIC_LABELS.migration, count: topicCounts.migration },
                  {
                    key: 'commercial',
                    label: TOPIC_LABELS.commercial,
                    count: topicCounts.commercial,
                  },
                ]}
              />

              <div className="quote-filter-controls">
                <div style={{ flex: '1 1 280px', minWidth: 240 }}>
                  <SInput
                    agentId="quotes.searchInput"
                    aria-label="中英文关键词搜索原贴"
                    allowClear
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    prefix={<SIcon name="input-search" size={16} />}
                    placeholder="搜索中英文关键词（如 Intercom、堆叠、Verkada、600、UDM、Security）"
                  />
                </div>

                <div style={{ width: 200 }}>
                  <SSelect
                    agentId="quotes.platformSelect"
                    aria-label="按来源平台筛选"
                    style={{ width: '100%' }}
                    value={platformFilter}
                    onChange={(val) => setPlatformFilter(val as PlatformFilter)}
                    options={[
                      { value: 'all', label: '全部来源平台 (4)' },
                      { value: 'Reddit', label: 'Reddit (r/Ubiquiti)' },
                      { value: 'UniFi Community', label: 'UniFi Community' },
                      { value: 'YouTube', label: 'YouTube (InsideWire)' },
                      { value: 'Official Blog', label: 'Official Blog' },
                    ]}
                  />
                </div>

                <div style={{ width: 176 }}>
                  <SSelect
                    agentId="quotes.sentimentSelect"
                    aria-label="按情绪倾向筛选"
                    style={{ width: '100%' }}
                    value={sentimentFilter}
                    onChange={(val) => setSentimentFilter(val as SentimentFilter)}
                    options={[
                      { value: 'all', label: '全部情绪态度' },
                      { value: 'positive', label: '正面期待 (Positive)' },
                      { value: 'neutral', label: '中立观望 (Neutral)' },
                      { value: 'concern', label: '架构担忧 (Concern)' },
                    ]}
                  />
                </div>

                {hasActiveFilters ? (
                  <SButton
                    variant="secondary"
                    icon={<SIcon name="refresh" size={14} />}
                    onClick={resetAllFilters}
                  >
                    重置筛选
                  </SButton>
                ) : null}
              </div>

              <div className="quote-filter-meta">
                <span>
                  匹配结果：<strong>{filteredQuotes.length}</strong> 条真实原话记录
                  {hasActiveFilters ? '（已启用组合筛选）' : '（覆盖全部 4 大平台与 4 大议题）'}
                </span>
                <span>每条卡片均提供英文原始摘录（Blockquote）、中文核心提炼与原贴真实外链</span>
              </div>
            </div>

            {filteredQuotes.length === 0 ? (
              <SEmpty
                title="未找到匹配的社区讨论记录"
                description="当前筛选条件或搜索关键词下暂无对应样本，可一键重置后查看全部 12 条原贴证据。"
                action={
                  <SButton variant="primary" onClick={resetAllFilters}>
                    重置全部筛选条件
                  </SButton>
                }
              />
            ) : (
              <Row gutter={[16, 16]}>
                {filteredQuotes.map((item) => {
                  const sentimentMeta = SENTIMENT_META[item.sentiment];
                  const platformColor: STagColor = PLATFORM_TAG_COLOR[item.platform];
                  const blockquoteModifier =
                    item.sentiment === 'concern'
                      ? ' quote-blockquote--concern'
                      : item.sentiment === 'neutral'
                        ? ' quote-blockquote--neutral'
                        : '';
                  return (
                    <Col key={item.id} xs={24} lg={12}>
                      <SCard className="quote-card" padding="md">
                        <div className="quote-card-inner">
                          <div className="quote-card-badges">
                            <div className="quote-card-badges-left">
                              <STag color={platformColor} variant="solid">
                                {item.platform}
                              </STag>
                              <STag color="grey">{TOPIC_LABELS[item.topic]}</STag>
                              <STag color={sentimentMeta.tagColor}>{sentimentMeta.label}</STag>
                            </div>
                            <span className="quote-date">{item.date}</span>
                          </div>

                          <div className="quote-author-row">
                            <SAvatar size="sm" name={item.author.replace(/^[@u/]+/, '')} />
                            <div className="quote-author-meta">
                              <div className="quote-author-name">
                                <span>{item.author}</span>
                                <STag color="purple">{item.authorRole}</STag>
                              </div>
                              <div className="quote-author-role">{item.platformDetail}</div>
                            </div>
                          </div>

                          <blockquote className={`quote-blockquote${blockquoteModifier}`}>
                            “{item.quoteEn}”
                          </blockquote>

                          <div className="quote-summary-zh">
                            <span className="quote-summary-label">中文提炼</span>
                            {item.summaryZh}
                          </div>

                          <div className="quote-card-footer">
                            <div className="quote-tag-row">
                              {item.tags.slice(0, 3).map((tag) => (
                                <STag key={tag} color="grey">
                                  #{tag}
                                </STag>
                              ))}
                            </div>
                            <div className="quote-actions">
                              <SButton
                                size="small"
                                variant="secondary"
                                onClick={() => setActiveQuote(item)}
                              >
                                深度透视
                              </SButton>
                              <SButton
                                size="small"
                                variant="outline"
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                icon={<SIcon name="link" size={14} />}
                              >
                                原贴链接 ↗
                              </SButton>
                            </div>
                          </div>
                        </div>
                      </SCard>
                    </Col>
                  );
                })}
              </Row>
            )}
          </SCard>
        </section>

        {/* Module 4: Protect 7.4 vs Protect 8.0 Architecture Comparison Matrix */}
        <section id="section-matrix" className="research-section">
          <div className="research-section-header">
            <div>
              <h2 className="research-section-title">
                <SIcon name="sidebar-icon-icon-camera-on" size={20} />
                UniFi Protect 7.4 独立架构 vs Protect 8.0 融合架构对比矩阵
              </h2>
              <p className="research-section-subtitle">
                从应用形态、Intercom Viewer 硬件复用、UNVR Stacking 多机扩展、自动化联动、主机负载与商业 TCO 七大核心维度展开对比
              </p>
            </div>
            <STag color="orange">升级 8.0 前置硬性条件：必须解除 UNVR 堆叠</STag>
          </div>

          <SCard padding="none">
            <STable<ArchitectureMatrixRow>
              agentId="matrix.comparisonTable"
              agentLabel="Protect 7.4 vs Protect 8.0 架构对比矩阵"
              rowKey="key"
              dataSource={ARCHITECTURE_MATRIX}
              columns={matrixColumns}
              pagination={false}
              scroll={{ x: 960 }}
            />
          </SCard>
        </section>

        <footer className="footer-disclaimer">
          <span>
            数据来源：Ubiquiti Official Blog（2026-12-02）、UniFi Community（7.4.112 / 7.4.114 Release Notes & Q&A）、Reddit（r/Ubiquiti · r/UnifiProtect）及 YouTube InsideWire 评测社区。情绪占比基于 148 条采样技术帖文人工标注估算。
          </span>
          <span>Powered by @chenyqthu/omada-ui-kit v0.7.1 · Static SPA Build</span>
        </footer>
      </div>

      {/* 2-Stage Detail Inspector Drawer for any selected quote */}
      <SDetailInspectorDrawer
        agentId="quotes.inspectorDrawer"
        open={Boolean(activeQuote)}
        onClose={() => setActiveQuote(null)}
        title={activeQuote ? `${activeQuote.author} · ${activeQuote.platform}` : '原贴深度透视'}
        subtitle={activeQuote ? `${activeQuote.authorRole} · ${activeQuote.platformDetail}` : undefined}
        status={
          activeQuote?.sentiment === 'positive'
            ? 'connected'
            : activeQuote?.sentiment === 'concern'
              ? 'disconnected'
              : 'pending'
        }
        statusLabel={activeQuote ? SENTIMENT_META[activeQuote.sentiment].label : undefined}
        footer={
          activeQuote ? (
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', gap: 8 }}>
              <SButton variant="secondary" onClick={() => setActiveQuote(null)}>
                关闭面板
              </SButton>
              <SButton
                variant="primary"
                href={activeQuote.url}
                target="_blank"
                rel="noopener noreferrer"
                icon={<SIcon name="link" size={14} />}
              >
                前往原贴查看完整讨论 ↗
              </SButton>
            </div>
          ) : null
        }
      >
        {activeQuote ? (
          <div>
            <div className="drawer-section-block">
              <div className="drawer-section-label">分类与风险评级</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                <STag color={PLATFORM_TAG_COLOR[activeQuote.platform]} variant="solid">
                  {activeQuote.platform}
                </STag>
                <STag color="blue">{TOPIC_LABELS[activeQuote.topic]}</STag>
                <STag
                  color={
                    activeQuote.riskLevel.startsWith('高')
                      ? 'red'
                      : activeQuote.riskLevel.startsWith('中')
                        ? 'orange'
                        : 'green'
                  }
                >
                  {activeQuote.riskLevel}
                </STag>
                <STag color="grey">{activeQuote.date}</STag>
              </div>
            </div>

            <div className="drawer-section-block">
              <div className="drawer-section-label">英文原话完整引用 (Verbatim Quote)</div>
              <blockquote className="quote-blockquote">“{activeQuote.quoteEn}”</blockquote>
            </div>

            <div className="drawer-section-block">
              <div className="drawer-section-label">中文核心提炼</div>
              <div className="quote-summary-zh">{activeQuote.summaryZh}</div>
            </div>

            <div className="drawer-section-block">
              <div className="drawer-section-label">架构与商业影响分析</div>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.65, color: 'var(--omada-text-primary)' }}>
                {activeQuote.architecturalImpact}
              </p>
            </div>

            <div className="drawer-section-block">
              <div className="drawer-section-label">涉及软硬件组件</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {activeQuote.affectedHardware.map((hw) => (
                  <STag key={hw} color="green">
                    {hw}
                  </STag>
                ))}
              </div>
            </div>

            <div className="drawer-section-block">
              <div className="drawer-section-label">原始讨论地址 (Canonical URL)</div>
              <a
                href={activeQuote.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'var(--omada-link)',
                  fontSize: 12,
                  wordBreak: 'break-all',
                  textDecoration: 'underline',
                }}
              >
                {activeQuote.url}
              </a>
            </div>
          </div>
        ) : null}
      </SDetailInspectorDrawer>
    </SAppShell>
  );
};

export function App() {
  return (
    <OmadaProvider defaultThemeMode="light">
      <OmadaAgentProvider exposeWindowBridge>
        <DashboardContent />
      </OmadaAgentProvider>
    </OmadaProvider>
  );
}

export default App;
