"use client";
import { useState, useEffect, useRef } from "react";
import authService, { type User } from "@/services/auth-service";

const links = [
  { label: "Trang chủ", href: "/", hasDropdown: false },
  { label: "Dự án", href: "/projects", hasDropdown: false },
  { label: "FAQ", href: "/faq", hasDropdown: false },
  { label: "Liên hệ", href: "/contact", hasDropdown: false },
  { label: "Tạo dự án", href: "/create", hasDropdown: false },
];

const topBarMessages = [
  { text: "Miễn phí tư vấn cho dự án đầu tiên", link: true },
  { text: "Ưu đãi 20% cho startup & SME đến hết Q2/2026", link: false },
  { text: "Biến ý tưởng thành sản phẩm số chỉ từ 8 tuần.", link: false },
];

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => { setUser(authService.getUser()); }, []);

  useEffect(() => {
    const handleScroll = () => {
      const st = window.scrollY;
      setScrolled(st > 100);
      if (Math.abs(st - lastScrollY.current) < 5) return;
      setHidden(st > lastScrollY.current && st > 80);
      lastScrollY.current = st;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setMsgIndex((prev) => (prev + 1) % topBarMessages.length);
        setFade(true);
      }, 300);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* ===== TOPBAR + HEADER wrapped in one continuous block ===== */}
      <div className="topbar-header-wrapper">
        {/* TOP BAR */}
        <div className="topbar-inner">
          <div className="px-[15px] lg:px-[40px]">
            <div className="grid grid-cols-3 gap-8 items-center max-w-[1920px] mx-auto" style={{ padding: "10px 0" }}>
              {/* Left: Social icons */}
              <ul className="hidden md:flex items-center gap-2.5" style={{ margin: 0, padding: 0, listStyle: "none" }}>
                {[
                  { icon: <FbIcon />, label: "Facebook" },
                  { icon: <XIcon />, label: "X" },
                  { icon: <IgIcon />, label: "Instagram" },
                  { icon: <TiktokIcon />, label: "TikTok" },
                  { icon: <PinterestIcon />, label: "Pinterest" },
                ].map((s, i) => (
                  <li key={i}>
                    <a href="#" aria-label={s.label}
                      className="w-7 h-7 rounded-full border border-[#e8e8e8] flex items-center justify-center text-[#555] hover:text-[#171c22] hover:border-[#171c22] transition-colors">
                      {s.icon}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Center: Rotating text */}
              <div className="text-center overflow-hidden col-span-3 md:col-span-1">
                <p className={`text-sm font-medium text-[#171c22] transition-opacity duration-300 ${fade ? "opacity-100" : "opacity-0"}`} style={{ margin: 0 }}>
                  {topBarMessages[msgIndex].text}
                  {topBarMessages[msgIndex].link && (
                    <> <a href="#" className="ml-2 text-[#d32f2f] font-semibold hover:opacity-70">Tư vấn ngay <span style={{ fontSize: 12 }}>↗</span></a></>
                  )}
                </p>
              </div>

              {/* Right: Currency + Language */}
              <div className="hidden md:flex items-center justify-end gap-3">
                <div className="flex items-center gap-1.5 text-sm text-[#171c22] cursor-pointer hover:opacity-70">
                  <span className="text-base">🇺🇸</span>
                  <span className="font-medium">USD</span>
                  <Chevron />
                </div>
                <div className="flex items-center gap-1.5 text-sm text-[#171c22] cursor-pointer hover:opacity-70">
                  <span className="font-medium">English</span>
                  <Chevron />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 1px divider line — real element, no border tricks */}
        <div className="topbar-line" />

        {/* HEADER NAV */}
        <header
          className={`transition-all duration-300 ${scrolled ? "header-scrolled" : "header-absolute"}`}
          style={scrolled ? { top: hidden ? "-80px" : "0" } : undefined}
        >
          <div className="px-[15px] lg:px-[40px]">
            <div className="wrapper-header flex items-center justify-between">
              {/* Mobile hamburger */}
              <div className="lg:hidden flex-shrink-0">
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Menu">
                  <svg width="24" height="16" viewBox="0 0 24 16" fill="none">
                    <path d="M2 2.29h14.86c.3 0 .59-.12.8-.33a1.14 1.14 0 000-1.62 1.14 1.14 0 00-.8-.34H2c-.3 0-.6.12-.81.34a1.14 1.14 0 000 1.62c.21.21.5.33.81.33zM.86 8c0-.3.12-.59.33-.81.22-.21.5-.33.81-.33h20.57c.3 0 .6.12.81.33.21.22.33.5.33.81 0 .3-.12.59-.33.81-.22.21-.5.33-.81.33H2c-.3 0-.6-.12-.81-.33A1.14 1.14 0 01.86 8zm0 6.86c0-.3.12-.6.33-.81.22-.21.5-.33.81-.33h10.29c.3 0 .59.12.8.33.22.22.34.5.34.81 0 .3-.12.59-.33.81-.22.21-.5.33-.81.33H2c-.3 0-.6-.12-.81-.33a1.14 1.14 0 01-.33-.81z" fill="currentColor"/>
                  </svg>
                </button>
              </div>

              {/* Logo */}
              <div className="flex-shrink-0">
                <a href="/" className="logo-header">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/img/logo.svg" alt="logo" style={{ width: 110 }} />
                </a>
              </div>

              {/* Center nav — Ecomus: 16px font, gap 22px, underline hover */}
              <nav className="hidden lg:block flex-1">
                <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 22 }}>
                  {links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="nav-link-item">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Right icons */}
              <div className="flex-shrink-0" style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <a href="#" className="nav-icon-item"><SearchIcon /></a>
                {user ? (
                  <div className="relative">
                    <button onClick={() => setMenuOpen(!menuOpen)} className="nav-icon-item flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#171c22] text-white flex items-center justify-center text-xs font-bold">
                        {user.name?.charAt(0).toUpperCase() || "U"}
                      </div>
                      <span className="hidden xl:block text-sm font-medium">{user.name}</span>
                    </button>
                    {menuOpen && (
                      <div className="absolute right-0 top-12 w-56 bg-white rounded-xl shadow-xl border border-[#e8e8e8] py-2 z-50">
                        <div className="px-4 py-3 border-b border-[#eaeef6]">
                          <p className="text-sm font-bold text-[#171c22]" style={{ margin: 0 }}>{user.name}</p>
                          <p className="text-xs text-[#727785]" style={{ margin: 0 }}>{user.email}</p>
                        </div>
                        <a href="/projects" className="flex items-center gap-3 px-4 py-3 text-sm text-[#424753] hover:bg-[#f5f5f5]">
                          <span className="material-symbols-outlined text-lg">folder_open</span>Dự án của tôi
                        </a>
                        <a href="/create" className="flex items-center gap-3 px-4 py-3 text-sm text-[#424753] hover:bg-[#f5f5f5]">
                          <span className="material-symbols-outlined text-lg">add_circle</span>Tạo dự án mới
                        </a>
                        <a href="/chat" className="flex items-center gap-3 px-4 py-3 text-sm text-[#424753] hover:bg-[#f5f5f5]">
                          <span className="material-symbols-outlined text-lg">chat</span>Chat với AI
                        </a>
                        {user.role === "admin" && (
                          <a href="/admin" className="flex items-center gap-3 px-4 py-3 text-sm text-[#424753] hover:bg-[#f5f5f5] border-b border-[#eaeef6]">
                            <span className="material-symbols-outlined text-lg">admin_panel_settings</span>Admin Panel
                          </a>
                        )}
                        {user.role !== "admin" && <div className="border-b border-[#eaeef6]" />}
                        <button onClick={() => authService.logout()} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#ba1a1a] hover:bg-[#ffdad6]/30">
                          <span className="material-symbols-outlined text-lg">logout</span>Đăng xuất
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <a href="/login" className="nav-icon-item"><PersonIcon /></a>
                )}
              </div>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[999] bg-white lg:hidden">
          <div className="flex justify-between items-center px-4 py-4 border-b border-[#e8e8e8]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <a href="/"><img src="/img/logo.svg" alt="logo" style={{ width: 110 }} /></a>
            <button onClick={() => setMobileMenuOpen(false)}>
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          <ul className="p-6 space-y-6">
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-lg font-medium text-[#171c22]" onClick={() => setMobileMenuOpen(false)}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

/* Shared chevron */
function Chevron() { return <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>; }

/* Icons */
function SearchIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>; }
function PersonIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>; }
function FbIcon() { return <svg width="7" height="12" viewBox="0 0 7 12" fill="currentColor"><path d="M4.5 4V3c0-.6.4-1 1-1H6V0H4.5C3.1 0 2 1.1 2 2.5V4H0v2h2v6h2.5V6H6L6.5 4H4.5z"/></svg>; }
function XIcon() { return <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>; }
function IgIcon() { return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>; }
function TiktokIcon() { return <svg width="10" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.52a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48v-7.15a8.16 8.16 0 005.58 2.2V11.2a4.85 4.85 0 01-2.72-.83V6.69h2.72z"/></svg>; }
function PinterestIcon() { return <svg width="10" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0a12 12 0 00-4.37 23.17c-.1-.94-.2-2.4.04-3.44l1.4-5.96s-.37-.72-.37-1.78c0-1.66.97-2.9 2.17-2.9 1.02 0 1.52.77 1.52 1.7 0 1.03-.66 2.58-1 4.01-.28 1.2.6 2.17 1.78 2.17 2.14 0 3.78-2.26 3.78-5.52 0-2.88-2.07-4.9-5.03-4.9-3.42 0-5.44 2.57-5.44 5.23 0 1.03.4 2.14.9 2.74.1.12.11.22.08.34l-.34 1.36c-.05.22-.18.27-.4.16-1.5-.7-2.43-2.88-2.43-4.64 0-3.78 2.74-7.25 7.92-7.25 4.16 0 7.39 2.97 7.39 6.93 0 4.14-2.6 7.46-6.22 7.46-1.22 0-2.36-.63-2.75-1.37l-.75 2.85c-.27 1.04-1 2.35-1.49 3.15A12 12 0 1012 0z"/></svg>; }
