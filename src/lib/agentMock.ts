// Mock data for Agent Workspace (小T智能体工作台)

export interface AgentTask {
  id: string;
  name: string;
  description?: string;
  schedule: {
    type: 'once' | 'daily' | 'weekly' | 'monthly' | 'cron';
    time: string;
    days?: number[];
    date?: string;
    cron?: string;
  };
  action: {
    type: 'generate_report' | 'send_message' | 'fetch_data' | 'custom';
    config: Record<string, any>;
  };
  status: 'active' | 'paused' | 'completed' | 'error';
  lastRun?: string;
  nextRun: string;
  createdAt: string;
}

export interface AgentKnowledge {
  id: string;
  name: string;
  type: 'document' | 'link' | 'note' | 'folder';
  content?: string;
  fileUrl?: string;
  webUrl?: string;
  children?: AgentKnowledge[];
  size?: number;
  addedAt: string;
  lastAccessed?: string;
  tags: string[];
}

export interface AgentSkill {
  id: string;
  name: string;
  icon: string;
  category: 'search' | 'data' | 'content' | 'file' | 'integration' | 'memory' | 'code' | 'other';
  description: string;
  isMounted: boolean;
  isEnabled: boolean;
  config?: Record<string, any>;
  usageCount: number;
  lastUsed?: string;
}

export interface SceneRecommendation {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'daily' | 'work' | 'creative' | 'analysis';
  priority: number;
  suggestedSkills: string[];
  template?: string;
  reason?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'agent' | 'system';
  content: string;
  type: 'text' | 'image' | 'file' | 'card';
  metadata?: {
    knowledgeRefs?: string[];
    skillUsed?: string;
    taskId?: string;
  };
  timestamp: string;
}

// Mock Tasks
export const mockTasks: AgentTask[] = [
  {
    id: 'task-1',
    name: '晨间日报',
    description: '每天早上生成并发送工作日报',
    schedule: {
      type: 'daily',
      time: '09:00',
    },
    action: {
      type: 'generate_report',
      config: { reportType: 'daily' },
    },
    status: 'active',
    lastRun: '2026-04-14T09:00:00Z',
    nextRun: '2026-04-15T09:00:00Z',
    createdAt: '2026-04-01T10:00:00Z',
  },
  {
    id: 'task-2',
    name: '竞品追踪',
    description: '追踪竞品动态并生成摘要',
    schedule: {
      type: 'weekly',
      time: '14:00',
      days: [1, 3, 5],
    },
    action: {
      type: 'fetch_data',
      config: { source: 'competitor_news' },
    },
    status: 'active',
    lastRun: '2026-04-11T14:00:00Z',
    nextRun: '2026-04-14T14:00:00Z',
    createdAt: '2026-04-05T15:00:00Z',
  },
  {
    id: 'task-3',
    name: '周报生成',
    description: '每周五生成周报',
    schedule: {
      type: 'weekly',
      time: '17:00',
      days: [5],
    },
    action: {
      type: 'generate_report',
      config: { reportType: 'weekly' },
    },
    status: 'active',
    nextRun: '2026-04-18T17:00:00Z',
    createdAt: '2026-04-10T09:00:00Z',
  },
];

// Mock Knowledge Base
export const mockKnowledge: AgentKnowledge[] = [
  {
    id: 'knowledge-1',
    name: '产品文档',
    type: 'folder',
    children: [
      {
        id: 'knowledge-1-1',
        name: 'Q4产品规划.pdf',
        type: 'document',
        fileUrl: '/docs/q4-plan.pdf',
        size: 2.3,
        addedAt: '2026-04-10T10:00:00Z',
        lastAccessed: '2026-04-13T15:30:00Z',
        tags: ['产品', '规划'],
      },
      {
        id: 'knowledge-1-2',
        name: '需求文档.docx',
        type: 'document',
        fileUrl: '/docs/requirements.docx',
        size: 1.8,
        addedAt: '2026-04-08T14:00:00Z',
        lastAccessed: '2026-04-12T09:00:00Z',
        tags: ['需求', '文档'],
      },
    ],
    addedAt: '2026-04-10T10:00:00Z',
    tags: [],
  },
  {
    id: 'knowledge-2',
    name: '会议纪要',
    type: 'folder',
    children: [
      {
        id: 'knowledge-2-1',
        name: '周会纪要-0412.md',
        type: 'note',
        content: '# 周会纪要\n\n## 本周进展\n- 产品功能开发完成\n- 测试用例编写中\n\n## 下周计划\n- 功能测试\n- 文档整理',
        addedAt: '2026-04-12T16:00:00Z',
        lastAccessed: '2026-04-13T10:00:00Z',
        tags: ['会议', '纪要'],
      },
    ],
    addedAt: '2026-04-12T16:00:00Z',
    tags: [],
  },
  {
    id: 'knowledge-3',
    name: '竞品资料',
    type: 'folder',
    children: [
      {
        id: 'knowledge-3-1',
        name: '竞品分析报告.pdf',
        type: 'document',
        fileUrl: '/docs/competitor-analysis.pdf',
        size: 3.5,
        addedAt: '2026-04-05T11:00:00Z',
        lastAccessed: '2026-04-11T14:00:00Z',
        tags: ['竞品', '分析'],
      },
    ],
    addedAt: '2026-04-05T11:00:00Z',
    tags: [],
  },
];

