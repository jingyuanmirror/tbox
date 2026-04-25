'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Plus, Settings, ChevronRight, Play, Pause, MoreHorizontal, FileText, Link, Folder, Search, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  mockTasks,
  mockKnowledge,
  mockSkills,
  mockScenes,
  mockMessages,
  getGreeting,
  formatFileSize,
  formatTime,
  formatDate,
  type AgentTask,
  type AgentKnowledge,
  type AgentSkill,
  type SceneRecommendation,
  type Message,
} from '@/lib/agentMock';

// Task Panel Component
function TaskPanel({ tasks }: { tasks: AgentTask[] }) {
  const [expanded, setExpanded] = useState(true);
  const activeTasks = tasks.filter(t => t.status === 'active');

  const getScheduleText = (task: AgentTask) => {
    if (task.schedule.type === 'daily') return `每天 ${task.schedule.time}`;
    if (task.schedule.type === 'weekly') {
      const days = task.schedule.days?.map(d => ['日', '一', '二', '三', '四', '五', '六'][d]).join('、');
      return `每周${days} ${task.schedule.time}`;
    }
    return task.schedule.time;
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between mb-2"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">🎯</span>
          <span className="font-semibold text-[14px] text-[#1d1d1f]">定时任务</span>
          <span className="text-[11px] text-[#6a6e73] bg-[#f2f4f6] px-2 py-0.5 rounded-full">{activeTasks.length}</span>
        </div>
        <ChevronRight className={`w-4 h-4 text-[#6a6e73] transition-transform ${expanded ? 'rotate-90' : ''}`} />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="space-y-2 overflow-hidden"
          >
            {activeTasks.map(task => (
              <div
                key={task.id}
                className="p-3 bg-[#f8f9fa] rounded-xl hover:bg-[#f2f4f6] transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-[13px] text-[#1d1d1f]">{task.name}</span>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1 hover:bg-white rounded-lg transition-colors">
                      <Play className="w-3 h-3 text-[#6a6e73]" />
                    </button>
                    <button className="p-1 hover:bg-white rounded-lg transition-colors">
                      <MoreHorizontal className="w-3 h-3 text-[#6a6e73]" />
                    </button>
                  </div>
                </div>
                <div className="text-[11px] text-[#6a6e73]">{getScheduleText(task)}</div>
                <div className="text-[11px] text-[#8e8e93] mt-1">
                  下次执行：{formatDate(task.nextRun)} {formatTime(task.nextRun)}
                </div>
              </div>
            ))}
            <button className="w-full py-2 flex items-center justify-center gap-1 text-[12px] text-[#007aff] hover:bg-[#007aff]/5 rounded-xl transition-colors">
              <Plus className="w-3.5 h-3.5" />
              新建定时任务
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Knowledge Panel Component
function KnowledgePanel({ knowledge }: { knowledge: AgentKnowledge[] }) {
  const [expanded, setExpanded] = useState(true);
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);

  const getIcon = (type: AgentKnowledge['type']) => {
    switch (type) {
      case 'folder': return <Folder className="w-4 h-4 text-[#ff9500]" />;
      case 'document': return <FileText className="w-4 h-4 text-[#007aff]" />;
      case 'link': return <Link className="w-4 h-4 text-[#34c759]" />;
      case 'note': return <FileText className="w-4 h-4 text-[#5856d6]" />;
      default: return <FileText className="w-4 h-4 text-[#6a6e73]" />;
    }
  };

  const renderKnowledgeItem = (item: AgentKnowledge, depth = 0) => {
    if (item.type === 'folder') {
      return (
        <div key={item.id} className={depth > 0 ? 'ml-3' : ''}>
          <div
            className="flex items-center gap-2 py-1.5 px-2 rounded-lg hover:bg-[#f2f4f6] cursor-pointer"
            onClick={() => setSelectedFolder(selectedFolder === item.id ? null : item.id)}
          >
            <ChevronRight className={`w-3 h-3 text-[#6a6e73] transition-transform ${selectedFolder === item.id ? 'rotate-90' : ''}`} />
            {getIcon(item.type)}
            <span className="text-[12px] text-[#1d1d1f]">{item.name}</span>
            <span className="text-[10px] text-[#8e8e93] ml-auto">{item.children?.length || 0}</span>
          </div>
          {selectedFolder === item.id && item.children && (
            <div className="mt-1">
              {item.children.map(child => renderKnowledgeItem(child, depth + 1))}
            </div>
          )}
        </div>
      );
    }

    return (
      <div
        key={item.id}
        className={`flex items-center gap-2 py-1.5 px-2 rounded-lg hover:bg-[#f2f4f6] cursor-pointer ${depth > 0 ? 'ml-3' : ''}`}
      >
        {getIcon(item.type)}
        <div className="flex-1 min-w-0">
          <div className="text-[12px] text-[#1d1d1f] truncate">{item.name}</div>
          {item.size && (
            <div className="text-[10px] text-[#8e8e93]">{formatFileSize(item.size)} · {item.lastAccessed && formatDate(item.lastAccessed)}</div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between mb-2"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">📚</span>
          <span className="font-semibold text-[14px] text-[#1d1d1f]">知识库</span>
        </div>
        <ChevronRight className={`w-4 h-4 text-[#6a6e73] transition-transform ${expanded ? 'rotate-90' : ''}`} />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="space-y-0.5">
              {knowledge.map(item => renderKnowledgeItem(item))}
            </div>
            <button className="w-full mt-2 py-2 flex items-center justify-center gap-1 text-[12px] text-[#007aff] hover:bg-[#007aff]/5 rounded-xl transition-colors">
              <Plus className="w-3.5 h-3.5" />
              添加知识
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Skill Panel Component
function SkillPanel({ skills }: { skills: AgentSkill[] }) {
  const [expanded, setExpanded] = useState(true);
  const mountedSkills = skills.filter(s => s.isMounted);

  const getCategoryColor = (category: AgentSkill['category']) => {
    const colors: Record<string, string> = {
      search: 'bg-[#007aff]/10 text-[#007aff]',
      data: 'bg-[#34c759]/10 text-[#34c759]',
      content: 'bg-[#ff9500]/10 text-[#ff9500]',
      file: 'bg-[#5856d6]/10 text-[#5856d6]',
      integration: 'bg-[#af52de]/10 text-[#af52de]',
      memory: 'bg-[#ff3b30]/10 text-[#ff3b30]',
      code: 'bg-[#5ac8fa]/10 text-[#5ac8fa]',
      other: 'bg-[#8e8e93]/10 text-[#8e8e93]',
    };
    return colors[category] || colors.other;
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between mb-2"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">🛠️</span>
          <span className="font-semibold text-[14px] text-[#1d1d1f]">已挂载技能</span>
          <span className="text-[11px] text-[#6a6e73] bg-[#f2f4f6] px-2 py-0.5 rounded-full">{mountedSkills.length}</span>
        </div>
        <ChevronRight className={`w-4 h-4 text-[#6a6e73] transition-transform ${expanded ? 'rotate-90' : ''}`} />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="space-y-2 overflow-hidden"
          >
            {mountedSkills.map(skill => (
              <div
                key={skill.id}
                className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#f2f4f6] transition-colors cursor-pointer group"
              >
                <span className="text-lg">{skill.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[12px] text-[#1d1d1f]">{skill.name}</span>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${getCategoryColor(skill.category)}`}>
                      {skill.category}
                    </span>
                  </div>
                  <div className="text-[10px] text-[#8e8e93]">已使用 {skill.usageCount} 次</div>
                </div>
                <div className="flex items-center gap-1">
                  <div className={`w-2 h-2 rounded-full ${skill.isEnabled ? 'bg-[#34c759]' : 'bg-[#8e8e93]'}`} />
                  <Settings className="w-3.5 h-3.5 text-[#6a6e73] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
            <button className="w-full py-2 flex items-center justify-center gap-1 text-[12px] text-[#007aff] hover:bg-[#007aff]/5 rounded-xl transition-colors">
              <Plus className="w-3.5 h-3.5" />
              添加新技能
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Scene Panel Component
function ScenePanel({ scenes }: { scenes: SceneRecommendation[] }) {
  const [expanded, setExpanded] = useState(true);
  const sortedScenes = [...scenes].sort((a, b) => b.priority - a.priority);

  const getCategoryIcon = (category: SceneRecommendation['category']) => {
    const icons: Record<string, string> = {
      daily: '📋',
      work: '💼',
      creative: '✨',
      analysis: '📊',
    };
    return icons[category] || '✨';
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between mb-2"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">✨</span>
          <span className="font-semibold text-[14px] text-[#1d1d1f]">推荐场景</span>
        </div>
        <ChevronRight className={`w-4 h-4 text-[#6a6e73] transition-transform ${expanded ? 'rotate-90' : ''}`} />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="space-y-2 overflow-hidden"
          >
            {sortedScenes.map(scene => (
              <div
                key={scene.id}
                className="p-3 bg-gradient-to-r from-[#f8f9fa] to-white rounded-xl hover:shadow-md transition-all cursor-pointer border border-transparent hover:border-[#007aff]/20"
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl">{getCategoryIcon(scene.category)}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-[13px] text-[#1d1d1f]">{scene.title}</div>
                    <div className="text-[11px] text-[#6a6e73] mt-0.5 line-clamp-2">{scene.description}</div>
                    {scene.reason && (
                      <div className="text-[10px] text-[#8e8e93] mt-1.5 flex items-center gap-1">
                        <span className="w-1 h-1 bg-[#007aff] rounded-full" />
                        {scene.reason}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            <button className="w-full py-2 flex items-center justify-center gap-1 text-[12px] text-[#007aff] hover:bg-[#007aff]/5 rounded-xl transition-colors">
              <Search className="w-3.5 h-3.5" />
              查看更多场景
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Chat Area Component
function ChatArea({ userName = 'Lisa' }: { userName?: string }) {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [inputValue, setInputValue] = useState('');
  const [showGreeting, setShowGreeting] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: inputValue,
      type: 'text',
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
    setShowGreeting(false);

    // Mock agent response
    setTimeout(() => {
      const response: Message = {
        id: `msg-${Date.now() + 1}`,
        role: 'agent',
        content: `收到！我来帮你处理「${inputValue}」。\n\n这是一个模拟回复，实际功能需要接入AI服务。`,
        type: 'text',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, response]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm overflow-hidden">
      {/* Chat Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-[#f2f4f6]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-[#007aff] to-[#5856d6] rounded-full flex items-center justify-center text-white text-sm font-medium">
            T
          </div>
          <div>
            <div className="font-semibold text-[14px] text-[#1d1d1f]">小T</div>
            <div className="text-[11px] text-[#34c759] flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-[#34c759] rounded-full" />
              在线
            </div>
          </div>
        </div>
        <button className="p-2 hover:bg-[#f2f4f6] rounded-xl transition-colors">
          <Settings className="w-4 h-4 text-[#6a6e73]" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {/* Greeting */}
        <AnimatePresence>
          {showGreeting && messages.length <= mockMessages.length && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex gap-3"
            >
              <div className="w-9 h-9 bg-gradient-to-br from-[#007aff] to-[#5856d6] rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
                T
              </div>
              <div className="flex-1">
                <div className="bg-[#f8f9fa] rounded-2xl rounded-tl-sm px-4 py-3 inline-block">
                  <p className="text-[14px] text-[#1d1d1f] leading-relaxed">
                    {getGreeting(userName)}
                  </p>
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="px-3 py-1.5 bg-white border border-[#e5e5e7] rounded-full text-[12px] text-[#6a6e73] hover:border-[#007aff] hover:text-[#007aff] transition-colors">
                    整理今日待办
                  </button>
                  <button className="px-3 py-1.5 bg-white border border-[#e5e5e7] rounded-full text-[12px] text-[#6a6e73] hover:border-[#007aff] hover:text-[#007aff] transition-colors">
                    生成周报
                  </button>
                  <button className="px-3 py-1.5 bg-white border border-[#e5e5e7] rounded-full text-[12px] text-[#6a6e73] hover:border-[#007aff] hover:text-[#007aff] transition-colors">
                    查看定时任务
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Messages */}
        {messages.map((message, index) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            {message.role === 'agent' ? (
              <div className="w-9 h-9 bg-gradient-to-br from-[#007aff] to-[#5856d6] rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
                T
              </div>
            ) : (
              <div className="w-9 h-9 bg-[#1d1d1f] rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
                {userName[0]}
              </div>
            )}
            <div className={`max-w-[70%] ${message.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`rounded-2xl px-4 py-3 ${
                  message.role === 'user'
                    ? 'bg-[#1d1d1f] text-white rounded-tr-sm'
                    : 'bg-[#f8f9fa] text-[#1d1d1f] rounded-tl-sm'
                }`}
              >
                <p className="text-[14px] leading-relaxed whitespace-pre-wrap">{message.content}</p>
              </div>
              <div className="text-[10px] text-[#8e8e93] mt-1 px-1">
                {formatTime(message.timestamp)}
              </div>
            </div>
          </motion.div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-[#f2f4f6]">
        <div className="flex items-end gap-2 bg-[#f8f9fa] rounded-2xl p-2">
          <button className="p-2 hover:bg-white rounded-xl transition-colors text-[#6a6e73]">
            <Plus className="w-5 h-5" />
          </button>
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="输入消息..."
            className="flex-1 bg-transparent border-none outline-none resize-none py-2 px-1 text-[14px] text-[#1d1d1f] placeholder:text-[#8e8e93] min-h-[20px] max-h-[100px]"
            rows={1}
          />
          <button className="p-2 hover:bg-white rounded-xl transition-colors text-[#6a6e73]">
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className="p-2 bg-[#007aff] hover:bg-[#007aff]/90 disabled:bg-[#e5e5e7] rounded-xl transition-colors text-white"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <div className="text-center mt-2">
          <span className="text-[11px] text-[#8e8e93]">按 Enter 发送，Shift + Enter 换行</span>
        </div>
      </div>
    </div>
  );
}

// Main Agent Workspace Component
export default function AgentWorkspace() {
  return (
    <div className="h-full w-full bg-[#f2f4f6] p-6 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 text-[#1d1d1f] hover:text-[#007aff] transition-colors">
            <ChevronRight className="w-5 h-5 rotate-180" />
            <span className="font-semibold text-[16px]">小T</span>
          </button>
          <div className="flex items-center gap-2">
            {['定时任务', '知识库', '技能', '场景'].map((tab) => (
              <button
                key={tab}
                className="px-3 py-1.5 text-[12px] text-[#6a6e73] hover:text-[#1d1d1f] hover:bg-white/50 rounded-full transition-colors"
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <button className="p-2 hover:bg-white/50 rounded-xl transition-colors">
          <Settings className="w-5 h-5 text-[#6a6e73]" />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex gap-5 h-[calc(100%-60px)]">
        {/* Chat Area - Left Side (65%) */}
        <div className="flex-[1.8] h-full">
          <ChatArea />
        </div>

        {/* Function Panels - Right Side (35%) */}
        <div className="flex-1 h-full overflow-y-auto space-y-4 pr-1">
          <TaskPanel tasks={mockTasks} />
          <KnowledgePanel knowledge={mockKnowledge} />
          <SkillPanel skills={mockSkills} />
          <ScenePanel scenes={mockScenes} />
        </div>
      </div>
    </div>
  );
}
