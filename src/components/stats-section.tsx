/* Stats / Numbers Section — impressive metrics */
const stats = [
  { value: "150+", label: "Dự Án Hoàn Thành", desc: "Trên nhiều lĩnh vực từ Fintech đến Healthcare" },
  { value: "98%", label: "Khách Hàng Hài Lòng", desc: "Tỷ lệ giữ chân khách hàng cao nhất ngành" },
  { value: "12+", label: "Năm Kinh Nghiệm", desc: "Đồng hành cùng doanh nghiệp từ 2012" },
  { value: "50+", label: "Chuyên Gia", desc: "Đội ngũ kỹ sư và designer hàng đầu" },
];

export default function StatsSection() {
  return (
    <section className="py-32 bg-on-surface text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-primary-fixed-dim font-label text-xs uppercase tracking-widest font-bold">
            Thành Tựu
          </span>
          <h2 className="font-headline text-4xl md:text-6xl font-bold mt-4 tracking-tight">
            Con Số Nói Lên Tất Cả
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((s) => (
            <div key={s.label} className="text-center group">
              <div className="text-5xl md:text-7xl font-black font-headline text-primary-fixed-dim mb-4 group-hover:scale-110 transition-transform">
                {s.value}
              </div>
              <h3 className="text-xl font-bold mb-2">{s.label}</h3>
              <p className="text-surface-variant text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
