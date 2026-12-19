import * as React from 'react';
import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { LoadingSkeleton } from '@/components/shared';
import { Send, Menu, X, Copy, RotateCw, Bot, Trash2 } from 'lucide-react';
import { apiService } from '@/services';
import { toast } from 'react-hot-toast';
import { cn } from '@/utils';

const SUGGESTED_QUESTIONS = [
  'How do I create an assignment for my class?',
  'What is the attendance policy for students?',
  'How can I upload study materials?',
  'How do I enter marks for my students?',
  'Tell me about upcoming faculty events',
  'How do I view student performance reports?',
];

export function FacultyAIAssistant() {
  const [messages, setMessages] = useState<{ id: string; role: 'user' | 'assistant'; content: string; aiGenerated?: boolean }[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [conversationOpen, setConversationOpen] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);

  useEffect(() => {
    apiService.aiChat.getHistory().then(() => setIsLoadingHistory(false));
    scrollToBottom();
  }, []);

  const scrollToBottom = () => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || sending) return;
    const userMsg = { id: 'u-' + Date.now(), role: 'user' as const, content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setSending(true);
    scrollToBottom();

    try {
      const res = await apiService.aiChat.sendMessage(input);
      setMessages((prev) => [...prev, { ...res.message, aiGenerated: true }]);
    } finally {
      setSending(false);
      scrollToBottom();
    }
  };

  const handleSuggested = (q: string) => {
    setInput(q);
    const userMsg = { id: 'u-' + Date.now(), role: 'user' as const, content: q };
    setMessages((prev) => [...prev, userMsg]);
    setSending(true);
    scrollToBottom();

    apiService.aiChat.sendMessage(q).then((res: any) => {
      setMessages((prev) => [...prev, { ...res.message, aiGenerated: true }]);
      setSending(false);
      scrollToBottom();
    });
  };

  const clearChat = async () => {
    setMessages([]);
    await apiService.aiChat.clearChat();
    toast.success('Conversation cleared');
  };

  if (isLoadingHistory) {
    return (
      <div className="p-6 h-[calc(100vh-7rem)] flex flex-col">
        <div className="flex-1 flex items-center justify-center">
          <LoadingSkeleton height={8} width="40%" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 h-[calc(100vh-7rem)] flex flex-col">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-ink-text">AI Faculty Assistant</h1>
          <p className="text-xs text-ink-textMuted">Ask about attendance, marks, assignments, and campus services.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={clearChat} title="Clear conversation">
            <Trash2 className="w-4 h-4" />
          </Button>
          <Link to="/faculty/dashboard">
            <Button variant="ghost" size="sm"><Bot className="w-4 h-4" /> Back</Button>
          </Link>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-ink-card/30 rounded-xl border border-ink-border/50" ref={scrollRef}>
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 rounded-full bg-brand-500/10 flex items-center justify-center text-brand-300 mb-4">
              <Bot className="w-8 h-8" />
            </div>
            <h3 className="font-semibold text-ink-text mb-2">How can I help you?</h3>
            <p className="text-sm text-ink-textMuted max-w-xs mx-auto mb-6">
              Ask me about attendance, marks, assignments, study materials, and campus services.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 w-full max-w-xs">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSuggested(q)}
                  className="text-xs text-ink-textMuted bg-ink-surface border border-ink-border rounded-lg p-2.5 text-left hover:bg-brand-500/10 hover:text-brand-300 transition-colors leading-snug"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={cn('flex gap-3 max-w-[85%]', m.role === 'user' ? 'flex-row-reverse ml-auto' : 'mr-auto')}>
            <div className={cn(
              'p-3 rounded-xl text-sm leading-relaxed',
              m.role === 'user'
                ? 'bg-brand-300 text-ink-bg rounded-tr-none'
                : 'bg-ink-card border border-ink-border text-ink-text rounded-tl-none',
            )}>
              {m.content}
              {m.role === 'user' ? (
                <div className="flex items-center gap-1 mt-2">
                  <button onClick={() => handleCopy(m.content)} className="text-[10px] text-ink-textMuted hover:text-brand-300">
                    <Copy className="w-3 h-3" /> Copy
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1 mt-2">
                  <span className="text-[10px] text-ink-textDim">AI-generated</span>
                </div>
              )}
            </div>
          </div>
        ))}
        {sending && (
          <div className="flex gap-3 ml-auto max-w-[85%]">
            <div className="bg-ink-card border border-ink-border text-ink-text p-3 rounded-xl text-sm">
              <div className="flex gap-1">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-brand-500/50 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="mt-3 bg-ink-card border-t border-ink-border p-4">
        <div className="relative">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question about faculty management..."
            className="pl-10 pr-44"
          />
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-textMuted">
            <Menu className="w-4 h-4" />
          </div>
          <button
            type="submit"
            disabled={sending || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-brand-300 text-ink-bg rounded-lg p-2 hover:bg-brand-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>

      <p className="text-xs text-ink-textDim text-center mt-3">
        AI-generated responses are simulated in development. Connect the backend for live AI.
      </p>
    </div>
  );
}

function handleCopy(text: string) {
  navigator.clipboard.writeText(text);
  toast.success('Copied to clipboard');
}
