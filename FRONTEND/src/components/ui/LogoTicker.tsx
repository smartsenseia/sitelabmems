const LOGOS = [
  "Petrobras", "Shell", "Galp", "TotalEnergies", "QatarEnergy",
  "GE Baker Hughes", "Marinha do Brasil", "CNPq", "FAPERJ", "Finep",
  "CAPES", "ANP", "COPPETEC",
];

export default function LogoTicker() {
  const doubled = [...LOGOS, ...LOGOS];
  return (
    <div className="bg-navy/40 border-y border-white/10 py-5 overflow-hidden relative">
      <div className="flex animate-ticker whitespace-nowrap">
        {doubled.map((name, i) => (
          <div
            key={i}
            className="inline-flex items-center gap-2 mx-8 flex-shrink-0"
          >
            <div className="w-2 h-2 rounded-full bg-coral/60" />
            <span className="text-white/50 font-semibold text-sm tracking-wide">{name}</span>
          </div>
        ))}
      </div>
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-navy to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-navy to-transparent pointer-events-none z-10" />
    </div>
  );
}
