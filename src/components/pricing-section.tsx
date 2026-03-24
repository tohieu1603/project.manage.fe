/* Pricing / Bundle Section - exact from code.html */
const plans = [
  {
    name: "Starter Edition",
    desc: "Dành cho các MVP và Startup tiềm năng.",
    price: "$4,900",
    priceSuffix: "/dự án",
    features: [
      { text: "UI/UX Design (10 screens)", active: true },
      { text: "Mobile-First Development", active: true },
      { text: "Basic CMS Integration", active: true },
      { text: "AI Personalized Module", active: false },
    ],
    cta: "Bắt Đầu Ngay",
    highlight: false,
    ctaClass: "bg-on-surface text-white hover:bg-primary",
    cardClass: "bg-surface border border-outline-variant/15 hover:border-primary/30",
  },
  {
    name: "Pro Atelier",
    desc: "Giải pháp tăng trưởng cho doanh nghiệp.",
    price: "$9,500",
    priceSuffix: "/dự án",
    features: [
      { text: "UI/UX Design (Full App)", active: true },
      { text: "React Native / Flutter App", active: true },
      { text: "Advanced Admin Panel", active: true },
      { text: "3 Months Post-Launch Support", active: true },
    ],
    cta: "Chọn Gói Pro",
    highlight: true,
    ctaClass: "bg-primary text-white hover:bg-primary-ctr",
    cardClass: "bg-surface-low border-2 border-primary transform md:-translate-y-4 shadow-xl shadow-primary/5",
  },
  {
    name: "Enterprise Lab",
    desc: "Hệ thống phức tạp & quy mô lớn.",
    price: "Custom",
    priceSuffix: undefined,
    features: [
      { text: "Microservices Architecture", active: true },
      { text: "Dedicated Development Team", active: true },
      { text: "24/7 Security Monitoring", active: true },
      { text: "White-Glove Support", active: true },
    ],
    cta: "Liên Hệ Tư Vấn",
    highlight: false,
    ctaClass: "border border-on-surface text-on-surface hover:bg-on-surface hover:text-white",
    cardClass: "bg-surface border border-outline-variant/15 hover:border-primary/30",
  },
];

export default function PricingSection() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="font-headline text-4xl md:text-5xl font-black mb-6 tracking-tight">Gói Giải Pháp Crafting</h2>
          <p className="text-on-surface-variant max-w-xl mx-auto">Chọn lộ trình phát triển phù hợp nhất với quy mô và tham vọng của doanh nghiệp bạn.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div key={plan.name} className={`relative p-10 flex flex-col transition-all ${plan.cardClass}`}>
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black px-4 py-1.5 uppercase tracking-widest">
                  SAVE 25% BUNDLE
                </div>
              )}
              <div className="mb-10">
                <h3 className="font-headline text-xl font-bold mb-2">{plan.name}</h3>
                <p className="text-on-surface-variant text-sm">{plan.desc}</p>
              </div>
              <div className="mb-10 flex items-baseline gap-1">
                <span className={`text-4xl font-black font-headline ${plan.highlight ? "text-primary" : "text-on-surface"}`}>{plan.price}</span>
                {plan.priceSuffix && <span className="text-on-surface-variant text-sm">{plan.priceSuffix}</span>}
              </div>
              <ul className="space-y-4 mb-12 flex-grow">
                {plan.features.map((f) => (
                  <li key={f.text} className={`flex items-center gap-3 text-sm ${f.active ? (plan.highlight ? "text-on-surface font-semibold" : "text-on-surface-variant") : "text-on-surface-variant opacity-40 line-through"}`}>
                    <span className={`material-symbols-outlined text-lg ${f.active ? "text-primary" : ""}`}>
                      {f.active ? "check_circle" : "cancel"}
                    </span>
                    {f.text}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 font-bold text-sm tracking-widest uppercase transition-colors ${plan.ctaClass}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
