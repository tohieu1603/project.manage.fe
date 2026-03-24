"use client";
import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
    }, 1500);
  };

  return (
    <main style={{ paddingTop: 120 }}>
      {/* Page title */}
      <div className="py-10 text-center">
        <h1 className="text-[42px] font-semibold text-[#171c22] tracking-tight">Liên hệ</h1>
      </div>

      {/* Map */}
      <div className="w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.485398611089!2d106.76933!3d10.850637!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752763f23816ab%3A0x282f711441b6916f!2sHCMC%20University%20of%20Technology!5e0!3m2!1svi!2svn!4v1719221598456!5m2!1svi!2svn"
          width="100%"
          height="500"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Contact content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-[15px] lg:px-[40px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

            {/* Left — Info */}
            <div>
              <h2 className="text-xl font-semibold text-[#171c22] mb-6">Ghé thăm văn phòng</h2>

              <div className="mb-5">
                <p className="font-semibold text-[#171c22] mb-1.5">Địa chỉ</p>
                <p className="text-[15px] text-[#555]">Tầng 5, Tòa nhà Innovation Hub, 123 Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh</p>
              </div>

              <div className="mb-5">
                <p className="font-semibold text-[#171c22] mb-1.5">Điện thoại</p>
                <p className="text-[15px] text-[#555]">(028) 3812 4567</p>
              </div>

              <div className="mb-5">
                <p className="font-semibold text-[#171c22] mb-1.5">Email</p>
                <p className="text-[15px] text-[#555]">hello@precision-atelier.com</p>
              </div>

              <div className="mb-10">
                <p className="font-semibold text-[#171c22] mb-1.5">Giờ làm việc</p>
                <p className="text-[15px] text-[#555] mb-1">Thứ Hai - Thứ Sáu: 8:30 - 18:00</p>
                <p className="text-[15px] text-[#555]">Thứ Bảy: 9:00 - 12:00</p>
              </div>

              {/* Social icons — matching Ecomus style */}
              <div className="flex gap-3">
                {[
                  { label: "Facebook", path: "M4.5 4V3c0-.6.4-1 1-1H6V0H4.5C3.1 0 2 1.1 2 2.5V4H0v2h2v6h2.5V6H6L6.5 4H4.5z" },
                  { label: "X", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                  { label: "Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
                ].map((s) => (
                  <a key={s.label} href="#" aria-label={s.label}
                    className="w-10 h-10 rounded-full border border-[#e8e8e8] flex items-center justify-center text-[#555] hover:text-[#171c22] hover:border-[#171c22] transition-colors">
                    <svg width="14" height="14" viewBox={s.label === "X" ? "0 0 24 24" : s.label === "Instagram" ? "0 0 24 24" : "0 0 7 12"} fill="currentColor">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Right — Form */}
            <div>
              <h2 className="text-xl font-semibold text-[#171c22] mb-3">Gửi tin nhắn</h2>
              <p className="text-[15px] text-[#555] mb-8">Bạn có câu hỏi hoặc muốn trao đổi về dự án? Hãy để lại thông tin, chúng tôi sẽ liên hệ sớm nhất.</p>

              {sent ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-8 text-center">
                  <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-emerald-800 mb-2">Gửi thành công!</h3>
                  <p className="text-sm text-emerald-600 mb-6">Chúng tôi sẽ phản hồi trong vòng 24 giờ.</p>
                  <button onClick={() => setSent(false)}
                    className="text-sm font-medium text-emerald-700 hover:text-emerald-900 underline underline-offset-4">
                    Gửi tin nhắn khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="flex gap-4 mb-4">
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} required
                      placeholder="Họ tên *"
                      className="flex-1 h-12 px-4 border border-[#e8e8e8] rounded-lg text-[15px] text-[#171c22] placeholder:text-[#999] outline-none focus:border-[#171c22] transition-colors" />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                      placeholder="Email *"
                      className="flex-1 h-12 px-4 border border-[#e8e8e8] rounded-lg text-[15px] text-[#171c22] placeholder:text-[#999] outline-none focus:border-[#171c22] transition-colors" />
                  </div>
                  <div className="mb-4">
                    <textarea value={message} onChange={(e) => setMessage(e.target.value)} required
                      placeholder="Nội dung tin nhắn"
                      rows={8}
                      className="w-full px-4 py-3 border border-[#e8e8e8] rounded-lg text-[15px] text-[#171c22] placeholder:text-[#999] outline-none focus:border-[#171c22] transition-colors resize-none" />
                  </div>
                  <button type="submit" disabled={sending}
                    className="w-full h-12 bg-[#171c22] text-white text-[15px] font-medium rounded-lg hover:bg-[#333] transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                    {sending ? (
                      <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg> Đang gửi...</>
                    ) : "Gửi tin nhắn"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
