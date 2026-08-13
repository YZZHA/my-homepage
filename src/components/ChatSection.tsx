import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { sendChatMessage, type ChatMessage } from '@/lib/api';
import { toast } from 'sonner';

const SUGGESTED_QUESTIONS = [
  '你是谁？',
  '杨zz最近在做什么？',
  '他做过什么项目？',
  '怎么联系杨zz？',
  '他擅长什么？',
];

const USER_INFO = {
  name: '杨zz',
  role: '应届毕业生',
  doing: '正在学习 AI 应用开发，同时在找工作',
  focus: 'AI 应用开发',
  contact: '微信：wxid_vwhniy2zb4bd2',
};

function getLocalAnswer(question: string): string | null {
  const q = question.toLowerCase().trim();
  
  if (q.includes('谁') || q.includes('你是谁') || q.includes('介绍') || q.includes('身份')) {
    return `我是${USER_INFO.name}的数字分身，专门帮你了解关于他的信息。`;
  }
  
  if (q.includes('做什么') || q.includes('最近') || q.includes('正在') || q.includes('忙')) {
    return `${USER_INFO.name}最近${USER_INFO.doing}。`;
  }
  
  if (q.includes('擅长') || q.includes('技能') || q.includes('关注') || q.includes('方向')) {
    return `${USER_INFO.name}长期关注和擅长的领域是${USER_INFO.focus}。`;
  }

  if (q.includes('项目') || q.includes('作品') || q.includes('做过') || q.includes('开发过') || q.includes('RAG') || q.includes('高考')) {
    return `${USER_INFO.name}做过两个完整的 AI 项目：一个是 FDI 部门智能 RAG 问答助手（基于 LangChain + FAISS + Qwen-Max，双路召回 + 精排 + 自动化知识生产），另一个是张雪峰·高考志愿智能填报系统（基于 FastAPI + LangGraph + DeepSeek 全栈实现）。两个项目都可以在首页「我的作品」板块查看详情。`;
  }
  
  if (q.includes('联系') || q.includes('微信') || q.includes('怎么找') || q.includes('联系方式')) {
    return `你可以通过${USER_INFO.contact}联系${USER_INFO.name}。`;
  }
  
  if (q.includes('应届') || q.includes('毕业')) {
    return `${USER_INFO.name}是${USER_INFO.role}。`;
  }
  
  return null;
}

export default function ChatSection() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: `你好！我是${USER_INFO.name}的数字分身，可以帮你了解关于他的信息。你可以问我他最近在做什么、擅长什么，或者怎么联系他。`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      const el = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (el) {
        el.scrollTop = el.scrollHeight;
      }
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSend = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || loading) return;

    const userMsg: ChatMessage = { role: 'user', content };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const localAnswer = getLocalAnswer(content);
      if (localAnswer) {
        setMessages((prev) => [...prev, { role: 'assistant', content: localAnswer }]);
        setLoading(false);
        return;
      }

      const reply = await sendChatMessage(content, messages);
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: `抱歉，我不太清楚这个问题。关于${USER_INFO.name}的更多信息，你可以通过${USER_INFO.contact}直接联系他确认。` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const showSuggestions = messages.length <= 1;

  return (
    <section className="h-full flex flex-col bg-card">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <div className="w-1 h-6 rounded-full bg-primary" />
        <h2 className="text-lg font-bold text-foreground">数字分身聊天</h2>
        <span className="inline-flex items-center gap-1 text-xs text-primary bg-accent px-2 py-0.5 rounded-full">
          <Sparkles className="w-3 h-3" />
          AI 驱动
        </span>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col">
        <ScrollArea className="flex-1" ref={scrollRef}>
          <div className="p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div
                  className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    msg.role === 'assistant'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    <Bot className="w-4 h-4" />
                  ) : (
                    <User className="w-4 h-4" />
                  )}
                </div>
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 text-sm leading-relaxed ${
                    msg.role === 'assistant'
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-primary text-primary-foreground'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-3">
                <div className="shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-accent rounded-lg px-3 py-2">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {showSuggestions && (
          <div className="px-4 pb-3 border-t border-border/50">
            <p className="text-xs text-muted-foreground mb-2">试试问我：</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSend(q)}
                  disabled={loading}
                  className="text-xs px-3 py-1.5 rounded-full border border-border bg-background text-foreground hover:bg-accent hover:border-primary/30 transition-colors disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-border p-3">
        <div className="flex gap-2 items-end">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入你的问题..."
            rows={1}
            className="min-h-[40px] max-h-[120px] resize-none px-3 py-2 text-sm"
            disabled={loading}
          />
          <Button
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            size="icon"
            className="shrink-0 h-10 w-10"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}