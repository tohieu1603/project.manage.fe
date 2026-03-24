"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import authService from "@/services/auth-service";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await authService.register({ name, email, password });
      router.push("/create");
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string; error?: string } } };
      const msg = axiosErr?.response?.data?.message
        || axiosErr?.response?.data?.error
        || "Đăng ký thất bại. Vui lòng thử lại.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ paddingTop: 120 }}>
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-black tracking-tighter text-[#171c22] font-headline">PRECISION</h1>
          <p className="text-[#424753] text-sm mt-2">Tạo tài khoản Atelier mới</p>
        </div>

        <form onSubmit={handleRegister} className="bg-white p-10 rounded-xl shadow-sm">
          {error && (
            <div className="mb-6 p-4 bg-[#ffdad6] text-[#93000a] text-sm rounded-lg flex items-center gap-3">
              <span className="material-symbols-outlined text-lg">error</span>
              {error}
            </div>
          )}

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#424753] uppercase tracking-wider block">Họ và tên</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#e4e8f0] border-none rounded px-4 py-3 focus:ring-2 focus:ring-[#0051ae]/20 text-sm placeholder:text-slate-400 outline-none"
                placeholder="Nguyễn Văn A"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#424753] uppercase tracking-wider block">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#e4e8f0] border-none rounded px-4 py-3 focus:ring-2 focus:ring-[#0051ae]/20 text-sm placeholder:text-slate-400 outline-none"
                placeholder="name@company.com"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#424753] uppercase tracking-wider block">Mật khẩu</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#e4e8f0] border-none rounded px-4 py-3 focus:ring-2 focus:ring-[#0051ae]/20 text-sm placeholder:text-slate-400 outline-none"
                placeholder="Tối thiểu 8 ký tự"
                required
                minLength={8}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-gradient text-white py-4 rounded-md font-bold text-sm tracking-wide hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>
                  Đang tạo tài khoản...
                </>
              ) : (
                "Tạo tài khoản"
              )}
            </button>
          </div>

          <p className="text-[10px] text-[#727785] text-center mt-6 leading-relaxed">
            Bằng việc đăng ký, bạn đồng ý với{" "}
            <a href="#" className="text-[#0051ae] font-bold">Điều khoản dịch vụ</a> và{" "}
            <a href="#" className="text-[#0051ae] font-bold">Chính sách bảo mật</a>.
          </p>
        </form>

        <p className="text-center mt-8 text-sm text-[#424753]">
          Đã có tài khoản?{" "}
          <a href="/login" className="text-[#0051ae] font-bold hover:opacity-80">Đăng nhập</a>
        </p>
      </div>
    </div>
  );
}
