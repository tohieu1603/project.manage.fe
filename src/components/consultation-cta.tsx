"use client";

/* Ecomus home-02 .tf-img-with-text: grid 2 cols, image left + text right
   Hover: split dark overlay (::before top-down, ::after bottom-up) */
export default function ConsultationCTA() {
  return (
    <section style={{ padding: "100px 0" }}>
      <div className="container mx-auto px-6 md:px-12 lg:px-20" style={{ maxWidth: 1600 }}>
        <div className="img-with-text">
          {/* Left: image with hover overlay effect */}
          <div className="img-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/gallery-5.jpg" alt="collection" />
          </div>

          {/* Right: text content, vertically centered */}
          <div className="content-wrap">
            <span className="content-wrap-sub">MIỄN PHÍ TƯ VẤN</span>
            <div className="content-wrap-heading">Sẵn Sàng<br />Khởi Tạo?</div>
            <p className="content-wrap-desc">
              Chia sẻ ý tưởng của bạn, đội ngũ chuyên gia sẽ tư vấn giải pháp phù hợp nhất
            </p>
            <a href="/create" className="tf-btn-fill">
              <span>Tạo dự án ngay</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