// Mock Skills
export const mockSkills: AgentSkill[] = [
  {
    id: 'skill-1',
    name: '网页搜索',
    icon: '🔍',
    category: 'search',
    description: '搜索互联网上的最新信息',
    isMounted: true,
    isEnabled: true,
    usageCount: 156,
    lastUsed: '2026-04-14T08:30:00Z',
  },
  {
    id: 'skill-2',
    name: '数据分析',
    icon: '📊',
    category: 'data',
    description: '分析数据并生成可视化报告',
    isMounted: true,
    isEnabled: true,
    usageCount: 89,
    lastUsed: '2026-04-13T16:00:00Z',
  },
  {
    id: 'skill-3',
    name: '文档生成',
    icon: '📝',
    category: 'content',
    description: '生成各类文档和报告',
    isMounted: true,
    isEnabled: true,
    usageCount: 234,
    lastUsed: '2026-04-14T09:00:00Z',
  },
  {
    id: 'skill-4',
    name: '邮件发送',
    icon: '📧',
    category: 'integration',
    description: '发送邮件和邮件模板管理',
    isMounted: true,
    isEnabled: true,
    usageCount: 67,
    lastUsed: '2026-04-12T10:00:00Z',
  },
  {
    id: 'skill-5',
    name: 'API调用',
    icon: '🔌',
    category: 'integration',
    description: '调用第三方API获取数据',
    isMounted: true,
    isEnabled: false,
    usageCount: 23,
    lastUsed: '2026-04-08T14:00:00Z',
  },
];

// Mock Scene Recommendations
export const mockScenes: SceneRecommendation[] = [
  {
    id: 'scene-1',
    title: '整理今日待办',
    description: '基于你的任务和会议，整理今天的待办事项',
    icon: '📋',
    category: 'daily',
    priority: 95,
    suggestedSkills: ['skill-1', 'skill-3'],
    template: '帮我整理一下今天的待办事项',
    reason: '基于你的使用习惯',
  },
  {
    id: 'scene-2',
    title: '生成周报草稿',
    description: '根据本周的工作记录生成周报',
    icon: '📊',
    category: 'work',
    priority: 90,
    suggestedSkills: ['skill-2', 'skill-3'],
    template: '帮我生成本周的周报',
    reason: '周五下午常用',
  },
  {
    id: 'scene-3',
    title: '分析本周数据',
    description: '分析本周业务数据并生成洞察',
    icon: '📈',
    category: 'analysis',
    priority: 85,
    suggestedSkills: ['skill-2'],
    template: '分析一下本周的数据情况',
    reason: '数据分析需求',
  },
  {
    id: 'scene-4',
    title: '竞品动态追踪',
    description: '追踪竞品最新动态并生成摘要',
    icon: '🔎',
    category: 'work',
    priority: 80,
    suggestedSkills: ['skill-1', 'skill-3'],
    template: '帮我查一下竞品的最新动态',
    reason: '定时任务关联',
  },
];

// Mock Messages
export const mockMessages: Message[] = [
  {
    id: 'msg-1',
    role: 'agent',
    content: '早安，Lisa，今天准备从哪里开始？',
    type: 'text',
    timestamp: '2026-04-14T08:00:00Z',
  },
  {
    id: 'msg-2',
    role: 'user',
    content: '帮我看看今天有什么任务',
    type: 'text',
    timestamp: '2026-04-14T08:05:00Z',
  },
  {
    id: 'msg-3',
    role: 'agent',
    content: '今天有3个定时任务待执行：\n\n1. **晨间日报** - 09:00（已完成）\n2. **竞品追踪** - 14:00\n3. **周报生成** - 17:00（周五）\n\n另外，根据你的习惯，我推荐你先整理今日待办事项。需要我帮你吗？',
    type: 'text',
    timestamp: '2026-04-14T08:05:30Z',
  },
];

// Helper functions
export function getGreeting(userName: string): string {
  const hour = new Date().getHours();
  const greetings: Record<string, string> = {
    morning: `早安，${userName}，今天准备从哪里开始？`,
    noon: `中午好，${userName}，上午的任务进展如何？`,
    afternoon: `下午好，${userName}，还有3个任务待处理`,
    evening: `晚上好，${userName}，今天完成了4件事`,
    night: `${userName}，还在忙碌吗？注意休息`,
  };

  if (hour >= 5 && hour < 11) return greetings.morning;
  if (hour >= 11 && hour < 14) return greetings.noon;
  if (hour >= 14 && hour < 18) return greetings.afternoon;
  if (hour >= 18 && hour < 22) return greetings.evening;
  return greetings.night;
}

export function formatFileSize(size: number): string {
  if (size < 1) return `${(size * 1024).toFixed(0)}KB`;
  return `${size.toFixed(1)}MB`;
}

export function formatTime(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const today = new Date();
  const diffDays = Math.floor((today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return '今天';
  if (diffDays === 1) return '昨天';
  if (diffDays < 7) return `${diffDays}天前`;
  return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
}
