"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowLeft, Loader2 } from "lucide-react";
import authService from "@/services/auth-service";
import projectService from "@/services/project-service";
import { Button } from "@/components/ui/button";

export default function CreatePage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!authService.isAuthenticated()) router.push("/login");
    else setChecking(false);
  }, [router]);

  const [companyName, setCompanyName] = useState("");
  const [companySize, setCompanySize] = useState("1 - 10 nhân viên");
  const [industry, setIndustry] = useState("");
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [platform, setPlatform] = useState("");
  const [requirements, setRequirements] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!companyName.trim() || !projectName.trim()) {
      setError("Vui lòng điền tên công ty và tên dự án.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const project = await projectService.create({
        companyName: companyName.trim(),
        companySize,
        industry: industry.trim() || undefined,
        projectName: projectName.trim(),
        description: description.trim() || undefined,
        duration: duration.trim() || undefined,
        platform: platform.trim() || undefined,
        requirements: requirements.trim() || undefined,
      });
      router.push(`/projects/${project.id}`);
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setError(msg || "Có lỗi xảy ra. Vui lòng thử lại.");
      setSubmitting(false);
    }
  };

  const inputClass = "w-full h-12 px-4 rounded-lg border border-zinc-200 bg-white text-[15px] text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100";
  const selectClass = "w-full h-12 px-4 rounded-lg border border-zinc-200 bg-white text-[15px] text-zinc-900 outline-none transition-all focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 appearance-none";
  const textareaClass = "w-full px-4 py-3 rounded-lg border border-zinc-200 bg-white text-[15px] text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 resize-none";
  const labelClass = "block text-[13px] font-medium text-zinc-600 mb-1.5";

  if (checking) {
    return <main style={{ paddingTop: 120 }} className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-zinc-300" /></main>;
  }

  return (
    <main style={{ paddingTop: 120 }} className="pb-24 bg-[#fafafa] min-h-screen">
      <div className="max-w-5xl mx-auto px-6 pt-10">
        <button onClick={() => router.push("/")} className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-600 transition-colors mb-6">
          <ArrowLeft className="h-4 w-4" /> Quay lại
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Tạo dự án mới</h1>
          <p className="text-base text-zinc-500 mt-2">Điền thông tin cơ bản, AI sẽ phân tích và tạo kế hoạch kèm báo giá dự kiến.</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 mb-8 text-sm text-red-600">{error}</div>
        )}

        <div className="space-y-8">
          {/* Company section */}
          <section>
            <h2 className="text-lg font-semibold text-zinc-800 mb-5">Thông tin doanh nghiệp</h2>
            <div className="bg-white rounded-xl border border-zinc-200 p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Tên công ty <span className="text-red-400">*</span></label>
                  <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} className={inputClass} placeholder="Công ty ABC" />
                </div>
                <div>
                  <label className={labelClass}>Quy mô</label>
                  <select value={companySize} onChange={(e) => setCompanySize(e.target.value)} className={selectClass}>
                    <option>1 - 10 nhân viên</option>
                    <option>11 - 50 nhân viên</option>
                    <option>51 - 200 nhân viên</option>
                    <option>Trên 200 nhân viên</option>
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>Lĩnh vực</label>
                <input value={industry} onChange={(e) => setIndustry(e.target.value)} className={inputClass} placeholder="Thương mại điện tử, Giáo dục, Logistics..." />
              </div>
            </div>
          </section>

          {/* Project section */}
          <section>
            <h2 className="text-lg font-semibold text-zinc-800 mb-5">Chi tiết dự án</h2>
            <div className="bg-white rounded-xl border border-zinc-200 p-6 space-y-5">
              <div>
                <label className={labelClass}>Tên dự án <span className="text-red-400">*</span></label>
                <input value={projectName} onChange={(e) => setProjectName(e.target.value)} className={inputClass} placeholder="Hệ thống quản lý kho hàng" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Thời gian dự kiến</label>
                  <input value={duration} onChange={(e) => setDuration(e.target.value)} className={inputClass} placeholder="3 tháng" />
                </div>
                <div>
                  <label className={labelClass}>Nền tảng</label>
                  <input value={platform} onChange={(e) => setPlatform(e.target.value)} className={inputClass} placeholder="Web, Mobile, Cross-platform" />
                </div>
              </div>
              <div>
                <label className={labelClass}>Mô tả dự án</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} className={textareaClass}
                  placeholder="Mô tả vấn đề bạn đang gặp phải và giải pháp mong muốn..." rows={5} />
              </div>
              <div>
                <label className={labelClass}>Yêu cầu bổ sung</label>
                <textarea value={requirements} onChange={(e) => setRequirements(e.target.value)} className={textareaClass}
                  placeholder="Tích hợp thanh toán, hỗ trợ đa ngôn ngữ, yêu cầu bảo mật..." rows={3} />
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2 pb-4">
            <Button variant="outline" size="lg" onClick={() => router.push("/")} disabled={submitting} className="h-12 px-6 text-[15px]">
              Hủy
            </Button>
            <Button size="lg" onClick={handleSubmit} disabled={submitting} className="h-12 px-8 text-[15px]">
              {submitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Đang tạo...</> : <><Sparkles className="h-4 w-4" /> Tạo dự án</>}
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
