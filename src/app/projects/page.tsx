"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, FolderOpen, Loader2, Clock, ListChecks } from "lucide-react";
import authService from "@/services/auth-service";
import projectService, { type Project } from "@/services/project-service";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "success" | "warning" | "info" }> = {
  draft: { label: "Nháp", variant: "secondary" },
  in_progress: { label: "Đang thực hiện", variant: "info" },
  completed: { label: "Hoàn thành", variant: "success" },
  cancelled: { label: "Đã hủy", variant: "warning" },
};

const aiStatusMap: Record<string, { label: string; variant: "default" | "secondary" | "success" | "warning" | "info" }> = {
  pending: { label: "Chờ phân tích", variant: "secondary" },
  processing: { label: "Đang phân tích", variant: "info" },
  done: { label: "Đã phân tích", variant: "success" },
  failed: { label: "Lỗi", variant: "warning" },
};

export default function ProjectsPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authService.isAuthenticated()) { router.push("/login"); return; }
    setChecking(false);
    projectService.getAll().then(setProjects).finally(() => setLoading(false));
  }, [router]);

  if (checking) {
    return <main style={{ paddingTop: 120 }} className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-zinc-400" /></main>;
  }

  return (
    <main style={{ paddingTop: 120 }} className="pb-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8 pt-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Dự án của tôi</h1>
            <p className="text-sm text-zinc-500 mt-1">{projects.length} dự án</p>
          </div>
          <Button onClick={() => router.push("/create")}><Plus className="h-4 w-4" /> Tạo dự án</Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-zinc-400" /></div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20">
            <FolderOpen className="h-12 w-12 text-zinc-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-zinc-900 mb-1">Chưa có dự án</h3>
            <p className="text-sm text-zinc-500 mb-6">Tạo dự án đầu tiên để bắt đầu.</p>
            <Button onClick={() => router.push("/create")}><Plus className="h-4 w-4" /> Tạo dự án mới</Button>
          </div>
        ) : (
          <div className="space-y-3">
            {projects.map((p) => {
              const status = statusMap[p.status] || statusMap.draft;
              const ai = aiStatusMap[p.aiStatus] || aiStatusMap.pending;
              return (
                <Card key={p.id} className="cursor-pointer hover:border-zinc-300 transition-colors" onClick={() => router.push(`/projects/${p.id}`)}>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-zinc-900 truncate">{p.name}</h3>
                          <Badge variant={status.variant}>{status.label}</Badge>
                          {p.aiStatus !== "done" && <Badge variant={ai.variant}>{ai.label}</Badge>}
                        </div>
                        <p className="text-sm text-zinc-500">
                          {p.companyName}{p.industry ? ` · ${p.industry}` : ""}
                        </p>
                      </div>
                      <span className="text-xs text-zinc-400 whitespace-nowrap">{new Date(p.createdAt).toLocaleDateString("vi-VN")}</span>
                    </div>

                    {(p.tasks?.length > 0 || p.duration || p.estimatedPrice) && (
                      <div className="flex items-center gap-4 mt-3 text-xs text-zinc-500">
                        {p.tasks?.length > 0 && (
                          <span className="flex items-center gap-1"><ListChecks className="h-3.5 w-3.5" /> {p.tasks.length} tasks</span>
                        )}
                        {p.duration && (
                          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {p.duration}</span>
                        )}
                        {p.estimatedPrice && (
                          <span className="font-medium text-emerald-600">{p.estimatedPrice}</span>
                        )}
                      </div>
                    )}

                    {p.description && (
                      <p className="text-xs text-zinc-400 mt-2 line-clamp-1">{p.description}</p>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
