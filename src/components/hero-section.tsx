"use client";
import { useState, useEffect, useCallback } from "react";

const slides = [
  { src: "/img/fashion-slideshow-04.jpg", heading: "Kiến Tạo\nCông Nghệ", sub: "Giải pháp phần mềm tinh hoa cho doanh nghiệp dẫn đầu" },
  { src: "/img/fashion-slideshow-05.jpg", heading: "Thiết Kế\nTrải Nghiệm", sub: "Giao diện đẳng cấp, trải nghiệm người dùng vượt trội" },
  { src: "/img/fashion-slideshow-06.jpg", heading: "Phát Triển\nBền Vững", sub: "Hệ thống mở rộng linh hoạt, sẵn sàng cho tương lai" },
  { src: "/img/fashion-slideshow-07.jpg", heading: "Đổi Mới\nSáng Tạo", sub: "Ứng dụng AI và công nghệ tiên tiến vào mọi giải pháp" },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [fadeKey, setFadeKey] = useState(0);

  const goTo = useCallback((idx: number) => {
    setCurrent(idx);
    setFadeKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [current, goTo]);

  return (
    <section className="tf-slideshow relative w-full overflow-hidden">
      {/* wrap-slider: Ecomus uses position:relative, img width:100% height:100% object-fit:cover
          The section takes full viewport height minimum */}
      <div className="wrap-slider relative w-full" style={{ minHeight: "100vh" }}>
        {/* Slide images — fade transition like Ecomus slider-effect-fade */}
        {slides.map((slide, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 1 : 0 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={`slide-${i}`}
              src={slide.src}
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        {/* box-content: Ecomus absolute, left:0, right:0, top:50%, translateY(-50%) */}
        <div
          className="absolute inset-0 z-10"
          style={{ display: "flex", alignItems: "center" }}
        >
          <div className="container mx-auto px-4 md:px-10 lg:px-10 max-w-[1600px]">
            {/* Heading — Ecomus h1: huge font, ~80px on desktop */}
            <h1
              key={`h-${fadeKey}`}
              className="fade-item fade-item-1"
              style={{ whiteSpace: "pre-line" }}
            >
              {slides[current].heading}
            </h1>
            {/* Subtitle — Ecomus p: font-size 20px, mb 48px */}
            <p
              key={`p-${fadeKey}`}
              className="fade-item fade-item-2"
            >
              {slides[current].sub}
            </p>
            {/* CTA — Ecomus .tf-btn .btn-fill .btn-xl .radius-3 */}
            <a
              key={`a-${fadeKey}`}
              href="#services"
              className="fade-item fade-item-3 tf-btn-fill"
            >
              <span>Bắt đầu dự án</span>
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
            </a>
          </div>
        </div>

        {/* Pagination dots — Ecomus .wrap-pagination: absolute, bottom 57px, centered */}
        <div className="wrap-pagination absolute z-10" style={{ bottom: 65, left: 0, right: 0 }}>
          <div className="container mx-auto px-4 flex justify-center">
            <div className="flex items-center gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`sw-dot transition-all duration-300 rounded-full ${
                    i === current ? "active" : ""
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
