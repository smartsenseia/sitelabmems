import { motion } from "framer-motion";
import { OrganicCircle } from "../components/ui/OrbDecorations";

const EQUIPMENT = [
  { name: "Sistema FEMTOPRINT", desc: "Microfabricação por laser femtossegundo", category: "Fabricação", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop&auto=format" },
  { name: "Sala Limpa ISO 7", desc: "Fotolitografia e deposição de filmes", category: "Fabricação", img: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&h=400&fit=crop&auto=format" },
  { name: "Impressora 3D Metálica", desc: "SLS/PBF para Ti64, 316L e IN718", category: "Fabricação", img: "https://images.unsplash.com/photo-1565046289024-1e85c7cd4b02?w=600&h=400&fit=crop&auto=format" },
  { name: "Micro-CT Zeiss Xradia", desc: "Tomografia de alta resolução (< 1 µm)", category: "Caracterização", img: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&h=400&fit=crop&auto=format" },
  { name: "GC-MS Agilent 7890", desc: "Cromatografia acoplada a massas", category: "Análise", img: "https://images.unsplash.com/photo-1581093458791-9d26e7b2b7cf?w=600&h=400&fit=crop&auto=format" },
  { name: "Porosímetro Micromeritics", desc: "MIP, BET e distribuição de poros", category: "Caracterização", img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&h=400&fit=crop&auto=format" },
  { name: "Cluster HPC Local", desc: "24 nós, 576 cores para CFD e ML", category: "Computação", img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop&auto=format" },
  { name: "Bancada de Escoamento Multifásico", desc: "Loop de alta pressão até 100 bar", category: "Experimental", img: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=400&fit=crop&auto=format" },
  { name: "Microscópio de Fluorescência Confocal", desc: "Visualização de escoamento microfluídico", category: "Caracterização", img: "https://images.unsplash.com/photo-1607962801041-3a3da6b2f3d7?w=600&h=400&fit=crop&auto=format" },
];

const CATEGORIES = ["Todos", "Fabricação", "Caracterização", "Análise", "Computação", "Experimental"];

import { useState } from "react";

export default function Infraestrutura() {
  const [filter, setFilter] = useState("Todos");
  const filtered = filter === "Todos" ? EQUIPMENT : EQUIPMENT.filter((e) => e.category === filter);

  return (
    <div>
      <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
        <OrganicCircle size={500} color="#6B5CE7" opacity={0.1} blur={100} className="-right-20 -top-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-coral text-xs font-bold uppercase tracking-[0.2em] mb-3">Equipamentos & Instalações</p>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6">Infraestrutura</h1>
            <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
              Infraestrutura de ponta para pesquisa experimental, fabricação de dispositivos e computação científica de alto desempenho.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  filter === cat
                    ? "bg-indigo text-white"
                    : "bg-white text-navy/60 border border-navy/10 hover:border-indigo/30 hover:text-navy"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, i) => (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className="bg-white rounded-2xl overflow-hidden border border-navy/5 hover:shadow-lg hover:shadow-navy/5 transition-shadow group"
              >
                <div className="relative h-44 bg-navy/5 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
                  <span className="absolute bottom-3 left-3 bg-white/90 text-navy text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                    {item.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-navy text-sm mb-1">{item.name}</h3>
                  <p className="text-navy/55 text-xs">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
