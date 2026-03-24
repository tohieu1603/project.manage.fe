"use client";
import { useState, useEffect, useRef, useCallback, use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Send, Loader2, Bot, User } from "lucide-react";
import Markdown from "react-markdown";
import authService from "@/services/auth-service";
import chatService, { type ChatMessage, type Conversation } from "@/services/chat-service";
import { Button } from "@/components/ui/button";

export default function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [convId, setConvId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const loadConversation = useCallback(async () => {
    try {
      const data = await chatService.getConversation(parseInt(id, 10));
      setConvId(data.id);
      setMessages(data.messages || []);
    } catch {
      setError("Không tìm thấy cuộc trò chuyện.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (!authService.isAuthenticated()) { router.push("/login"); return; }
    setChecking(false);
    loadConversation();
  }, [router, loadConversation]);

  useEffect(() => { scrollToBottom(); }, [messages]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || sending || !convId) return;

    setInput("");
    setSending(true);
    setError("");

    // Add user message optimistically
    const userMsg: ChatMessage = {
      id: Date.now(),
      senderType: "user",
      content: text,
      conversationId: convId,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const aiMsg = await chatService.sendMessage(convId, text);
      // Append AI response (no full reload)
      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      setError("Gửi tin nhắn thất bại. Thử lại.");
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (checking || loading) {
    return <main style={{ paddingTop: 120 }} className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-zinc-300" /></main>;
  }

  if (error && !convId) {
    return (
      <main style={{ paddingTop: 120 }} className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-zinc-500">{error}</p>
        <Button variant="outline" onClick={() => router.push("/chat")}>Về danh sách</Button>
      </main>
    );
  }

  return (
    <main style={{ paddingTop: 120 }} className="min-h-screen bg-[#fafafa] flex flex-col">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => router.push("/chat")} className="text-zinc-400 hover:text-zinc-600 transition-colors">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-900">AI Tư vấn dự án</p>
                <p className="text-[11px] text-zinc-400">Thu thập yêu cầu phần mềm</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-[11px] text-zinc-400">Online</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.senderType === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5 ${
                msg.senderType === "user" ? "bg-zinc-200" : "bg-zinc-900"
              }`}>
                {msg.senderType === "user"
                  ? <User className="h-4 w-4 text-zinc-600" />
                  : <Bot className="h-4 w-4 text-white" />
                }
              </div>

              <div className={`max-w-[75%] ${msg.senderType === "user" ? "text-right" : ""}`}>
                <div className={`inline-block rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
                  msg.senderType === "user"
                    ? "bg-zinc-900 text-white rounded-tr-md"
                    : "bg-white border border-zinc-200 text-zinc-700 rounded-tl-md shadow-sm"
                }`}>
                  {msg.senderType === "user" ? (
                    <div className="whitespace-pre-wrap">{msg.content}</div>
                  ) : (
                    <div className="chat-markdown">
                      <Markdown
                        components={{
                          p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                          strong: ({ children }) => <strong className="font-semibold text-zinc-900">{children}</strong>,
                          ul: ({ children }) => <ul className="list-disc pl-4 mb-2 space-y-1">{children}</ul>,
                          ol: ({ children }) => <ol className="list-decimal pl-4 mb-2 space-y-1">{children}</ol>,
                          li: ({ children }) => <li className="text-[15px]">{children}</li>,
                          h1: ({ children }) => <h3 className="text-base font-semibold text-zinc-900 mb-1 mt-2">{children}</h3>,
                          h2: ({ children }) => <h3 className="text-base font-semibold text-zinc-900 mb-1 mt-2">{children}</h3>,
                          h3: ({ children }) => <h4 className="text-sm font-semibold text-zinc-900 mb-1 mt-2">{children}</h4>,
                          code: ({ children }) => <code className="bg-zinc-100 text-zinc-800 px-1 py-0.5 rounded text-sm">{children}</code>,
                        }}
                      >
                        {msg.content}
                      </Markdown>
                    </div>
                  )}
                </div>
                <p className={`text-[10px] text-zinc-400 mt-1 ${msg.senderType === "user" ? "text-right mr-1" : "ml-1"}`}>
                  {new Date(msg.createdAt).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          ))}

          {sending && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-zinc-900 flex-shrink-0 flex items-center justify-center">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div className="bg-white border border-zinc-200 rounded-2xl rounded-tl-md px-4 py-3 shadow-sm">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {error && convId && (
        <div className="max-w-3xl mx-auto px-4 pb-2 w-full">
          <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-xs text-red-600">{error}</div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-zinc-200 bg-white">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="flex items-end gap-2 bg-zinc-50 rounded-xl border border-zinc-200 p-2 focus-within:border-zinc-400 transition-colors">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Nhập tin nhắn..."
              rows={1}
              disabled={sending}
              className="flex-1 bg-transparent text-[15px] text-zinc-900 placeholder:text-zinc-400 outline-none resize-none px-2 py-1.5 max-h-32"
              style={{ minHeight: "36px" }}
            />
            <Button size="icon" onClick={handleSend} disabled={!input.trim() || sending} className="h-9 w-9 rounded-lg flex-shrink-0">
              {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </div>
          <p className="text-[10px] text-zinc-400 mt-2 text-center">Enter để gửi · Shift+Enter xuống dòng</p>
        </div>
      </div>
    </main>
  );
}
