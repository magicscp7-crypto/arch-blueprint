export interface ArchitectRank {
  level: number;
  id: string;
  titleEn: string;
  titleZh: string;
  minXp: number;
}

export const ARCHITECT_RANKS: ArchitectRank[] = [
  { level: 1, id: 'apprentice', titleEn: 'Drafting Apprentice', titleZh: '见习绘图员', minXp: 0 },
  { level: 2, id: 'builder', titleEn: 'Module Engineer', titleZh: '模块工程师', minXp: 150 },
  { level: 3, id: 'designer', titleEn: 'System Designer', titleZh: '系统设计师', minXp: 350 },
  { level: 4, id: 'lead', titleEn: 'Lead Architect', titleZh: '首席架构师', minXp: 600 },
  { level: 5, id: 'grand', titleEn: 'Grand Architect', titleZh: '传奇总师', minXp: 900 },
];

export interface RankStatus {
  current: ArchitectRank;
  next: ArchitectRank | null;
  xpInLevel: number;
  xpNeededForNext: number;
  progressPct: number;
}

export function getRankStatus(xp: number): RankStatus {
  let current = ARCHITECT_RANKS[0];
  for (const rank of ARCHITECT_RANKS) {
    if (xp >= rank.minXp) {
      current = rank;
    }
  }
  const idx = ARCHITECT_RANKS.findIndex((r) => r.level === current.level);
  const next = ARCHITECT_RANKS[idx + 1] ?? null;
  if (!next) {
    return {
      current,
      next: null,
      xpInLevel: xp - current.minXp,
      xpNeededForNext: 0,
      progressPct: 100,
    };
  }
  const span = Math.max(1, next.minXp - current.minXp);
  const xpInLevel = xp - current.minXp;
  return {
    current,
    next,
    xpInLevel,
    xpNeededForNext: next.minXp - xp,
    progressPct: Math.min(100, Math.round((xpInLevel / span) * 100)),
  };
}

export type BadgeId =
  | 'first-spark'
  | 'streak-3'
  | 'chaos-tester'
  | 'sandbox-ace'
  | 'speed-matcher'
  | 'grand-architect';

export interface BadgeDef {
  id: BadgeId;
  titleEn: string;
  titleZh: string;
  descEn: string;
  descZh: string;
  tone: 'sky' | 'amber' | 'emerald' | 'rose' | 'indigo' | 'cyan';
}

export const BADGES: BadgeDef[] = [
  {
    id: 'first-spark',
    titleEn: 'First Blueprint',
    titleZh: '初次启程',
    descEn: 'Earn your first XP from a quiz, lab, or experiment.',
    descZh: '通过测验、沙盒或概念实验获得首次经验值。',
    tone: 'sky',
  },
  {
    id: 'streak-3',
    titleEn: 'Combo Architect',
    titleZh: '连胜达人',
    descEn: 'Answer 3 quiz questions correctly in a row.',
    descZh: '连续答对 3 道随堂或冲刺测验题。',
    tone: 'amber',
  },
  {
    id: 'chaos-tester',
    titleEn: 'Chaos Engineer',
    titleZh: '混沌测试员',
    descEn: 'Complete any interactive stage experiment.',
    descZh: '完成任意 1 个概念舞台互动实验。',
    tone: 'rose',
  },
  {
    id: 'sandbox-ace',
    titleEn: 'Sandbox Ace',
    titleZh: '沙盒通关王',
    descEn: 'Complete missions across 3 different sandboxes.',
    descZh: '在 3 个不同的工程沙盒中完成闯关任务。',
    tone: 'emerald',
  },
  {
    id: 'speed-matcher',
    titleEn: 'Speed Matcher',
    titleZh: '速配高手',
    descEn: 'Match at least 6 pairs in one 60s Speed Match run.',
    descZh: '在 60 秒架构速配冲刺中成功配对 6 组以上。',
    tone: 'cyan',
  },
  {
    id: 'grand-architect',
    titleEn: 'Lead Blueprint',
    titleZh: '高阶架构师',
    descEn: 'Reach 500 total XP across the curriculum.',
    descZh: '累计获得 500 XP 进阶高阶架构师。',
    tone: 'indigo',
  },
];

export function getBadgeById(id: string): BadgeDef | undefined {
  return BADGES.find((b) => b.id === id);
}

export interface SpeedMatchPair {
  id: string;
  moduleOrder: number;
  clueEn: string;
  clueZh: string;
  termEn: string;
  termZh: string;
}

