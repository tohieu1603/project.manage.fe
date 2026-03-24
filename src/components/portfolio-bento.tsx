/* Ecomus home-02 masonry collection grid
   Desktop: 3 cols, grid-areas "item1 item2 item4" / "item1 item3 item4"
   Hover: image zoom 1.06 + dark overlay slide effect */

const items = [
  { img: "/img/portfolio-1.jpg", label: "Thiết kế UI/UX", href: "#" },
  { img: "/img/portfolio-2.jpg", label: "Web App", href: "#" },
  { img: "/img/portfolio-3.jpg", label: "Mobile App", href: "#" },
  { img: "/img/portfolio-4.jpg", label: "Kiến trúc hệ thống", href: "#" },
];

export default function PortfolioBento() {
  return (
    <section className="masonry-section">
      <div className="masonry-container">
        <div className="masonry-grid">
          {items.map((item, i) => (
            <div key={item.label} className={`masonry-item masonry-item-${i + 1}`}>
              <a href={item.href} className="masonry-link">
                <div className="masonry-img-wrap">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.img} alt={item.label} />
                </div>
                <div className="masonry-label">
                  <span>{item.label}</span>
                  <span className="masonry-arrow">&#8599;</span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
