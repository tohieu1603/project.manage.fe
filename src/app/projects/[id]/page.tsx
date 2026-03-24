"use client";
import { useState, useEffect, useCallback, useRef, use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, RefreshCw, CreditCard, Clock, Users, Workflow, DollarSign, ListChecks, FileText, BarChart3, ChevronRight } from "lucide-react";
import authService from "@/services/auth-service";
import projectService, { type Project } from "@/services/project-service";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"plan" | "tasks" | "report">("plan");
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const loadProject = useCallback(async () => {
    try {
      const data = await projectService.getById(parseInt(id, 10));
      setProject(data);
      if (data.aiStatus === "done" || data.aiStatus === "failed") {
        if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
      }
    } catch {
      setError("Không tìm thấy dự án.");
      if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
    } finally { setLoading(false); }
  }, [id]);

  useEffect(() => {
    if (!authService.isAuthenticated()) { router.push("/login"); return; }
    setChecking(false);
    loadProject();
  }, [router, loadProject]);

  useEffect(() => {
    if (project && (project.aiStatus === "pending" || project.aiStatus === "processing") && !pollRef.current) {
      pollRef.current = setInterval(() => loadProject(), 3000);
    }
    return () => { if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; } };
  }, [project, loadProject]);

  const handleRetry = async () => {
    if (!project) return;
    await projectService.retryAi(project.id);
    setProject({ ...project, aiStatus: "processing" });
  };

  if (checking || loading) {
    return <main style={{ paddingTop: 120 }} className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-zinc-300" /></main>;
  }

  if (error || !project) {
    return (
      <main style={{ paddingTop: 120 }} className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-zinc-500">{error || "Dự án không tồn tại"}</p>
        <Button variant="outline" onClick={() => router.push("/projects")}>Về danh sách</Button>
      </main>
    );
  }

  const aiPending = project.aiStatus === "pending" || project.aiStatus === "processing";
  const aiFailed = project.aiStatus === "failed";

  const tabs = [
    { key: "plan" as const, label: "Kế hoạch", icon: FileText },
    { key: "tasks" as const, label: `Tasks (${project.tasks?.length || 0})`, icon: ListChecks },
    { key: "report" as const, label: "Báo cáo", icon: BarChart3 },
  ];

  const stats = [
    project.estimatedPrice && { icon: DollarSign, label: "Giá dự kiến", value: project.estimatedPrice, color: "text-emerald-600", bg: "bg-emerald-50" },
    project.suggestedWorkflow && { icon: Workflow, label: "Quy trình", value: project.suggestedWorkflow, color: "text-blue-600", bg: "bg-blue-50" },
    project.suggestedTeamSize && { icon: Users, label: "Team size", value: project.suggestedTeamSize, color: "text-violet-600", bg: "bg-violet-50" },
    project.duration && { icon: Clock, label: "Timeline", value: project.duration, color: "text-amber-600", bg: "bg-amber-50" },
  ].filter(Boolean) as { icon: typeof DollarSign; label: string; value: string; color: string; bg: string }[];

  const priorityColor: Record<string, string> = {
    critical: "bg-red-500",
    high: "bg-orange-400",
    medium: "bg-blue-400",
    low: "bg-zinc-300",
  };

  return (
    <main style={{ paddingTop: 120 }} className="pb-24 bg-[#fafafa] min-h-screen">
      <div className="max-w-5xl mx-auto px-6 pt-10">

        {/* Top nav */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <button onClick={() => router.push("/projects")} className="hover:text-zinc-600 transition-colors">Dự án</button>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-zinc-600 font-medium truncate max-w-[200px]">{project.name}</span>
          </div>
          <Button onClick={() => alert("Tính năng thanh toán đang phát triển")} className="h-10">
            <CreditCard className="h-4 w-4" /> Thanh toán
          </Button>
        </div>

        {/* Hero header */}
        <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden mb-8">
          <div className="p-8 pb-6">
            <div className="flex items-start justify-between mb-1">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Badge variant="secondary" className="capitalize text-xs">{project.status.replace("_", " ")}</Badge>
                  {aiPending && <Badge variant="info" className="text-xs">AI đang phân tích</Badge>}
                  {aiFailed && <Badge variant="warning" className="text-xs">AI gặp lỗi</Badge>}
                </div>
                <h1 className="text-2xl font-bold text-zinc-900 mb-1">{project.name}</h1>
                <p className="text-[15px] text-zinc-500">
                  {project.companyName}
                  {project.companySize && ` · ${project.companySize}`}
                  {project.industry && ` · ${project.industry}`}
                </p>
              </div>
              {project.tasks?.length > 0 && (
                <div className="text-right">
                  <p className="text-3xl font-bold text-zinc-900">{project.tasks.length}</p>
                  <p className="text-xs text-zinc-400 uppercase tracking-wider">Tasks</p>
                </div>
              )}
            </div>

            {project.description && (
              <p className="text-sm text-zinc-500 leading-relaxed mt-4 pt-4 border-t border-zinc-100">{project.description}</p>
            )}
          </div>

          {/* Stats bar */}
          {stats.length > 0 && (
            <div className="border-t border-zinc-100 bg-zinc-50/50 px-8 py-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-lg ${stat.bg} flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`h-4 w-4 ${stat.color}`} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] text-zinc-400 uppercase tracking-wider">{stat.label}</p>
                        <p className="text-sm font-semibold text-zinc-900 truncate">{stat.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* AI Processing state */}
        {aiPending && (
          <div className="bg-white rounded-2xl border border-zinc-200 p-10 mb-8 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-50 mb-4">
              <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
            </div>
            <h3 className="text-lg font-semibold text-zinc-900 mb-2">Đang phân tích dự án</h3>
            <p className="text-sm text-zinc-500 max-w-md mx-auto">AI đang tạo kế hoạch, phân chia tasks và ước tính chi phí. Trang sẽ tự động cập nhật khi hoàn tất.</p>
          </div>
        )}

        {aiFailed && (
          <div className="bg-white rounded-2xl border border-red-200 p-8 mb-8 text-center">
            <p className="text-sm text-red-600 mb-4">AI gặp lỗi khi phân tích dự án.</p>
            <Button variant="outline" onClick={handleRetry}><RefreshCw className="h-4 w-4" /> Thử lại</Button>
          </div>
        )}

        {/* Content tabs */}
        {project.aiStatus === "done" && (
          <>
            <div className="flex gap-1 mb-6 bg-white rounded-xl border border-zinc-200 p-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      activeTab === tab.key
                        ? "bg-zinc-900 text-white shadow-sm"
                        : "text-zinc-500 hover:text-zinc-700 hover:bg-zinc-50"
                    }`}>
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Plan tab */}
            {activeTab === "plan" && project.aiProjectPlan && (
              <div className="bg-white rounded-2xl border border-zinc-200 p-8">
                <div className="prose prose-zinc prose-sm max-w-none">
                  <div className="text-[15px] text-zinc-700 leading-[1.8] whitespace-pre-line">{project.aiProjectPlan}</div>
                </div>
              </div>
            )}

            {/* Tasks tab */}
            {activeTab === "tasks" && project.tasks && project.tasks.length > 0 && (
              <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
                {project.tasks.map((task, i) => (
                  <div key={task.id} className={`px-6 py-5 flex gap-4 ${i > 0 ? "border-t border-zinc-100" : ""} hover:bg-zinc-50/50 transition-colors`}>
                    {/* Priority dot + index */}
                    <div className="flex flex-col items-center gap-1.5 pt-0.5">
                      <div className={`w-2.5 h-2.5 rounded-full ${priorityColor[task.priority] || "bg-zinc-300"}`} />
                      <span className="text-[11px] text-zinc-400 font-mono">{i + 1}</span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[15px] font-medium text-zinc-900 mb-1">{task.title}</h4>
                      <p className="text-sm text-zinc-500 leading-relaxed mb-2">{task.description}</p>
                      <div className="flex items-center gap-3 text-xs text-zinc-400">
                        {task.estimatedHours > 0 && (
                          <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {task.estimatedHours}h</span>
                        )}
                        {task.assignee && (
                          <span className="inline-flex items-center gap-1"><Users className="h-3 w-3" /> {task.assignee}</span>
                        )}
                        <Badge variant={
                          task.priority === "critical" ? "destructive" :
                          task.priority === "high" ? "warning" :
                          task.priority === "medium" ? "info" : "secondary"
                        } className="text-[10px] ml-auto">{task.priority}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Report tab */}
            {activeTab === "report" && project.aiReport && (
              <div className="bg-white rounded-2xl border border-zinc-200 p-8">
                <div className="prose prose-zinc prose-sm max-w-none">
                  <div className="text-[15px] text-zinc-700 leading-[1.8] whitespace-pre-line">{project.aiReport}</div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
