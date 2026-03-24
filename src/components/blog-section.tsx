/* Blog / Insights Preview Section */
const posts = [
  {
    img: "/img/project-ai.jpg",
    tag: "AI & Machine Learning",
    title: "Cách AI Đang Thay Đổi Ngành Thương Mại Điện Tử Việt Nam",
    date: "20 Tháng 3, 2026",
    readTime: "8 phút đọc",
  },
  {
    img: "/img/project-fintech.jpg",
    tag: "Fintech",
    title: "Xu Hướng Digital Banking 2026: Từ Open API Đến Embedded Finance",
    date: "15 Tháng 3, 2026",
    readTime: "12 phút đọc",
  },
  {
    img: "/img/project-saas.jpg",
    tag: "SaaS",
    title: "Xây Dựng SaaS Product Từ Zero Đến $1M ARR: Bài Học Thực Chiến",
    date: "10 Tháng 3, 2026",
    readTime: "10 phút đọc",
  },
];

export default function BlogSection() {
  return (
    <section className="py-32 bg-surface-low">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="text-primary font-label text-xs uppercase tracking-widest font-bold">
              Insights
            </span>
            <h2 className="font-headline text-4xl md:text-6xl font-bold mt-4 tracking-tight">
              Góc Nhìn Chuyên Gia
            </h2>
          </div>
          <button className="border-b-2 border-primary pb-2 font-bold text-sm uppercase tracking-widest hover:text-primary transition-colors">
            Xem Tất Cả Bài Viết
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((p) => (
            <article key={p.title} className="group cursor-pointer">
              <div className="overflow-hidden h-[300px] mb-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={p.title}
                  src={p.img}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <span className="text-primary text-xs font-bold uppercase tracking-widest">
                {p.tag}
              </span>
              <h3 className="font-headline text-xl font-bold mt-3 mb-4 group-hover:text-primary transition-colors leading-snug">
                {p.title}
              </h3>
              <div className="flex items-center gap-4 text-on-surface-variant text-sm">
                <span>{p.date}</span>
                <span className="w-1 h-1 rounded-full bg-outline-variant" />
                <span>{p.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
