"use client";
/* Footer */
export default function FooterSection() {
  return (
    <footer className="w-full pt-24 pb-12 bg-surface-low">
      <div className="grid grid-cols-2 md:grid-cols-6 gap-12 px-6 md:px-12 max-w-[1920px] mx-auto border-t border-[#c2c6d6]/15 pt-20">
        {/* Brand */}
        <div className="col-span-2 space-y-8">
          <div className="text-xl font-bold text-[#171c22] font-headline">PRECISION ATELIER</div>
          <p className="text-on-surface-variant text-sm leading-relaxed max-w-xs">
            Kiến tạo trải nghiệm kỹ thuật số xuất sắc thông qua sự kết hợp giữa tư duy thiết kế và kỹ thuật tinh xảo.
          </p>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full bg-surface-high flex items-center justify-center hover:bg-primary hover:text-white transition-colors" href="#">
              <span className="material-symbols-outlined text-xl">share</span>
            </a>
            <a className="w-10 h-10 rounded-full bg-surface-high flex items-center justify-center hover:bg-primary hover:text-white transition-colors" href="#">
              <span className="material-symbols-outlined text-xl">language</span>
            </a>
          </div>
        </div>

        {/* Dịch vụ */}
        <div className="space-y-6">
          <h4 className="font-headline text-xs uppercase tracking-widest text-[#424753] font-bold">Dịch vụ</h4>
          <ul className="space-y-4">
            <li><a className="text-[#424753] text-xs hover:text-[#0051ae] transition-colors" href="/create">Tạo dự án</a></li>
            <li><a className="text-[#424753] text-xs hover:text-[#0051ae] transition-colors" href="/projects">Dự án của tôi</a></li>
            <li><a className="text-[#424753] text-xs hover:text-[#0051ae] transition-colors" href="/chat">Chat với AI</a></li>
          </ul>
        </div>

        {/* Hỗ trợ */}
        <div className="space-y-6">
          <h4 className="font-headline text-xs uppercase tracking-widest text-[#424753] font-bold">Hỗ trợ</h4>
          <ul className="space-y-4">
            <li><a className="text-[#424753] text-xs hover:text-[#0051ae] transition-colors" href="/faq">FAQ</a></li>
            <li><a className="text-[#424753] text-xs hover:text-[#0051ae] transition-colors" href="/contact">Liên hệ</a></li>
            <li><a className="text-[#424753] text-xs hover:text-[#0051ae] transition-colors" href="/terms">Điều khoản & Điều kiện</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="col-span-2 space-y-6">
          <h4 className="font-headline text-xs uppercase tracking-widest text-[#424753] font-bold">Newsletter</h4>
          <p className="text-on-surface-variant text-xs">Nhận những tin tức mới nhất về thiết kế và công nghệ.</p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input className="flex-grow bg-surface border-none text-xs focus:ring-1 focus:ring-primary p-3" placeholder="Email của bạn" type="email" />
            <button className="bg-primary text-white px-6 text-xs font-bold uppercase tracking-widest hover:bg-primary-ctr transition-colors" type="submit">
              Gửi
            </button>
          </form>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-[1920px] mx-auto px-12 mt-24 pt-12 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-xs uppercase tracking-widest text-[#424753]">
          © 2026 Precision Atelier. Defined by Craft.
        </div>
        <div className="flex gap-8">
          <a className="text-xs uppercase tracking-widest text-[#424753] hover:text-[#0051ae] transition-colors" href="/terms">Điều khoản</a>
          <a className="text-xs uppercase tracking-widest text-[#424753] hover:text-[#0051ae] transition-colors" href="/faq">FAQ</a>
          <a className="text-xs uppercase tracking-widest text-[#424753] hover:text-[#0051ae] transition-colors" href="/contact">Liên hệ</a>
        </div>
      </div>
    </footer>
  );
}
