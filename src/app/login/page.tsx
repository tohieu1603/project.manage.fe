"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import authService from "@/services/auth-service";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const user = await authService.login({ email, password });
      if (user) {
        router.push("/create");
      }
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string; error?: string } } };
      const msg = axiosErr?.response?.data?.message
        || axiosErr?.response?.data?.error
        || "Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ paddingTop: 120 }}>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-black tracking-tighter text-[#171c22] font-headline">PRECISION</h1>
          <p className="text-[#424753] text-sm mt-2">Đăng nhập vào Atelier của bạn</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="bg-white p-10 rounded-xl shadow-sm">
          {error && (
            <div className="mb-6 p-4 bg-[#ffdad6] text-[#93000a] text-sm rounded-lg flex items-center gap-3">
              <span className="material-symbols-outlined text-lg">error</span>
              {error}
            </div>
          )}

          <div className="space-y-6">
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
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-[#424753] uppercase tracking-wider block">Mật khẩu</label>
                <a href="#" className="text-[10px] text-[#0051ae] font-bold uppercase tracking-wider hover:opacity-80">Quên mật khẩu?</a>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#e4e8f0] border-none rounded px-4 py-3 focus:ring-2 focus:ring-[#0051ae]/20 text-sm placeholder:text-slate-400 outline-none"
                placeholder="••••••••"
                required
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
                  Đang đăng nhập...
                </>
              ) : (
                "Đăng nhập"
              )}
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-[1px] bg-[#e4e8f0]" />
            <span className="text-[10px] text-[#727785] uppercase tracking-widest font-bold">Hoặc</span>
            <div className="flex-1 h-[1px] bg-[#e4e8f0]" />
          </div>

          {/* Social */}
          <div className="space-y-3">
            <button type="button" className="w-full flex items-center justify-center gap-3 py-3 border border-[#c2c6d6] rounded-md text-sm font-medium hover:bg-[#f0f4fc] transition-colors">
              <span className="material-symbols-outlined text-lg">mail</span>
              Tiếp tục với Google
            </button>
            <button type="button" className="w-full flex items-center justify-center gap-3 py-3 border border-[#c2c6d6] rounded-md text-sm font-medium hover:bg-[#f0f4fc] transition-colors">
              <span className="material-symbols-outlined text-lg">code</span>
              Tiếp tục với GitHub
            </button>
          </div>
        </form>

        {/* Register link */}
        <p className="text-center mt-8 text-sm text-[#424753]">
          Chưa có tài khoản?{" "}
          <a href="/register" className="text-[#0051ae] font-bold hover:opacity-80">Đăng ký ngay</a>
        </p>

        {/* Dev hint */}
        <div className="mt-6 p-4 bg-[#f0f4fc] rounded-lg text-center">
          <p className="text-[10px] text-[#727785]">
            <strong>Dev:</strong> duc@test.com / 12345678
          </p>
        </div>
      </div>
    </div>
  );
}
