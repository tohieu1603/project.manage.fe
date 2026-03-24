"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import authService, { type User } from "@/services/auth-service";

const navItems = [
  { href: "/admin", label: "Tổng quan", icon: "dashboard" },
  { href: "/admin/users", label: "Người dùng", icon: "group" },
  { href: "/admin/projects", label: "Dự án", icon: "folder_open" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [ok, setOk] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const u = authService.getUser();
    if (!u) { router.push("/login"); return; }
    if (u.role !== "admin") { router.push("/"); return; }
    setUser(u);
    setOk(true);
  }, [router]);

  if (!ok) return null;

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex" style={{ paddingTop: 0 }}>
      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-screen bg-[#1a1a2e] text-white z-[100] flex flex-col transition-all duration-300 ${collapsed ? "w-[68px]" : "w-[250px]"}`}>
        {/* Logo */}
        <div className="h-[64px] flex items-center justify-between px-4 border-b border-white/10">
          {!collapsed && <span className="text-[15px] font-bold tracking-tight">Admin Panel</span>}
          <button onClick={() => setCollapsed(!collapsed)} className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors">
            <span className="material-symbols-outlined text-[20px] text-white/60">{collapsed ? "menu" : "menu_open"}</span>
          </button>
        </div>

        {/* User info */}
        {!collapsed && user && (
          <div className="px-4 py-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{user.name}</p>
                <p className="text-[11px] text-white/40 truncate">{user.email}</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <button key={item.href} onClick={() => router.push(item.href)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] transition-all ${
                  active
                    ? "bg-white/15 text-white font-medium"
                    : "text-white/50 hover:bg-white/8 hover:text-white/80"
                }`}>
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="px-3 pb-4 space-y-1">
          <button onClick={() => router.push("/")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] text-white/50 hover:bg-white/8 hover:text-white/80 transition-all">
            <span className="material-symbols-outlined text-[20px]">home</span>
            {!collapsed && <span>Về trang chính</span>}
          </button>
          <button onClick={() => authService.logout()}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] text-red-400/70 hover:bg-red-500/10 hover:text-red-400 transition-all">
            <span className="material-symbols-outlined text-[20px]">logout</span>
            {!collapsed && <span>Đăng xuất</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className={`flex-1 transition-all duration-300 ${collapsed ? "ml-[68px]" : "ml-[250px]"}`}>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
