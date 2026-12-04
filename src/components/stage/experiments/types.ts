export interface StageExperimentState {
  /** m1-why-important: 当前被投掷需求变更炸弹的节点索引 (0..5) */
  blastNodeIdx: number | null;
  /** m1-why-important: 已测试过的模式集合 */
  blastTestedModes: ('tangled' | 'modular')[];
  /** m1-four-plus-one: 是否开启工单派发挑战 */
  dispatchActive: boolean;
  dispatchIndex: number;
  dispatchFeedback: 'idle' | 'correct' | 'wrong';
  dispatchDone: boolean;
  /** m2-data-event-repo: 发射数据包脉冲计数 & 是否切断中间节点网线 */
  packetPulse: number;
  killedNode: boolean;
  m2TestedStyles: ('pipe' | 'event')[];
  /** m3-distributed-issues: 延迟与脑裂混沌开关 */
  distLatency: boolean;
  distPartition: boolean;
  /** m4-atam: 安全加密强度 (0-100) 与副本数 (1-5) */
  atamEncryption: number;
  atamReplicas: number;
  /** m5-dynamic-notations: UML 建模场景速配挑战 */
  umlChallengeActive: boolean;
  umlChallengeIndex: number;
  umlChallengeFeedback: 'idle' | 'correct' | 'wrong';
  umlChallengeDone: boolean;
}

export const INITIAL_EXPERIMENT_STATE: StageExperimentState = {
  blastNodeIdx: null,
  blastTestedModes: [],
  dispatchActive: false,
  dispatchIndex: 0,
  dispatchFeedback: 'idle',
  dispatchDone: false,
  packetPulse: 0,
  killedNode: false,
  m2TestedStyles: [],
  distLatency: false,
  distPartition: false,
  atamEncryption: 35,
  atamReplicas: 2,
  umlChallengeActive: false,
  umlChallengeIndex: 0,
  umlChallengeFeedback: 'idle',
  umlChallengeDone: false,
};

export interface DispatchTicket {
  id: string;
  roleEn: string;
  roleZh: string;
  promptEn: string;
  promptZh: string;
  targetBeat: number; // 0=Logical, 1=Process, 2=Dev, 3=Physical, 4=+1 Use Case
}

export const FOUR_PLUS_ONE_TICKETS: DispatchTicket[] = [
  {
    id: 't1',
    roleEn: 'SRE / Ops',
    roleZh: '运维工程师',
    promptEn: 'Checkout threads deadlock at peak traffic! Which view shows concurrency & sync?',
    promptZh: '高峰期结账线程死锁了！该查哪个视图定位并发与同步？',
    targetBeat: 1,
  },
  {
    id: 't2',
    roleEn: 'Cloud Infra',
    roleZh: '基础设施团队',
    promptEn: 'We need to map Docker containers onto AWS EC2 hardware nodes. Pick the view!',
    promptZh: '需要把服务容器映射到具体的物理服务器与云节点，选哪个视图？',
    targetBeat: 3,
  },
  {
    id: 't3',
    roleEn: 'Build Lead',
    roleZh: '研发负责人',
    promptEn: 'Which view organizes source packages, libraries, and code modules for programmers?',
    promptZh: '哪个视图负责组织源码包、依赖库和开发者的模块结构？',
    targetBeat: 2,
  },
  {
    id: 't4',
    roleEn: 'Product Owner',
    roleZh: '产品经理',
    promptEn: 'Which view ties all other 4 views together using concrete end-to-end user scenarios?',
    promptZh: '哪个视图用端到端的真实用户场景把其余 4 个视图串联起来？',
    targetBeat: 4,
  },
];

export interface UmlChallengeItem {
  id: string;
  promptEn: string;
  promptZh: string;
  targetIdx: number; // 0=Sequence, 1=Communication, 2=State Machine, 3=Activity
}

export const UML_DYNAMIC_CHALLENGES: UmlChallengeItem[] = [
  {
    id: 'u1',
    promptEn: 'Trace exact time-ordered API calls between Client, Gateway, and Payment Service.',
    promptZh: '按严格时间顺序追踪客户端、网关和支付服务之间的消息调用。',
    targetIdx: 0,
  },
  {
    id: 'u2',
    promptEn: 'Model how a single Order transitions from PENDING → AUTHORIZED → PAID or TIMEOUT.',
    promptZh: '刻画单个订单对象在事件触发下从 PENDING → AUTHORIZED → PAID 的状态跃迁。',
    targetIdx: 2,
  },
  {
    id: 'u3',
    promptEn: 'Show parallel workflow branches, fork/join control flow, and data processing steps.',
    promptZh: '展示并发分支、控制流汇合以及端到端业务处理流程。',
    targetIdx: 3,
  },
  {
    id: 'u4',
    promptEn: 'Emphasize object link topology with numbered messages (1:, 2:, 3:) instead of lifelines.',
    promptZh: '淡化时间轴，突出对象间的拓扑连接并用 1:, 2:, 3: 编号表示消息顺序。',
    targetIdx: 1,
  },
];

export const EXPERIMENT_STEPS = new Set([
  'm1-why-important',
  'm1-four-plus-one',
  'm2-data-event-repo',
  'm3-distributed-issues',
  'm4-atam',
  'm5-dynamic-notations',
]);
