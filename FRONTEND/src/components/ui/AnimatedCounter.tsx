import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

function Counter({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = to / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= to) {
        setCount(to);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString("pt-BR")}{suffix}
    </span>
  );
}

const STATS = [
  { to: 47, suffix: "+", label: { pt: "Projetos R&D concluídos", en: "Completed R&D projects" } },
  { to: 12, suffix: "", label: { pt: "Patentes registradas", en: "Registered patents" } },
  { to: 23, suffix: "+", label: { pt: "Empresas parceiras", en: "Industry partners" } },
  { to: 180, suffix: "+", label: { pt: "Pesquisadores formados", en: "Researchers trained" } },
];

export default function CounterSection({ lang = "pt" }: { lang?: string }) {
  return (
    <section className="py-16 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-indigo/5 via-transparent to-coral/5" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div key={stat.label.pt} className="text-center">
              <p className="text-4xl lg:text-5xl font-black text-white mb-2 tabular-nums">
                <Counter to={stat.to} suffix={stat.suffix} />
              </p>
              <p className="text-white/50 text-sm font-medium leading-snug">
                {lang === "pt" ? stat.label.pt : stat.label.en}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
