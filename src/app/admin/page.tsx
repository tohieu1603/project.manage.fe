"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import adminService, { type AdminStats } from "@/services/admin-service";

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getStats().then(setStats).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="flex justify-center py-20"><span className="material-symbols-outlined animate-spin text-3xl text-zinc-300">progress_activity</span></div>;
  }

  if (!stats) return <p className="text-zinc-500 text-center py-20">Không thể tải dữ liệu</p>;

  const cards = [
    { label: "Tổng người dùng", value: stats.totalUsers, icon: "group", color: "#3b82f6", bg: "#eff6ff" },
    { label: "Tổng dự án", value: stats.totalProjects, icon: "folder_open", color: "#10b981", bg: "#ecfdf5" },
    { label: "Cuộc trò chuyện", value: stats.totalConversations, icon: "chat", color: "#8b5cf6", bg: "#f5f3ff" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#1a1a2e]">Tổng quan</h1>
        <p className="text-sm text-zinc-500 mt-1">Thống kê hệ thống</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-xl border border-zinc-200/80 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: c.bg }}>
                <span className="material-symbols-outlined text-xl" style={{ color: c.color }}>{c.icon}</span>
              </div>
            </div>
            <p className="text-3xl font-bold text-[#1a1a2e]">{c.value}</p>
            <p className="text-sm text-zinc-500 mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Status breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-zinc-200/80 p-6">
          <h3 className="text-[15px] font-semibold text-[#1a1a2e] mb-5">Trạng thái dự án</h3>
          <div className="space-y-3">
            {stats.projectsByStatus.map((s) => {
              const pct = stats.totalProjects > 0 ? Math.round((parseInt(s.count) / stats.totalProjects) * 100) : 0;
              return (
                <div key={s.status} className="flex items-center gap-3">
                  <span className="text-sm text-zinc-600 w-24 capitalize">{s.status.replace("_", " ")}</span>
                  <div className="flex-1 h-2 bg-zinc-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#3b82f6] rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-sm font-semibold text-[#1a1a2e] w-8 text-right">{s.count}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200/80 p-6">
          <h3 className="text-[15px] font-semibold text-[#1a1a2e] mb-5">AI phân tích</h3>
          <div className="space-y-3">
            {stats.projectsByAiStatus.map((s) => {
              const pct = stats.totalProjects > 0 ? Math.round((parseInt(s.count) / stats.totalProjects) * 100) : 0;
              const color = s.aiStatus === "done" ? "#10b981" : s.aiStatus === "failed" ? "#ef4444" : s.aiStatus === "processing" ? "#3b82f6" : "#9ca3af";
              return (
                <div key={s.aiStatus} className="flex items-center gap-3">
                  <span className="text-sm text-zinc-600 w-24 capitalize">{s.aiStatus}</span>
                  <div className="flex-1 h-2 bg-zinc-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: color }} />
                  </div>
                  <span className="text-sm font-semibold text-[#1a1a2e] w-8 text-right">{s.count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-zinc-200/80 overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold text-[#1a1a2e]">Người dùng mới</h3>
            <button onClick={() => router.push("/admin/users")} className="text-xs text-blue-600 hover:text-blue-800 font-medium">Xem tất cả →</button>
          </div>
          {stats.recentUsers.map((u, i) => (
            <div key={u.id} className={`px-6 py-3.5 flex items-center justify-between ${i < stats.recentUsers.length - 1 ? "border-b border-zinc-50" : ""}`}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-xs font-bold text-zinc-500">
                  {u.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-medium text-[#1a1a2e]">{u.name}</p>
                  <p className="text-[11px] text-zinc-400">{u.email}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${u.role === "admin" ? "bg-amber-100 text-amber-700" : "bg-zinc-100 text-zinc-600"}`}>
                  {u.role}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-zinc-200/80 overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold text-[#1a1a2e]">Dự án mới</h3>
            <button onClick={() => router.push("/admin/projects")} className="text-xs text-blue-600 hover:text-blue-800 font-medium">Xem tất cả →</button>
          </div>
          {stats.recentProjects.map((p, i) => (
            <div key={p.id} className={`px-6 py-3.5 flex items-center justify-between ${i < stats.recentProjects.length - 1 ? "border-b border-zinc-50" : ""}`}>
              <div>
                <p className="text-sm font-medium text-[#1a1a2e]">{p.name}</p>
                <p className="text-[11px] text-zinc-400">{p.companyName}</p>
              </div>
              <div className="text-right">
                <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                  p.aiStatus === "done" ? "bg-emerald-100 text-emerald-700" :
                  p.aiStatus === "failed" ? "bg-red-100 text-red-700" : "bg-zinc-100 text-zinc-600"
                }`}>{p.aiStatus}</span>
                {p.estimatedPrice && <p className="text-[10px] text-emerald-600 mt-0.5">{p.estimatedPrice}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
