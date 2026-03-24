/* Testimonials — client reviews */
const testimonials = [
  {
    quote: "Precision Atelier đã giúp chúng tôi xây dựng một nền tảng banking hoàn toàn mới chỉ trong 4 tháng. Chất lượng code và UI/UX vượt xa kỳ vọng.",
    name: "Minh Tuan Pham",
    role: "CTO, VietFinance Group",
    img: "/img/team-1.jpg",
  },
  {
    quote: "Đội ngũ rất chuyên nghiệp, quy trình rõ ràng. Dự án e-commerce của chúng tôi tăng 300% conversion rate sau khi redesign.",
    name: "Linh Chi Nguyen",
    role: "CEO, Luxe Collective",
    img: "/img/team-2.jpg",
  },
  {
    quote: "Từ MVP đến sản phẩm hoàn chỉnh, Precision luôn đồng hành và tư vấn chiến lược công nghệ phù hợp nhất cho startup của chúng tôi.",
    name: "Duc Anh Tran",
    role: "Founder, NexaHealth",
    img: "/img/team-3.jpg",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-primary font-label text-xs uppercase tracking-widest font-bold">
            Khách Hàng Nói Gì
          </span>
          <h2 className="font-headline text-4xl md:text-6xl font-bold mt-4 tracking-tight">
            Được Tin Tưởng Bởi Các Doanh Nghiệp Hàng Đầu
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white p-10 border border-outline-variant/15 hover:border-primary/30 transition-all group"
            >
              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-[#f5a623] text-xl">
                    star
                  </span>
                ))}
              </div>
              <p className="text-on-surface-variant leading-relaxed text-lg mb-10 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={t.name}
                  src={t.img}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-sm">{t.name}</h4>
                  <p className="text-on-surface-variant text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
