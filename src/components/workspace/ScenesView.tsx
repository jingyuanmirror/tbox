'use client';

import React, { useState, useMemo } from 'react';
import {
  Layers, Users, Megaphone, Lightbulb, FlaskConical,
  Code2, Rocket, X, Check, Zap,
  BookOpen, FileText, PenLine, BarChart2, MessageSquare,
  GraduationCap, Search, Star, ArrowRight,
  CheckCircle2, PlayCircle, Target, TrendingUp,
  ClipboardList, LayoutDashboard, Mic, Download,
  Package,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────

type UserGroup = 'all' | 'student' | 'operator' | 'pm' | 'researcher' | 'developer' | 'entrepreneur';

interface SceneSkill {
  id: string;
  name: string;
  role: string;
  isRequired: boolean;
}

interface SceneExample {
  title: string;
  userInput: string;
  aiOutput: string;
  highlight: string;
}

interface Scene {
  id: string;
  name: string;
  icon: React.ElementType;
  shortDesc: string;
  description: string;
  targetGroups: UserGroup[];
  skills: SceneSkill[];
  examples: SceneExample[];
  installCount: number;
  isOfficial: boolean;
  tags: string[];
}

// ─── Mock Data ─────────────────────────────────────────────────

const MOCK_SCENES: Scene[] = [
  // ── 学生
  {
    id: 'scene-resume',
    name: '简历撰写与润色',
    icon: FileText,
    shortDesc: '从零撰写简历，到精准润色每一句话',
    description: '求职季最怕的就是简历写不出彩。这个场景包含简历分析、职位匹配优化与语言润色三项核心技能，帮你把"负责了多个活动策划"变成"主导策划并执行了 5 场跨部门品牌活动，覆盖用户超 1.2 万人"，最终支持导出为标准 PDF/Word 文件。',
    targetGroups: ['student'],
    skills: [
      { id: 'sk-resume-diag', name: '简历分析与诊断', role: '识别简历结构问题与表达弱点', isRequired: true },
      { id: 'sk-jd-match', name: '职位匹配优化', role: '根据 JD 定制匹配表达', isRequired: true },
      { id: 'sk-lang-polish', name: '语言润色增强', role: '提升表达力度与专业感', isRequired: true },
      { id: 'sk-doc-export', name: '文档导出', role: '将结果导出为简历文件', isRequired: false },
    ],
    examples: [
      {
        title: '经历描述优化',
        userInput: '帮我把这段经历改得更有冲击力：「负责了多个活动策划」',
        aiOutput: '「主导策划并执行了 5 场跨部门品牌活动，覆盖用户超 1.2 万人，其中 2 场获得年度优秀案例」——可以提供具体数据吗？我来进一步强化。',
        highlight: '将模糊描述转化为可量化的成果句式',
      },
      {
        title: '岗位定向适配',
        userInput: '我要投产品经理岗，帮我看看这份简历哪里需要调整',
        aiOutput: '发现 3 处需要调整：① 技能栏缺少数据分析工具（建议补充 SQL/Excel）；② 项目描述未体现"用户洞察"过程；③ 自我介绍偏技术导向，建议改为产品思维表述。',
        highlight: '针对目标岗位的精准诊断与改写建议',
      },
    ],
    installCount: 3241,
    isOfficial: true,
    tags: ['求职', '简历', '润色', '找工作'],
  },
  {
    id: 'scene-thesis',
    name: '论文构思与写作',
    icon: BookOpen,
    shortDesc: '从选题到大纲，辅助论文写作全流程',
    description: '论文最难的不是写，而是想清楚写什么、怎么写。这个场景从选题方向讨论开始，帮你生成论文大纲、梳理文献、检查逻辑结构，支持上传 PDF 文献直接提炼核心观点，让你的论文从一片空白到有骨有肉。',
    targetGroups: ['student', 'researcher'],
    skills: [
      { id: 'sk-academic-write', name: '学术写作助手', role: '辅助论文结构与表达', isRequired: true },
      { id: 'sk-pdf-parse', name: 'PDF 文档解析', role: '上传文献自动提炼要点', isRequired: true },
      { id: 'sk-outline-gen', name: '大纲生成', role: '基于主题生成论文结构', isRequired: true },
      { id: 'sk-ref-mgmt', name: '参考文献整理', role: '格式化引用与参考文献', isRequired: false },
    ],
    examples: [
      {
        title: '选题方向讨论',
        userInput: '我想研究 AI 对大学生学习行为的影响，这个方向可行吗？',
        aiOutput: '方向可行，建议聚焦"生成式 AI 对自主学习动机的影响"——既有研究空白，又有可操作的量化指标（学习时长、主动提问频次等）。推荐参考 Bandura 自我效能理论作为理论框架。',
        highlight: '从宽泛方向落地到可研究的具体命题',
      },
    ],
    installCount: 2876,
    isOfficial: true,
    tags: ['论文', '学术', '文献', '写作'],
  },
  {
    id: 'scene-exam',
    name: '考试备考助手',
    icon: ClipboardList,
    shortDesc: '整理知识点、生成题目、模拟测试',
    description: '把课件、笔记或教材上传，AI 自动提炼核心知识点，生成各类题型进行模拟测试，并根据你的答题情况分析薄弱环节，让备考效率翻倍。',
    targetGroups: ['student'],
    skills: [
      { id: 'sk-knowledge', name: '知识点提炼', role: '从资料中提取核心考点', isRequired: true },
      { id: 'sk-question-gen', name: '题目生成', role: '生成选择、填空、简答题', isRequired: true },
      { id: 'sk-flashcard', name: '记忆卡片制作', role: '制作可复习的知识卡片', isRequired: false },
      { id: 'sk-pdf-parse', name: 'PDF 文档解析', role: '解析课件与教材', isRequired: false },
    ],
    examples: [
      {
        title: '知识点模拟测验',
        userInput: '我上传了宏观经济学第三章，帮我出 5 道选择题测验一下',
        aiOutput: '已基于第三章「国民收入核算」生成 5 道题：1. GDP 与 GNP 的主要区别是…（附答案与解析）',
        highlight: '基于真实学习材料生成定制化测题',
      },
    ],
    installCount: 1892,
    isOfficial: true,
    tags: ['备考', '考试', '知识点', '题目'],
  },

  // ── 运营
  {
    id: 'scene-xhs',
    name: '小红书内容创作',
    icon: PenLine,
    shortDesc: '爆款标题 + 正文 + 话题标签一键生成',
    description: '小红书内容的核心是"钩子感"——标题要让人忍不住点，正文要有画面感，话题标签要精准引流。这个场景包含爆款标题生成、图文正文创作与话题标签推荐，支持输入产品信息或活动主题直接生成可发布的内容。',
    targetGroups: ['operator'],
    skills: [
      { id: 'sk-xhs-copy', name: '小红书文案生成', role: '生成符合平台调性的图文内容', isRequired: true },
      { id: 'sk-tag-recommend', name: '话题标签推荐', role: '推荐高曝光相关话题标签', isRequired: true },
      { id: 'sk-title-opt', name: '标题优化', role: '生成高点击率标题变体', isRequired: true },
      { id: 'sk-lang-polish', name: '语言润色增强', role: '提升文案感染力', isRequired: false },
    ],
    examples: [
      {
        title: '新品上架文案',
        userInput: '我们出了一款抹茶味手工饼干，帮我写一篇小红书推文',
        aiOutput: '标题：「沉迷这块抹茶饼干 3 个月了，今天终于来安利！」\n\n正文：最近发现一款让我上头的手工饼干…每一口都是浓郁的宇治抹茶香\n\n#抹茶控 #手工饼干 #下午茶必备 #零食推荐 #宝藏小吃',
        highlight: '一次输入，生成可直接发布的完整图文内容',
      },
    ],
    installCount: 4102,
    isOfficial: true,
    tags: ['小红书', '内容运营', '文案', '爆款'],
  },
  {
    id: 'scene-data-diag',
    name: '内容数据效果诊断',
    icon: TrendingUp,
    shortDesc: '分析内容表现，给出可执行的优化建议',
    description: '发完帖子不知道为什么数据差？把数据粘贴进来，AI 分析点赞率、收藏率、评论率等核心指标，与同类内容对比后给出具体改进建议，让每一条内容都越发越好。',
    targetGroups: ['operator'],
    skills: [
      { id: 'sk-data-analysis', name: '数据分析', role: '解读内容表现指标', isRequired: true },
      { id: 'sk-chart-gen', name: '图表生成', role: '可视化数据趋势', isRequired: true },
      { id: 'sk-competitor', name: '竞品对比', role: '与同类内容基准对比', isRequired: false },
      { id: 'sk-report-gen', name: '报告生成', role: '输出可分享的分析报告', isRequired: false },
    ],
    examples: [
      {
        title: '单篇内容诊断',
        userInput: '这篇帖子发了 3 天：曝光 1.2w，点赞 89，收藏 203，评论 12，帮我分析一下',
        aiOutput: '收藏率 1.7% 偏高（行业均值 0.8%），说明内容干货价值强。点赞率 0.74% 偏低，建议：① 在结尾加互动引导语；② 封面图增加数字/结论要素提升点击欲。',
        highlight: '把原始数据转化为可执行的优化动作',
      },
    ],
    installCount: 2654,
    isOfficial: true,
    tags: ['数据分析', '运营诊断', '内容优化'],
  },
  {
    id: 'scene-campaign',
    name: '活动方案策划',
    icon: Target,
    shortDesc: '活动主题、流程、文案一站式生成',
    description: '从活动主题创意到执行 checklist，全流程辅助策划。输入活动目标和目标人群，AI 生成主题方向、传播文案、时间节点与执行清单，帮你在会议上拿出有说服力的方案。',
    targetGroups: ['operator', 'pm'],
    skills: [
      { id: 'sk-campaign-plan', name: '活动策划助手', role: '生成活动主题与方案框架', isRequired: true },
      { id: 'sk-xhs-copy', name: '文案生成', role: '生成各渠道传播文案', isRequired: true },
      { id: 'sk-checklist', name: '执行清单制作', role: '生成任务拆解与时间线', isRequired: false },
    ],
    examples: [
      {
        title: '节日活动策划',
        userInput: '帮我策划一个 618 大促活动，目标是提升复购，主要用户是 25-35 岁女性',
        aiOutput: '主题：「为自己的每一个选择加满分」\n核心创意：以"悦己消费"为情感主轴，突出"买给自己"的正当性\n传播节奏：5/25 预热 → 6/1 蓄水 → 6/12 爆发 → 6/18 收尾\n执行清单：已生成 18 项任务，含负责人与 deadline 字段',
        highlight: '从一句话需求直接生成可落地的完整方案',
      },
    ],
    installCount: 1987,
    isOfficial: false,
    tags: ['活动策划', '618', '大促', '方案'],
  },

  // ── 产品经理
  {
    id: 'scene-prd',
    name: 'PRD 撰写助手',
    icon: LayoutDashboard,
    shortDesc: '从需求描述自动生成规范 PRD 结构',
    description: '把你的需求想法口述给 AI，它帮你梳理用户故事、功能边界、异常处理和验收标准，并按业界规范生成完整 PRD 文档框架。不用再对着空白文档发呆。',
    targetGroups: ['pm'],
    skills: [
      { id: 'sk-req-analysis', name: '需求分析', role: '拆解需求、识别核心问题', isRequired: true },
      { id: 'sk-prd-gen', name: 'PRD 模板生成', role: '生成规范 PRD 文档结构', isRequired: true },
      { id: 'sk-logic-check', name: '逻辑检查', role: '检测需求矛盾与遗漏点', isRequired: true },
      { id: 'sk-doc-export', name: '文档导出', role: '导出为 Markdown/Word', isRequired: false },
    ],
    examples: [
      {
        title: '需求转化为 PRD',
        userInput: '我们要做一个用户积分体系，用户完成任务得积分，积分可以兑换优惠券',
        aiOutput: '已生成 PRD 草稿，包含：\n① 背景与目标；② 用户故事（6 条）；③ 功能清单（积分获取规则/兑换流程/有效期/退款策略）；④ 异常场景处理；⑤ 验收标准（8 条 AC）\n\n发现 1 个待确认项：兑换优惠券后如发生退款，积分是否返还？',
        highlight: '一次对话完成从想法到完整 PRD 草稿',
      },
    ],
    installCount: 2341,
    isOfficial: true,
    tags: ['PRD', '需求文档', '产品经理', '需求分析'],
  },
  {
    id: 'scene-interview',
    name: '用户访谈整理',
    icon: Mic,
    shortDesc: '将访谈文字整理为结构化洞察结论',
    description: '访谈录文字一大段粘贴进来，AI 自动提炼用户痛点、高频词、情感倾向与核心洞察，支持按问题维度归类，让访谈结论不再躺在文档里吃灰。',
    targetGroups: ['pm', 'researcher'],
    skills: [
      { id: 'sk-text-summary', name: '文本摘要', role: '提炼访谈核心内容', isRequired: true },
      { id: 'sk-theme-extract', name: '主题提炼', role: '归纳用户痛点与诉求主题', isRequired: true },
      { id: 'sk-sentiment', name: '情感分析', role: '判断用户情感倾向', isRequired: false },
    ],
    examples: [
      {
        title: '访谈文字提炼',
        userInput: '（粘贴 2000 字访谈记录）帮我提炼核心洞察',
        aiOutput: '核心洞察（3 条）：\n① 用户最大痛点是「找不到历史记录」，提及 7 次\n② 对推荐算法有不信任感，希望「自己能控制看什么」\n③ 有强烈的分享欲但现有分享路径复杂\n\n情感整体：偏负向（58%），主要集中在「搜索体验」维度',
        highlight: '将大段文字转化为可直接用于决策的结构化结论',
      },
    ],
    installCount: 1654,
    isOfficial: true,
    tags: ['用户研究', '访谈', '洞察', '定性分析'],
  },

  // ── 研究员
  {
    id: 'scene-paper-read',
    name: '文献阅读加速',
    icon: FlaskConical,
    shortDesc: '上传论文，AI 解读核心结论与研究方法',
    description: '每天面对几十篇文献？上传 PDF，AI 在 30 秒内提炼研究问题、方法、结论与局限性，支持追问任意细节，帮你把文献阅读效率提升 5 倍。',
    targetGroups: ['researcher', 'student'],
    skills: [
      { id: 'sk-pdf-parse', name: 'PDF 文档解析', role: '解析论文全文内容', isRequired: true },
      { id: 'sk-academic-write', name: '学术摘要生成', role: '提炼论文核心结构', isRequired: true },
      { id: 'sk-qa', name: '文档问答', role: '基于论文内容回答追问', isRequired: true },
      { id: 'sk-ref-mgmt', name: '参考文献整理', role: '提取并格式化引用信息', isRequired: false },
    ],
    examples: [
      {
        title: '论文快速解读',
        userInput: '（上传 PDF）帮我用 5 句话概括这篇论文',
        aiOutput: '① 研究问题：探讨短视频推荐算法对青少年信息茧房的影响\n② 研究方法：准实验设计，对照组 n=120\n③ 核心发现：算法推荐使同质化内容占比提升 34%\n④ 局限性：样本局限于 18-22 岁大学生，时间跨度仅 4 周\n⑤ 创新点：首次量化了"兔子洞效应"的累积时长模型',
        highlight: '5 句话掌握一篇论文，支持继续追问任意细节',
      },
    ],
    installCount: 3087,
    isOfficial: true,
    tags: ['文献', '科研', '论文阅读', '学术'],
  },
  {
    id: 'scene-data-report',
    name: '研究数据分析报告',
    icon: BarChart2,
    shortDesc: '对实验/调研数据进行统计分析与可视化',
    description: '把问卷或实验数据上传，AI 自动完成描述性统计、相关性分析、图表生成，并用学术语言撰写数据分析段落，支持导出可直接嵌入论文的图表。',
    targetGroups: ['researcher'],
    skills: [
      { id: 'sk-data-analysis', name: '数据分析', role: '完成统计分析与显著性检验', isRequired: true },
      { id: 'sk-chart-gen', name: '图表生成', role: '生成可视化图表', isRequired: true },
      { id: 'sk-academic-write', name: '学术写作助手', role: '撰写数据分析段落', isRequired: true },
      { id: 'sk-report-gen', name: '报告生成', role: '导出完整分析报告', isRequired: false },
    ],
    examples: [
      {
        title: '问卷数据分析',
        userInput: '（上传 Excel 问卷数据）帮我分析各维度得分的差异显著性',
        aiOutput: '已完成分析：\n• 描述统计：情感维度均值 3.82（SD=0.91），认知维度均值 4.01（SD=0.78）\n• 独立样本 t 检验：p=0.032（<0.05），差异显著\n• 结论段落已生成，可直接粘贴至论文 Results 章节\n• 箱线图与均值对比图已生成，可下载 PNG/SVG',
        highlight: '从原始数据到可发表的统计结果，一步到位',
      },
    ],
    installCount: 1432,
    isOfficial: true,
    tags: ['数据分析', '统计', '科研', '图表'],
  },
];

// ─── Group Config ──────────────────────────────────────────────

const GROUP_CONFIG: { id: UserGroup; label: string; icon: React.ElementType }[] = [
  { id: 'all',          label: '全部',   icon: Layers },
  { id: 'student',      label: '学生',   icon: GraduationCap },
  { id: 'operator',     label: '运营',   icon: Megaphone },
  { id: 'pm',           label: '产品经理', icon: Lightbulb },
  { id: 'researcher',   label: '研究员', icon: FlaskConical },
  { id: 'developer',    label: '程序员', icon: Code2 },
  { id: 'entrepreneur', label: '创业者', icon: Rocket },
];

// ─── Scene Detail Modal ────────────────────────────────────────

function SceneDetailModal({
  scene,
  installedScenes,
  onClose,
  onInstall,
}: {
  scene: Scene;
  installedScenes: Set<string>;
  onClose: () => void;
  onInstall: (sceneId: string) => void;
}) {
  const [installing, setInstalling] = useState(false);
  const [installProgress, setInstallProgress] = useState(0);
  const [done, setDone] = useState(false);
  const isInstalled = installedScenes.has(scene.id);
  const Icon = scene.icon;

  const handleInstall = () => {
    if (isInstalled || installing || done) return;
    setInstalling(true);
    setInstallProgress(0);
    const total = scene.skills.filter(s => s.isRequired).length;
    let current = 0;
    const timer = setInterval(() => {
      current++;
      setInstallProgress(current);
      if (current >= total) {
        clearInterval(timer);
        setTimeout(() => {
          setInstalling(false);
          setDone(true);
          onInstall(scene.id);
        }, 400);
      }
    }, 500);
  };

  const requiredSkills = scene.skills.filter(s => s.isRequired);
  const optionalSkills = scene.skills.filter(s => !s.isRequired);

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[3px]" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none">
        <div
          className="pointer-events-auto bg-white rounded-3xl shadow-2xl w-full max-w-[760px] max-h-[88vh] overflow-y-auto flex flex-col"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="px-8 pt-7 pb-6 border-b border-[#f0f0f0] relative">
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-[#f5f5f7] hover:bg-[#ebebeb] transition-colors"
            >
              <X className="w-4 h-4 text-[#555]" />
            </button>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#f5f5f7] flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-[#555]" />
              </div>
              <div className="flex-1 min-w-0 pr-8">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h2 className="text-[20px] font-black text-[#1a1a1a]">{scene.name}</h2>
                  {scene.isOfficial && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#1d1d1f] text-white">官方精选</span>
                  )}
                </div>
                <p className="text-[13px] text-[#6a6e73] mb-2">{scene.shortDesc}</p>
                <div className="flex items-center gap-3 text-[12px] text-[#9a9a9a]">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {scene.installCount.toLocaleString()} 人已安装
                  </span>
                  <span className="text-[#ddd]">·</span>
                  <span>含 {scene.skills.length} 项技能</span>
                  <span className="text-[#ddd]">·</span>
                  {scene.targetGroups
                    .filter(g => g !== 'all')
                    .map((g, i) => {
                      const cfg = GROUP_CONFIG.find(c => c.id === g);
                      return cfg ? (
                        <span key={g} className="text-[#555] font-medium">
                          {i > 0 && <span className="text-[#ddd] mr-1">/</span>}
                          {cfg.label}
                        </span>
                      ) : null;
                    })}
                </div>
              </div>
            </div>
          </div>

          <div className="px-8 py-6 flex flex-col gap-7">
            {/* Description */}
            <div>
              <h3 className="text-[11px] font-bold text-[#8e8e93] mb-2 uppercase tracking-widest">场景介绍</h3>
              <p className="text-[14px] text-[#444] leading-relaxed">{scene.description}</p>
            </div>

            {/* Examples */}
            <div>
              <h3 className="text-[11px] font-bold text-[#8e8e93] mb-3 uppercase tracking-widest">使用举例</h3>
              <div className="flex flex-col gap-3">
                {scene.examples.map((ex, i) => (
                  <div key={i} className="bg-[#f9f9fb] rounded-2xl p-4">
                    <div className="text-[11.5px] font-semibold text-[#8e8e93] mb-3">{ex.title}</div>
                    <div className="flex flex-col gap-2 mb-3">
                      {/* User bubble */}
                      <div className="flex justify-end">
                        <div className="max-w-[75%] bg-[#1a1a1a] text-white rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-[13px] leading-relaxed">
                          {ex.userInput}
                        </div>
                      </div>
                      {/* AI bubble */}
                      <div className="flex justify-start">
                        <div className="max-w-[80%] bg-white border border-[#ebebeb] rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-[13px] leading-relaxed text-[#333] whitespace-pre-line shadow-sm">
                          {ex.aiOutput}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11.5px] text-[#8e8e93]">
                      <Star className="w-3 h-3 fill-[#f5a623] text-[#f5a623]" />
                      {ex.highlight}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skill List */}
            <div>
              <h3 className="text-[11px] font-bold text-[#8e8e93] mb-3 uppercase tracking-widest">
                包含技能
                <span className="text-[#bbb] font-normal normal-case tracking-normal ml-1">共 {scene.skills.length} 项</span>
              </h3>
              <div className="flex flex-col gap-2">
                {requiredSkills.map(skill => (
                  <div key={skill.id} className="flex items-center gap-3 bg-[#f9f9fb] rounded-xl px-4 py-3">
                    <div className="w-7 h-7 rounded-lg bg-white border border-[#ebebeb] flex items-center justify-center flex-shrink-0">
                      <Package className="w-3.5 h-3.5 text-[#8e8e93]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-semibold text-[#1a1a1a]">{skill.name}</div>
                      <div className="text-[12px] text-[#8e8e93]">{skill.role}</div>
                    </div>
                    <span className="text-[11px] font-semibold text-[#f4845f] bg-[#fff5f2] border border-[#f4845f]/20 px-2 py-0.5 rounded-full flex-shrink-0">核心</span>
                  </div>
                ))}
                {optionalSkills.map(skill => (
                  <div key={skill.id} className="flex items-center gap-3 bg-[#f9f9fb] rounded-xl px-4 py-3 opacity-60">
                    <div className="w-7 h-7 rounded-lg bg-white border border-[#ebebeb] flex items-center justify-center flex-shrink-0">
                      <Package className="w-3.5 h-3.5 text-[#bbb]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-semibold text-[#1a1a1a]">{skill.name}</div>
                      <div className="text-[12px] text-[#8e8e93]">{skill.role}</div>
                    </div>
                    <span className="text-[11px] text-[#bbb] border border-[#e0e0e0] px-2 py-0.5 rounded-full flex-shrink-0">可选</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="px-8 pb-7 pt-2 border-t border-[#f0f0f0]">
            {(done || isInstalled) ? (
              <div className="flex items-center gap-3">
                <div className="flex-1 flex items-center gap-2 bg-[#f0fdf4] border border-[#bbf7d0] rounded-2xl px-5 py-3.5">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-[14px] font-semibold text-green-700">场景已安装，{requiredSkills.length} 项技能就绪</span>
                </div>
                <button className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#1a1a1a] text-white text-[14px] font-semibold hover:bg-[#333] transition-colors flex-shrink-0">
                  <PlayCircle className="w-4 h-4" /> 立即试用
                </button>
              </div>
            ) : installing ? (
              <div className="bg-[#f9f9fb] rounded-2xl px-5 py-4">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[13px] font-semibold text-[#1a1a1a]">正在安装技能…</span>
                  <span className="text-[13px] text-[#8e8e93]">{installProgress} / {requiredSkills.length}</span>
                </div>
                <div className="w-full h-1.5 bg-[#e8e8e8] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#f4845f] rounded-full transition-all duration-500"
                    style={{ width: `${(installProgress / requiredSkills.length) * 100}%` }}
                  />
                </div>
                <div className="mt-2 text-[12px] text-[#aaa]">
                  {installProgress < requiredSkills.length
                    ? `正在安装：${requiredSkills[installProgress]?.name ?? '…'}`
                    : '正在完成…'}
                </div>
              </div>
            ) : (
              <button
                onClick={handleInstall}
                className="w-full flex items-center justify-center gap-2 bg-[#f4845f] hover:bg-[#e8714d] text-white rounded-2xl py-3.5 text-[14px] font-bold transition-colors"
              >
                <Download className="w-4 h-4" />
                一键安装（{requiredSkills.length} 项核心 + {optionalSkills.length} 项可选）
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

// ─── Scene Card ────────────────────────────────────────────────

function SceneCard({
  scene,
  installed,
  onClick,
  onInstall,
}: {
  scene: Scene;
  installed: boolean;
  onClick: () => void;
  onInstall: (e: React.MouseEvent) => void;
}) {
  const Icon = scene.icon;
  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-2xl border border-[#ebebeb] p-5 flex flex-col cursor-pointer transition-all duration-200 hover:shadow-[0_8px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 relative overflow-hidden"
    >
      {/* Top row: icon + title + featured badge */}
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-[#f5f5f7] flex items-center justify-center flex-shrink-0">
          <Icon className="w-4.5 h-4.5 text-[#555]" />
        </div>
        <div className="flex-1 min-w-0 pt-0.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h3 className="text-[14px] font-bold text-[#1a1a1a] leading-tight">{scene.name}</h3>
            {scene.isOfficial && (
              <span className="flex-shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#1d1d1f] text-white">精选</span>
            )}
          </div>
        </div>
      </div>

      {/* Description — tinted strip matching AgentCard style */}
      <div className="w-full rounded-xl px-3 py-2.5 mb-3 border-l-[3px] border-[#f4845f] bg-[#fff5f2]">
        <p className="text-[12px] text-[#6a4a40] line-clamp-2 leading-relaxed">{scene.shortDesc}</p>
      </div>

      {/* Group tags */}
      <div className="flex flex-wrap gap-1 mb-3">
        {scene.targetGroups.filter(g => g !== 'all').map(g => {
          const cfg = GROUP_CONFIG.find(c => c.id === g);
          return cfg ? (
            <span key={g} className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#f5f5f7] text-[#6a6e73] border border-[#e5e5ea]">
              {cfg.label}
            </span>
          ) : null;
        })}
      </div>

      {/* Stats + action row */}
      <div className="flex items-center justify-between pt-3 border-t border-[#f2f4f6] mt-auto">
        <div className="flex items-center gap-2 text-[11.5px] text-[#9a9a9a]">
          <span className="flex items-center gap-1">
            <Zap className="w-3 h-3 text-[#f4845f]" />
            {scene.skills.length} 项技能
          </span>
          <span className="text-[#ddd]">·</span>
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {scene.installCount.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-semibold text-[#1a1a1a] flex items-center gap-1 group-hover:gap-1.5 transition-all">
            详情
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
          </span>
          <button
            onClick={onInstall}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-semibold rounded-xl transition-all ${
              installed
                ? 'bg-[#f5f5f7] text-[#8e8e93]'
                : 'bg-[#f4845f] text-white hover:bg-[#e8714d]'
            }`}
          >
            {installed ? (
              <><Check className="w-3 h-3" /> 已安装</>
            ) : (
              <>安装</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main ScenesView ───────────────────────────────────────────

export default function ScenesView({ search }: { search: string }) {
  const [groupFilter, setGroupFilter] = useState<UserGroup>('all');
  const [installedScenes, setInstalledScenes] = useState<Set<string>>(new Set());
  const [selectedScene, setSelectedScene] = useState<Scene | null>(null);

  const filtered = useMemo(() => {
    let list = MOCK_SCENES;
    if (groupFilter !== 'all') {
      list = list.filter(s => s.targetGroups.includes(groupFilter));
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(s =>
        s.name.includes(q) ||
        s.shortDesc.includes(q) ||
        s.tags.some(t => t.includes(q))
      );
    }
    return list;
  }, [groupFilter, search]);

  const handleInstall = (sceneId: string) => {
    setInstalledScenes(prev => new Set([...prev, sceneId]));
  };

  const handleCardInstall = (e: React.MouseEvent, scene: Scene) => {
    e.stopPropagation();
    if (!installedScenes.has(scene.id)) {
      setSelectedScene(scene);
    }
  };

  return (
    <div>
      {/* Group Filter */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1 flex-nowrap">
        {GROUP_CONFIG.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setGroupFilter(id)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap flex-shrink-0 transition-all border ${
              groupFilter === id
                ? 'bg-[#1a1a1a] text-white border-[#1a1a1a]'
                : 'bg-white text-[#555] border-[#e0e0e0] hover:border-[#bbb]'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* Result count */}
      <div className="text-[12px] text-[#bbb] mb-5">{filtered.length} 个场景</div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-[#bbb]">
          <Search className="w-10 h-10 mb-3 opacity-30" />
          <p className="text-[14px]">没有找到匹配的场景</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-5 pb-12">
          {filtered.map(scene => (
            <SceneCard
              key={scene.id}
              scene={scene}
              installed={installedScenes.has(scene.id)}
              onClick={() => setSelectedScene(scene)}
              onInstall={e => handleCardInstall(e, scene)}
            />
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selectedScene && (
        <SceneDetailModal
          scene={selectedScene}
          installedScenes={installedScenes}
          onClose={() => setSelectedScene(null)}
          onInstall={handleInstall}
        />
      )}
    </div>
  );
}
