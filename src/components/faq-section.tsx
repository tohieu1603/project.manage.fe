"use client";
import { useState } from "react";

/* FAQ Section - from code.html, with working accordion */
const faqs = [
  { q: "Mất bao lâu để hoàn thành một dự án MVP?", a: "Thời gian trung bình cho một dự án MVP chất lượng cao dao động từ 8 đến 12 tuần, tùy thuộc vào độ phức tạp của các tính năng cốt lõi." },
  { q: "Precision Atelier sử dụng những công nghệ gì?", a: "Chúng tôi ưu tiên các công nghệ hiện đại như React, Node.js, Flutter, AWS và các giải pháp AI tiên tiến để đảm bảo hiệu suất và bảo mật." },
  { q: "Chi phí dự án được tính toán như thế nào?", a: "Chúng tôi cung cấp cả mô hình giá cố định (Fixed Price) cho các gói tiêu chuẩn và mô hình theo thời gian/nguyên vật liệu (Time & Materials) cho các dự án phức tạp." },
  { q: "Tôi có được sở hữu mã nguồn sau khi hoàn thành không?", a: "Hoàn toàn có. Sau khi tất cả các nghĩa vụ thanh toán được hoàn tất, bạn sẽ sở hữu 100% bản quyền mã nguồn và các tài sản trí tuệ liên quan." },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-32 bg-surface-low">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-headline text-4xl font-bold tracking-tight">Câu Hỏi Thường Gặp</h2>
        </div>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white p-8 cursor-pointer border border-transparent hover:border-primary/20 transition-all"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-lg">{faq.q}</h3>
                <span className="material-symbols-outlined text-primary">
                  {open === i ? "remove" : "add"}
                </span>
              </div>
              {open === i && (
                <div className="mt-6 text-on-surface-variant leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
