/* Infinite Services Grid - exact from code.html */
const services = [
  { icon: "architecture", title: "Product Architecture", desc: "Thiết kế cấu trúc hệ thống bền vững, tối ưu hóa khả năng mở rộng cho các doanh nghiệp quy mô lớn.", border: "border-b border-r" },
  { icon: "brush", title: "High-End UI/UX", desc: "Giao diện tinh tế kết hợp trải nghiệm người dùng mượt mà, định hình bản sắc thương hiệu số.", border: "border-b border-r" },
  { icon: "code", title: "Crafted Engineering", desc: "Lập trình với sự tỉ mỉ của những nghệ nhân, đảm bảo mã nguồn sạch và hiệu năng tối ưu.", border: "border-b" },
  { icon: "neurology", title: "AI Integration", desc: "Tích hợp trí tuệ nhân tạo thông minh giúp tự động hóa quy trình và cá nhân hóa trải nghiệm.", border: "border-r" },
  { icon: "cloud_done", title: "Scalable Cloud", desc: "Hạ tầng điện toán đám mây hiện đại, an toàn và sẵn sàng phục vụ hàng triệu người dùng.", border: "border-r" },
  { icon: "diamond", title: "Digital Branding", desc: "Xây dựng chiến lược thương hiệu toàn diện trên môi trường số, tạo dấu ấn độc bản.", border: "" },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="py-32 px-6 md:px-12 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <span className="text-primary font-label text-xs uppercase tracking-widest font-bold">Dịch Vụ Của Chúng Tôi</span>
          <h2 className="font-headline text-4xl md:text-6xl font-bold mt-4 tracking-tight">Giải Pháp Crafting Chuyên Sâu</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
          {services.map((s) => (
            <div key={s.title} className={`group p-12 ${s.border} border-outline-variant/15 hover:bg-surface-low transition-colors duration-500`}>
              <span className="material-symbols-outlined text-primary text-4xl mb-8">{s.icon}</span>
              <h3 className="font-headline text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8">{s.desc}</p>
              <a className="inline-flex items-center text-primary font-bold text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform" href="#">
                Xem chi tiết <span className="material-symbols-outlined ml-2 text-lg">arrow_forward</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
