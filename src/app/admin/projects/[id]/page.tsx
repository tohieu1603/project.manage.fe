"use client";
import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import apiClient from "@/services/api-client";

interface Project {
  id: number;
  name: string;
  description: string | null;
  companyName: string;
  companySize: string | null;
  industry: string | null;
  duration: string | null;
  platform: string | null;
  requirements: string | null;
  status: string;
  aiStatus: string;
  aiProjectPlan: string | null;
  aiReport: string | null;
  estimatedPrice: string | null;
  suggestedWorkflow: string | null;
  suggestedTeamSize: string | null;
  createdAt: string;
  createdBy: { id: number; name: string; email: string; role: string } | null;
  tasks: { id: number; title: string; description: string; priority: string; status: string; estimatedHours: number; assignee: string }[];
}

export default function AdminProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"info" | "plan" | "tasks" | "report">("info");

  useEffect(() => {
    apiClient.get(`/admin/projects/${id}`).then((r) => setProject(r.data.data)).catch(() => {}).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="flex justify-center py-20"><span className="material-symbols-outlined animate-spin text-3xl text-zinc-300">progress_activity</span></div>;
  if (!project) return <div className="text-center py-20 text-zinc-500">Không tìm thấy dự án</div>;

  const tabs = [
    { key: "info" as const, label: "Thông tin", icon: "info" },
    { key: "plan" as const, label: "Kế hoạch", icon: "assignment" },
    { key: "tasks" as const, label: `Tasks (${project.tasks?.length || 0})`, icon: "checklist" },
    { key: "report" as const, label: "Báo cáo", icon: "analytics" },
  ];

  const aiColor = project.aiStatus === "done" ? "bg-emerald-100 text-emerald-700" :
    project.aiStatus === "failed" ? "bg-red-100 text-red-700" :
    project.aiStatus === "processing" ? "bg-blue-100 text-blue-700" : "bg-zinc-100 text-zinc-600";

  const priorityColor: Record<string, string> = {
    critical: "bg-red-100 text-red-700", high: "bg-orange-100 text-orange-700",
    medium: "bg-blue-100 text-blue-700", low: "bg-zinc-100 text-zinc-600",
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-zinc-400">
        <button onClick={() => router.push("/admin/projects")} className="hover:text-zinc-600 transition-colors">Dự án</button>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <span className="text-zinc-700 font-medium">{project.name}</span>
      </div>

      {/* Header card */}
      <div className="bg-white rounded-xl border border-zinc-200/80 p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold capitalize bg-zinc-100 text-zinc-600`}>{project.status.replace("_", " ")}</span>
              <span className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold ${aiColor}`}>{project.aiStatus}</span>
            </div>
            <h1 className="text-xl font-bold text-[#1a1a2e]">{project.name}</h1>
            <p className="text-sm text-zinc-500 mt-1">
              {project.companyName}
              {project.companySize && ` · ${project.companySize}`}
              {project.industry && ` · ${project.industry}`}
            </p>
          </div>
          <button onClick={() => { if (confirm("Xóa dự án?")) { apiClient.delete(`/admin/projects/${id}`).then(() => router.push("/admin/projects")); } }}
            className="w-9 h-9 rounded-lg hover:bg-red-50 flex items-center justify-center transition-colors">
            <span className="material-symbols-outlined text-lg text-red-400">delete</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4">
          {[
            project.estimatedPrice && { label: "Giá dự kiến", value: project.estimatedPrice, icon: "payments", color: "#10b981" },
            project.suggestedWorkflow && { label: "Quy trình", value: project.suggestedWorkflow, icon: "account_tree", color: "#3b82f6" },
            project.suggestedTeamSize && { label: "Team size", value: project.suggestedTeamSize, icon: "group", color: "#8b5cf6" },
            project.duration && { label: "Timeline", value: project.duration, icon: "schedule", color: "#f59e0b" },
            { label: "Tasks", value: `${project.tasks?.length || 0}`, icon: "checklist", color: "#6b7280" },
          ].filter(Boolean).map((s, i) => {
            const stat = s as { label: string; value: string; icon: string; color: string };
            return (
              <div key={i} className="bg-zinc-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-base" style={{ color: stat.color }}>{stat.icon}</span>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-wider">{stat.label}</span>
                </div>
                <p className="text-sm font-semibold text-[#1a1a2e]">{stat.value}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-zinc-200">
        {tabs.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 -mb-[1px] transition-colors ${
              tab === t.key ? "border-[#1a1a2e] text-[#1a1a2e]" : "border-transparent text-zinc-400 hover:text-zinc-600"
            }`}>
            <span className="material-symbols-outlined text-lg">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === "info" && (
        <div className="bg-white rounded-xl border border-zinc-200/80 overflow-hidden">
          <table className="w-full">
            <tbody className="divide-y divide-zinc-50">
              {[
                ["ID", `#${project.id}`],
                ["Tên dự án", project.name],
                ["Công ty", project.companyName],
                ["Quy mô", project.companySize],
                ["Lĩnh vực", project.industry],
                ["Nền tảng", project.platform],
                ["Mô tả", project.description],
                ["Yêu cầu", project.requirements],
                ["Người tạo", project.createdBy ? `${project.createdBy.name} (${project.createdBy.email})` : "—"],
                ["Ngày tạo", new Date(project.createdAt).toLocaleString("vi-VN")],
              ].map(([label, value]) => (
                <tr key={label as string} className="hover:bg-zinc-50/50">
                  <td className="px-6 py-3.5 text-sm font-medium text-zinc-500 w-40">{label}</td>
                  <td className="px-6 py-3.5 text-sm text-[#1a1a2e]">{value || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "plan" && (
        <div className="bg-white rounded-xl border border-zinc-200/80 p-6">
          {project.aiProjectPlan ? (
            <div className="text-sm text-zinc-700 leading-[1.8] whitespace-pre-line">{project.aiProjectPlan}</div>
          ) : (
            <p className="text-zinc-400 text-sm text-center py-8">Chưa có kế hoạch (AI chưa phân tích xong)</p>
          )}
        </div>
      )}

      {tab === "tasks" && (
        <div className="bg-white rounded-xl border border-zinc-200/80 overflow-hidden">
          {project.tasks?.length > 0 ? (
            <table className="w-full">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200">
                  <th className="text-left px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider w-8">#</th>
                  <th className="text-left px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Task</th>
                  <th className="text-left px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Priority</th>
                  <th className="text-left px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Giờ</th>
                  <th className="text-left px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Assignee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {project.tasks.map((t, i) => (
                  <tr key={t.id} className="hover:bg-zinc-50/50">
                    <td className="px-6 py-3.5 text-xs text-zinc-400 font-mono">{i + 1}</td>
                    <td className="px-6 py-3.5">
                      <p className="text-sm font-medium text-[#1a1a2e]">{t.title}</p>
                      <p className="text-xs text-zinc-400 mt-0.5 line-clamp-1">{t.description}</p>
                    </td>
                    <td className="px-6 py-3.5">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${priorityColor[t.priority] || "bg-zinc-100 text-zinc-600"}`}>{t.priority}</span>
                    </td>
                    <td className="px-6 py-3.5 text-sm text-zinc-600">{t.estimatedHours || "—"}h</td>
                    <td className="px-6 py-3.5 text-sm text-zinc-500">{t.assignee || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-zinc-400 text-sm text-center py-8">Chưa có tasks</p>
          )}
        </div>
      )}

      {tab === "report" && (
        <div className="bg-white rounded-xl border border-zinc-200/80 p-6">
          {project.aiReport ? (
            <div className="text-sm text-zinc-700 leading-[1.8] whitespace-pre-line">{project.aiReport}</div>
          ) : (
            <p className="text-zinc-400 text-sm text-center py-8">Chưa có báo cáo</p>
          )}
        </div>
      )}
    </div>
  );
}
