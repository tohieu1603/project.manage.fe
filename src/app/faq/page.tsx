"use client";
import { useState } from "react";

const categories = [
  { id: "ve-dich-vu", label: "Về dịch vụ" },
  { id: "bao-gia-thanh-toan", label: "Báo giá & Thanh toán" },
  { id: "quy-trinh-lam-viec", label: "Quy trình làm việc" },
  { id: "lien-he", label: "Liên hệ tư vấn", href: "#" },
];

const sections = [
  {
    id: "ve-dich-vu",
    title: "Về dịch vụ",
    items: [
      {
        q: "Precision Atelier cung cấp những dịch vụ gì?",
        a: "Chúng tôi chuyên thiết kế và phát triển phần mềm theo yêu cầu, bao gồm: website, ứng dụng di động, hệ thống quản lý doanh nghiệp, nền tảng thương mại điện tử, và các giải pháp công nghệ tùy chỉnh. Mỗi dự án đều được phân tích kỹ lưỡng bởi AI để đảm bảo kế hoạch rõ ràng trước khi bắt đầu.",
      },
      {
        q: "Dự án của tôi mất bao lâu để hoàn thành?",
        a: "Thời gian phụ thuộc vào quy mô và độ phức tạp của dự án. Một website đơn giản có thể hoàn thành trong 4-6 tuần, trong khi hệ thống phức tạp hơn có thể mất 3-6 tháng. Khi bạn tạo dự án, AI sẽ tự động ước tính thời gian dựa trên yêu cầu cụ thể.",
      },
      {
        q: "Tôi không rành về công nghệ, có sử dụng dịch vụ được không?",
        a: "Hoàn toàn được! Hệ thống AI của chúng tôi được thiết kế để hướng dẫn bạn từng bước. Bạn chỉ cần mô tả vấn đề kinh doanh và mong muốn, AI sẽ phân tích và đề xuất giải pháp phù hợp bằng ngôn ngữ dễ hiểu, không dùng thuật ngữ kỹ thuật.",
      },
      {
        q: "Các công nghệ nào được sử dụng?",
        a: "Chúng tôi sử dụng các công nghệ hiện đại và phổ biến nhất, đảm bảo sản phẩm chạy nhanh, ổn định và dễ bảo trì. Đội ngũ sẽ tư vấn công nghệ phù hợp nhất với nhu cầu và ngân sách của bạn.",
      },
    ],
  },
  {
    id: "bao-gia-thanh-toan",
    title: "Báo giá & Thanh toán",
    items: [
      {
        q: "Chi phí phát triển phần mềm là bao nhiêu?",
        a: "Chi phí phụ thuộc vào quy mô, tính năng và thời gian thực hiện. Khi bạn tạo dự án trên hệ thống, AI sẽ phân tích và đưa ra mức giá dự kiến ngay lập tức. Bạn có thể tạo nhiều dự án để so sánh trước khi quyết định.",
      },
      {
        q: "Có phải trả phí khi tạo dự án và nhận báo giá từ AI?",
        a: "Không! Việc tạo dự án, nhận phân tích AI và báo giá dự kiến hoàn toàn miễn phí. Bạn chỉ cần thanh toán khi quyết định triển khai dự án với đội ngũ của chúng tôi.",
      },
      {
        q: "Phương thức thanh toán như thế nào?",
        a: "Chúng tôi hỗ trợ thanh toán qua chuyển khoản ngân hàng, ví điện tử (MoMo, ZaloPay), và thẻ tín dụng. Thanh toán được chia theo từng giai đoạn: đặt cọc khi bắt đầu, thanh toán giữa kỳ khi có bản demo, và thanh toán cuối khi bàn giao.",
      },
      {
        q: "Có được hoàn tiền nếu không hài lòng?",
        a: "Có. Chúng tôi cam kết hoàn tiền 100% phần đặt cọc nếu bạn không hài lòng với bản thiết kế đầu tiên (trong vòng 7 ngày). Sau giai đoạn thiết kế, chính sách hoàn tiền sẽ theo hợp đồng cụ thể.",
      },
    ],
  },
  {
    id: "quy-trinh-lam-viec",
    title: "Quy trình làm việc",
    items: [
      {
        q: "Quy trình làm việc tại Precision Atelier như thế nào?",
        a: "Quy trình gồm 5 bước: (1) Bạn tạo dự án và mô tả yêu cầu → (2) AI phân tích và tạo kế hoạch chi tiết, báo giá → (3) Bạn xem xét và xác nhận → (4) Đội ngũ triển khai theo từng giai đoạn, bạn xem tiến độ realtime → (5) Kiểm thử, bàn giao và hỗ trợ sau bàn giao.",
      },
      {
        q: "Tôi có thể theo dõi tiến độ dự án không?",
        a: "Có. Mỗi dự án đều có trang chi tiết với danh sách công việc, trạng thái từng task, và báo cáo tiến độ. Bạn có thể đăng nhập bất cứ lúc nào để xem tình hình dự án.",
      },
      {
        q: "Tôi có thể thay đổi yêu cầu giữa chừng không?",
        a: "Được, nhưng cần lưu ý rằng thay đổi lớn có thể ảnh hưởng đến thời gian và chi phí. Những thay đổi nhỏ (chỉnh màu sắc, bố cục, nội dung) thường không phát sinh thêm phí. Thay đổi lớn (thêm tính năng mới) sẽ được đánh giá và báo giá bổ sung.",
      },
      {
        q: "Sau khi bàn giao có được hỗ trợ không?",
        a: "Có. Chúng tôi cung cấp 3 tháng hỗ trợ miễn phí sau bàn giao, bao gồm sửa lỗi và hướng dẫn sử dụng. Sau đó, bạn có thể ký hợp đồng bảo trì hàng tháng với mức phí hợp lý.",
      },
    ],
  },
];

