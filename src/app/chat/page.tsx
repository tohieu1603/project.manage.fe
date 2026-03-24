"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import authService from "@/services/auth-service";
import chatService, { type Conversation } from "@/services/chat-service";

export default function ChatListPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push("/login");
      return;
    }
    setChecking(false);
    loadConversations();
  }, [router]);

  const loadConversations = async () => {
    try {
      const data = await chatService.listConversations();
      setConversations(data);
    } catch { /* ignore */ }
    finally { setLoading(false); }
  };

  const handleNewChat = async () => {
    setCreating(true);
    try {
      const conv = await chatService.createConversation();
      router.push(`/chat/${conv.id}`);
    } catch {
      alert("Không thể tạo cuộc trò chuyện. Vui lòng thử lại.");
      setCreating(false);
    }
  };

  if (checking) {
    return (
      <main style={{ paddingTop: 120 }} className="min-h-screen flex items-center justify-center">
        <span className="material-symbols-outlined animate-spin text-[#0051ae] text-4xl">progress_activity</span>
      </main>
    );
  }

  return (
    <main style={{ paddingTop: 120 }} className="pb-20">
      <div className="max-w-3xl mx-auto px-4 md:px-8 pt-8">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#171c22] font-headline">Chat với AI</h1>
            <p className="text-[#424753] mt-2">AI sẽ thu thập yêu cầu dự án qua hội thoại tự nhiên</p>
          </div>
          <button onClick={handleNewChat} disabled={creating}
            className="px-6 py-3 bg-[#0051ae] text-white font-bold rounded-lg hover:bg-[#0969da] transition-all flex items-center gap-2 disabled:opacity-50">
            {creating ? (
              <><span className="material-symbols-outlined animate-spin text-lg">progress_activity</span> Đang tạo...</>
            ) : (
              <><span className="material-symbols-outlined">add</span> Cuộc trò chuyện mới</>
            )}
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <span className="material-symbols-outlined animate-spin text-[#0051ae] text-4xl">progress_activity</span>
          </div>
        ) : conversations.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-[#f0f4fc] rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-[#0051ae] text-5xl">chat_bubble</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Chưa có cuộc trò chuyện nào</h3>
            <p className="text-[#424753] mb-8">Bắt đầu chat với AI để thu thập yêu cầu dự án.</p>
            <button onClick={handleNewChat} disabled={creating}
              className="px-8 py-4 bg-[#0051ae] text-white font-bold rounded-lg hover:bg-[#0969da] transition-all disabled:opacity-50">
              Bắt đầu trò chuyện
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {conversations.map((conv) => (
              <div key={conv.id} onClick={() => router.push(`/chat/${conv.id}`)}
                className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer border border-transparent hover:border-[#0051ae]/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#0051ae] flex items-center justify-center">
                      <span className="material-symbols-outlined text-white text-lg">smart_toy</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-[#171c22]">{conv.title || "Cuộc trò chuyện"}</h3>
                      <p className="text-xs text-[#727785]">{new Date(conv.updatedAt).toLocaleString("vi-VN")}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${
                      conv.status === "active" ? "bg-green-100 text-green-700" :
                      conv.status === "completed" ? "bg-blue-100 text-blue-700" :
                      "bg-gray-100 text-gray-600"
                    }`}>{conv.status}</span>
                    <span className="material-symbols-outlined text-[#727785]">chevron_right</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
