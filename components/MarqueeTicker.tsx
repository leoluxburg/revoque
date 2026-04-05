const items = [
  "Estructura Metálica",
  "Drywall",
  "Acabados en Yeso",
  "Cielorrasos",
  "Texturas Especiales",
  "Steel Framing",
  "Masillado",
  "Tablaroca",
];

export default function MarqueeTicker() {
  const repeated = [...items, ...items];

  return (
    <div className="bg-arena overflow-hidden py-3.5 relative">
      <div className="flex animate-marquee whitespace-nowrap">
        {repeated.map((item, i) => (
          <div key={i} className="flex items-center gap-0">
            <span
              className="text-grafito text-xs font-semibold tracking-[0.25em] uppercase px-6"
              style={{ fontFamily: "var(--font-grotesk)" }}
            >
              {item}
            </span>
            <span className="text-grafito/40 text-xs">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}
