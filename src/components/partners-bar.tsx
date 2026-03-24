/* Partners & Trust logos */
const partners = ["TECHNO-LOGIC", "QUANTUM.DEV", "AETHER.UI", "NEXUS.CLOUD", "ORACLE.SYS", "ZENITH.ARC"];

export default function PartnersBar() {
  return (
    <section className="py-16 bg-surface-low">
      <div className="max-w-[1920px] mx-auto px-12">
        <div className="flex flex-wrap justify-between items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-700 gap-8">
          {partners.map((name) => (
            <div key={name} className="text-xl font-bold font-headline">{name}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