/** 60秒「架构速配冲刺」精选真题配对池（覆盖全部 5 大模块） */
export const SPEED_MATCH_PAIRS: SpeedMatchPair[] = [
  {
    id: 'sm-1',
    moduleOrder: 1,
    clueEn: 'Inspects threads, deadlocks & runtime concurrency',
    clueZh: '排查线上线程死锁与并发同步问题',
    termEn: 'Process View',
    termZh: '进程视图',
  },
  {
    id: 'sm-2',
    moduleOrder: 1,
    clueEn: 'Maps software artifacts onto servers & cloud nodes',
    clueZh: '将软件组件映射到物理服务器与节点',
    termEn: 'Physical / Deployment View',
    termZh: '物理 / 部署视图',
  },
  {
    id: 'sm-3',
    moduleOrder: 1,
    clueEn: 'Ties all 4 views together with concrete user scenarios',
    clueZh: '用真实用户场景串联其余 4 大视图',
    termEn: '+1 Use Case View',
    termZh: '+1 用例视图',
  },
  {
    id: 'sm-4',
    moduleOrder: 1,
    clueEn: 'Strict rule: Layer N may only call Layer N+1',
    clueZh: '严格规则：上层只能调用紧邻的下一层',
    termEn: 'Closed Layered Style',
    termZh: '封闭分层风格',
  },
  {
    id: 'sm-5',
    moduleOrder: 1,
    clueEn: 'Separates logging & auth across multiple modules',
    clueZh: '将日志、权限等横切关注点从业务剥离',
    termEn: 'Aspects (AOP)',
    termZh: '切面风格 (AOP)',
  },
  {
    id: 'sm-6',
    moduleOrder: 2,
    clueEn: 'Streams data step-by-step through independent transformers',
    clueZh: '数据像流水线一样依次经过独立过滤器加工',
    termEn: 'Pipe-and-Filter',
    termZh: '管道-过滤器',
  },
  {
    id: 'sm-7',
    moduleOrder: 2,
    clueEn: 'Publishers emit events without knowing subscribers',
    clueZh: '发布者广播事件，与订阅者彻底时间/空间解耦',
    termEn: 'Event-Based / Pub-Sub',
    termZh: '事件驱动 / 发布订阅',
  },
  {
    id: 'sm-8',
    moduleOrder: 2,
    clueEn: 'Multiple clients share one central persistent data store',
    clueZh: '多个独立组件围绕同一中心数据库协作',
    termEn: 'Shared-Data / Repository',
    termZh: '共享数据 / 仓库风格',
  },
  {
    id: 'sm-9',
    moduleOrder: 2,
    clueEn: 'Links a component port to a connector role',
    clueZh: '将组件端口与连接件角色绑定起来的 C&C 关系',
    termEn: 'Attachment',
    termZh: '附着关系 (Attachment)',
  },
  {
    id: 'sm-10',
    moduleOrder: 3,
    clueEn: 'Counts how many external classes a class depends on',
    clueZh: '衡量一个类依赖了多少个外部类（越低越好）',
    termEn: 'CBO (Coupling)',
    termZh: '类间耦合度 (CBO)',
  },
  {
    id: 'sm-11',
    moduleOrder: 3,
    clueEn: 'Measures how tightly a class’s methods share its fields',
    clueZh: '衡量类内方法共享同一组字段的紧密程度',
    termEn: 'Cohesion',
    termZh: '内聚度 (Cohesion)',
  },
  {
    id: 'sm-12',
    moduleOrder: 3,
    clueEn: 'High-level modules depend on abstractions, not details',
    clueZh: '高层模块不应依赖低层实现，双方应依赖抽象接口',
    termEn: 'DIP (Dependency Inversion)',
    termZh: '依赖倒置原则 (DIP)',
  },
  {
    id: 'sm-13',
    moduleOrder: 3,
    clueEn: 'A class should have only one reason to change',
    clueZh: '一个类应该只有一个引起它变化的原因',
    termEn: 'SRP (Single Responsibility)',
    termZh: '单一职责原则 (SRP)',
  },
  {
    id: 'sm-14',
    moduleOrder: 4,
    clueEn: 'A decision that improves one quality but hurts another',
    clueZh: '提升某一质量属性却导致另一属性下降的决策点',
    termEn: 'Trade-off Point',
    termZh: '权衡点 (Trade-off)',
  },
  {
    id: 'sm-15',
    moduleOrder: 4,
    clueEn: 'A property critical to achieving one specific quality goal',
    clueZh: '对某一特定质量属性极为关键的架构参数',
    termEn: 'Sensitivity Point',
    termZh: '敏感点 (Sensitivity)',
  },
  {
    id: 'sm-16',
    moduleOrder: 4,
    clueEn: 'Scenario-based method to evaluate architecture trade-offs',
    clueZh: '基于质量效用树评估架构风险与权衡的经典方法',
    termEn: 'ATAM',
    termZh: '架构权衡分析法 (ATAM)',
  },
  {
    id: 'sm-17',
    moduleOrder: 5,
    clueEn: 'Shows time-ordered message exchanges across lifelines',
    clueZh: '沿时间轴展示多个对象生命线间的消息调用顺序',
    termEn: 'Sequence Diagram',
    termZh: '时序图 (Sequence)',
  },
  {
    id: 'sm-18',
    moduleOrder: 5,
    clueEn: 'Models object lifecycle transitions triggered by events',
    clueZh: '刻画单个对象在事件驱动下的状态跃迁生命周期',
    termEn: 'State Machine Diagram',
    termZh: '状态机图 (State)',
  },
];
