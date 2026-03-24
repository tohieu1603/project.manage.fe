/* Ecomus home-04 "Shop by categories" style — 4-col grid, hover zoom + label
   Adapted for team members */

const team = [
  { name: "Alex Nguyen", role: "Founder & Lead Architect", img: "/img/team-1.jpg" },
  { name: "Sarah Tran", role: "Creative Director", img: "/img/team-2.jpg" },
  { name: "David Vu", role: "Head of Engineering", img: "/img/team-3.jpg" },
  { name: "Elena Doan", role: "Head of Product", img: "/img/team-4.jpg" },
];

export default function TeamSection() {
  return (
    <section style={{ padding: "70px 0" }}>
      <div className="container mx-auto px-6 md:px-12 lg:px-20" style={{ maxWidth: 1600 }}>
        {/* Title — Ecomus .flat-title centered */}
        <div style={{ textAlign: "center", marginBottom: 50 }}>
          <h2 style={{
            fontSize: "clamp(1.5rem, 4vw, 2.25rem)",
            fontWeight: 400,
            color: "#171c22",
            letterSpacing: "-0.01em",
          }}>
            Đội ngũ chuyên gia
          </h2>
        </div>

        {/* Grid — 4 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="team-grid">
          {team.map((m) => (
            <div key={m.name} className="team-card">
              <div className="img-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.img} alt={m.name} />
              </div>
              <div className="team-info">
                <h4 className="team-name">{m.name}</h4>
                <p className="team-role">{m.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
