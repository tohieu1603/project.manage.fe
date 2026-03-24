"use client";
import { useState, useEffect } from "react";

/* Ecomus top bar: .tf-top-bar bg_white line
   Grid 3 cols: social icons | rotating text (swiper) | currency + language */
const messages = [
  { text: "Miễn phí tư vấn cho dự án đầu tiên", link: true },
  { text: "Ưu đãi 20% cho startup & SME đến hết Q2/2026", link: false },
  { text: "Biến ý tưởng thành sản phẩm số chỉ từ 8 tuần.", link: false },
];

export default function TopBar() {
  const [visible, setVisible] = useState(true);
  const [msgIndex, setMsgIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setMsgIndex((prev) => (prev + 1) % messages.length);
        setFade(true);
      }, 300);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="tf-top-bar bg-white border-b border-[#e8e8e8]">
      <div className="px-4 md:px-10 lg:px-10">
        <div className="tf-top-bar_wrap grid grid-cols-3 gap-8 items-center py-2.5 max-w-[1920px] mx-auto">
          {/* Left: Social icons — Ecomus tf-social-icon */}
          <ul className="hidden md:flex items-center gap-2.5">
            {[
              { icon: <FbIcon />, label: "Facebook" },
              { icon: <XIcon />, label: "X" },
              { icon: <IgIcon />, label: "Instagram" },
              { icon: <TiktokIcon />, label: "TikTok" },
              { icon: <PinterestIcon />, label: "Pinterest" },
            ].map((s, i) => (
              <li key={i}>
                <a
                  href="#"
                  aria-label={s.label}
                  className="box-icon w-7 h-7 rounded-full border border-[#e8e8e8] flex items-center justify-center text-[#555] hover:text-[#171c22] hover:border-[#171c22] transition-colors"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>

          {/* Center: Rotating text — Ecomus swiper tf-sw-top_bar */}
          <div className="text-center overflow-hidden col-span-3 md:col-span-1">
            <p
              className={`top-bar-text text-sm font-medium text-[#171c22] transition-opacity duration-300 ${
                fade ? "opacity-100" : "opacity-0"
              }`}
            >
              {messages[msgIndex].text}
              {messages[msgIndex].link && (
                <> <a href="#" className="tf-btn-line ml-2">Tư vấn ngay<span className="material-symbols-outlined" style={{ fontSize: 14, verticalAlign: "middle" }}>arrow_outward</span></a></>
              )}
            </p>
          </div>

          {/* Right: Currency + Language — Ecomus bootstrap-select style */}
          <div className="hidden md:flex items-center justify-end gap-3 top-bar-language">
            <div className="flex items-center gap-1.5 text-sm text-[#171c22] cursor-pointer hover:opacity-70 transition-opacity">
              <span className="text-base">🇺🇸</span>
              <span className="font-medium">USD</span>
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-[#171c22] cursor-pointer hover:opacity-70 transition-opacity">
              <span className="font-medium">English</span>
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* SVG social icons matching Ecomus exactly */
function FbIcon() {
  return (
    <svg width="7" height="12" viewBox="0 0 7 12" fill="currentColor">
      <path d="M4.5 4V3c0-.6.4-1 1-1H6V0H4.5C3.1 0 2 1.1 2 2.5V4H0v2h2v6h2.5V6H6L6.5 4H4.5z" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
function IgIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
function TiktokIcon() {
  return (
    <svg width="10" height="12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.52a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48v-7.15a8.16 8.16 0 005.58 2.2V11.2a4.85 4.85 0 01-2.72-.83V6.69h2.72z" />
    </svg>
  );
}
function PinterestIcon() {
  return (
    <svg width="10" height="12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0a12 12 0 00-4.37 23.17c-.1-.94-.2-2.4.04-3.44l1.4-5.96s-.37-.72-.37-1.78c0-1.66.97-2.9 2.17-2.9 1.02 0 1.52.77 1.52 1.7 0 1.03-.66 2.58-1 4.01-.28 1.2.6 2.17 1.78 2.17 2.14 0 3.78-2.26 3.78-5.52 0-2.88-2.07-4.9-5.03-4.9-3.42 0-5.44 2.57-5.44 5.23 0 1.03.4 2.14.9 2.74.1.12.11.22.08.34l-.34 1.36c-.05.22-.18.27-.4.16-1.5-.7-2.43-2.88-2.43-4.64 0-3.78 2.74-7.25 7.92-7.25 4.16 0 7.39 2.97 7.39 6.93 0 4.14-2.6 7.46-6.22 7.46-1.22 0-2.36-.63-2.75-1.37l-.75 2.85c-.27 1.04-1 2.35-1.49 3.15A12 12 0 1012 0z" />
    </svg>
  );
}