function AccordionItem({ question, answer, isOpen, onToggle }: {
  question: string; answer: string; isOpen: boolean; onToggle: () => void;
}) {
  return (
    <div className="border-b border-[#e8e8e8]">
      <button onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left group">
        <span className={`text-[15px] font-medium pr-4 transition-colors ${isOpen ? "text-[#171c22]" : "text-[#555]"}`}>
          {question}
        </span>
        <span className={`flex-shrink-0 w-8 h-8 rounded-full border border-[#e8e8e8] flex items-center justify-center transition-all ${isOpen ? "bg-[#171c22] border-[#171c22] rotate-45" : "group-hover:border-[#171c22]"}`}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1v10M1 6h10" stroke={isOpen ? "#fff" : "#171c22"} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 pb-6" : "max-h-0"}`}>
        <p className="text-[15px] leading-[1.8] text-[#555] pr-12">{answer}</p>
      </div>
    </div>
  );
}

export default function FaqPage() {
  const [openItems, setOpenItems] = useState<Record<string, number | null>>({
    "ve-dich-vu": 0, // first item open by default
  });

  const toggleItem = (sectionId: string, index: number) => {
    setOpenItems((prev) => ({
      ...prev,
      [sectionId]: prev[sectionId] === index ? null : index,
    }));
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main style={{ paddingTop: 120 }}>
      {/* Page title — matching Ecomus style */}
      <div className="py-10 text-center">
        <h1 className="text-[42px] font-semibold text-[#171c22] tracking-tight" style={{ fontFamily: "inherit" }}>
          Câu hỏi thường gặp
        </h1>
      </div>

      {/* FAQ content */}
      <section className="pb-24">
        <div className="max-w-[1440px] mx-auto px-[15px] lg:px-[40px]">
          <div className="flex gap-12 lg:gap-20">

            {/* Left sidebar — sticky nav */}
            <div className="hidden lg:block w-[280px] flex-shrink-0">
              <div className="sticky top-[140px] rounded-xl border border-[#e8e8e8] overflow-hidden">
                {categories.map((cat, i) => (
                  <button key={cat.id} onClick={() => cat.href ? undefined : scrollTo(cat.id)}
                    className={`w-full flex items-center justify-between px-5 py-4 text-left hover:bg-[#f5f5f5] transition-colors ${i < categories.length - 1 ? "border-b border-[#e8e8e8]" : ""}`}>
                    <span className="text-[15px] font-medium text-[#171c22]">{cat.label}</span>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="flex-shrink-0 opacity-40">
                      <path d="M1 11L11 1M11 1H3M11 1v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>

            {/* Right content — accordions */}
            <div className="flex-1 min-w-0">
              {sections.map((section, si) => (
                <div key={section.id} className={si > 0 ? "mt-14" : ""}>
                  <h2 id={section.id} className="text-lg font-semibold text-[#171c22] mb-4 scroll-mt-36">
                    {section.title}
                  </h2>
                  <div>
                    {section.items.map((item, qi) => (
                      <AccordionItem
                        key={qi}
                        question={item.q}
                        answer={item.a}
                        isOpen={openItems[section.id] === qi}
                        onToggle={() => toggleItem(section.id, qi)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
