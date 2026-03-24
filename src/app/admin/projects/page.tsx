"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import adminService from "@/services/admin-service";

interface AdminProject {
  id: number;
  name: string;
  description: string | null;
  companyName: string;
  companySize: string | null;
  industry: string | null;
  status: string;
  aiStatus: string;
  estimatedPrice: string | null;
  suggestedWorkflow: string | null;
  suggestedTeamSize: string | null;
  duration: string | null;
  createdAt: string;
  createdById: number;
  tasks: { id: number }[];
}

export default function AdminProjectsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterAi, setFilterAi] = useState("all");

  useEffect(() => {
    adminService.getProjects().then((d) => setProjects(d as AdminProject[])).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Xóa dự án "${name}"? Tất cả tasks và dữ liệu liên quan sẽ bị xóa.`)) return;
    await adminService.deleteProject(id);
    setProjects((p) => p.filter((pr) => pr.id !== id));
  };

  const filtered = projects.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.companyName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || p.status === filterStatus;
    const matchAi = filterAi === "all" || p.aiStatus === filterAi;
    return matchSearch && matchStatus && matchAi;
  });

  if (loading) {
    return <div className="flex justify-center py-20"><span className="material-symbols-outlined animate-spin text-3xl text-zinc-300">progress_activity</span></div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1a1a2e]">Quản lý dự án</h1>
        <p className="text-sm text-zinc-500 mt-1">{projects.length} dự án</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 text-xl">search</span>
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full h-11 pl-11 pr-4 bg-white border border-zinc-200/80 rounded-xl text-sm placeholder:text-zinc-400 outline-none focus:border-zinc-400"
            placeholder="Tìm theo tên hoặc công ty..." />
        </div>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
          className="h-11 px-4 bg-white border border-zinc-200/80 rounded-xl text-sm text-zinc-600 outline-none focus:border-zinc-400">
          <option value="all">Tất cả trạng thái</option>
          <option value="draft">Draft</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <select value={filterAi} onChange={(e) => setFilterAi(e.target.value)}
          className="h-11 px-4 bg-white border border-zinc-200/80 rounded-xl text-sm text-zinc-600 outline-none focus:border-zinc-400">
          <option value="all">Tất cả AI</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="done">Done</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-zinc-200/80 overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="bg-zinc-50 border-b border-zinc-200">
              <th className="text-left px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Dự án</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Trạng thái</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">AI</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Tasks</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Giá dự kiến</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Ngày tạo</th>
              <th className="text-right px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-50">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-zinc-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="cursor-pointer" onClick={() => router.push(`/admin/projects/${p.id}`)}>
                    <p className="text-sm font-medium text-[#1a1a2e] hover:text-blue-600 transition-colors">{p.name}</p>
                    <p className="text-[11px] text-zinc-400">{p.companyName}{p.industry ? ` · ${p.industry}` : ""}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold capitalize ${
                    p.status === "completed" ? "bg-emerald-100 text-emerald-700" :
                    p.status === "in_progress" ? "bg-blue-100 text-blue-700" :
                    "bg-zinc-100 text-zinc-600"
                  }`}>{p.status.replace("_", " ")}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                    p.aiStatus === "done" ? "bg-emerald-100 text-emerald-700" :
                    p.aiStatus === "failed" ? "bg-red-100 text-red-700" :
                    p.aiStatus === "processing" ? "bg-blue-100 text-blue-700" :
                    "bg-zinc-100 text-zinc-600"
                  }`}>
                    {p.aiStatus === "processing" && <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />}
                    {p.aiStatus}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-zinc-600 font-medium">{p.tasks?.length || 0}</span>
                </td>
                <td className="px-6 py-4">
                  {p.estimatedPrice ? (
                    <span className="text-sm text-emerald-600 font-medium">{p.estimatedPrice}</span>
                  ) : (
                    <span className="text-sm text-zinc-300">—</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-zinc-500">{new Date(p.createdAt).toLocaleDateString("vi-VN")}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center gap-1 justify-end">
                    <button onClick={() => router.push(`/admin/projects/${p.id}`)}
                      className="w-8 h-8 rounded-lg hover:bg-blue-50 flex items-center justify-center transition-colors">
                      <span className="material-symbols-outlined text-lg text-blue-500">visibility</span>
                    </button>
                    <button onClick={() => handleDelete(p.id, p.name)}
                      className="w-8 h-8 rounded-lg hover:bg-red-50 flex items-center justify-center transition-colors">
                      <span className="material-symbols-outlined text-lg text-red-400">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-zinc-400">Không tìm thấy dự án</div>
        )}
      </div>
    </div>
  );
}
