import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OrganicCircle } from "../components/ui/OrbDecorations";
import { useLang } from "../context/LangContext";

const POSTS = [
  {
    slug: "trl-scale-oil-gas",
    date: "5 Set 2026",
    category: "Metodologia",
    readTime: "8 min",
    title: "TRL 1 ao 8: como a escala de maturidade tecnológica estrutura projetos de P&D em O&G",
    excerpt: "A escala Technology Readiness Level (TRL) é mais do que uma burocracia de agências de fomento — é uma ferramenta de gestão de risco para projetos industriais. Entenda como aplicar TRL para acelerar a jornada da ideia ao campo.",
    img: "https://images.unsplash.com/photo-1727461553668-45322401f863?w=700&h=440&fit=crop&auto=format",
    tags: ["TRL", "P&D", "Gestão"],
    featured: true,
  },
  {
    slug: "eor-micromodelos",
    date: "22 Ago 2026",
    category: "Pesquisa",
    readTime: "12 min",
    title: "Micromodelos de carbonatos: visualizando a recuperação de petróleo em escala de poros",
    excerpt: "Fabricamos réplicas transparentes de rochas carbonáticas do pré-sal para observar, em tempo real, como polímeros e surfactantes deslocam o petróleo a nível molecular. Resultados surpreendem especialistas.",
    img: "https://images.unsplash.com/photo-1651776651282-fef8477df33a?w=700&h=440&fit=crop&auto=format",
    tags: ["EOR", "Microfluídica", "Pré-Sal"],
    featured: false,
  },
  {
    slug: "pinns-cfd",
    date: "10 Ago 2026",
    category: "Tecnologia",
    readTime: "10 min",
    title: "PINNs: quando física e IA se unem para criar gêmeos digitais 1.000× mais rápidos",
    excerpt: "Redes neurais físico-informadas (Physics-Informed Neural Networks) aprendem as equações de Navier-Stokes e entregam predições de escoamento em milissegundos — habilitando otimização em tempo real de processos industriais.",
    img: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=700&h=440&fit=crop&auto=format",
    tags: ["IA", "PINNs", "CFD", "Gêmeo Digital"],
    featured: false,
  },
  {
    slug: "clausula-anp-rd",
    date: "28 Jul 2026",
    category: "Negócios",
    readTime: "6 min",
    title: "Cláusula ANP de P&D: como transformar obrigação regulatória em vantagem competitiva",
    excerpt: "A obrigação de investir 1% do faturamento bruto em P&D pode parecer custo — mas empresas inteligentes a transformam em diferencial tecnológico. Entenda como estruturar projetos para extrair o máximo retorno.",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700&h=440&fit=crop&auto=format",
    tags: ["ANP", "P&D", "Contratos"],
    featured: false,
  },
  {
    slug: "femtoprint-lab-chip",
    date: "15 Jul 2026",
    category: "Infraestrutura",
    readTime: "7 min",
    title: "FEMTOPRINT: gravando microcanais em vidro com resolução de 200 nm para lab-on-chip",
    excerpt: "O sistema FEMTOPRINT de segunda geração do LabMEMS permite fabricar dispositivos microfluídicos em vidro com geometrias impossíveis por fotolitografia convencional. Aplicações em diagnósticos, sensores e análise de fluidos de reservatório.",
    img: "https://images.unsplash.com/photo-1581093577421-f561a654a353?w=700&h=440&fit=crop&auto=format",
    tags: ["FEMTOPRINT", "Microfabricação", "Lab-on-Chip"],
    featured: false,
  },
  {
    slug: "blue-energy-brazil",
    date: "3 Jul 2026",
    category: "Pesquisa",
    readTime: "9 min",
    title: "Energia azul no Brasil: por que a foz do Rio Amazonas é o maior gerador de energia inexplorado do mundo",
    excerpt: "O Brasil tem 7.500 km de costa e dezenas de rios caudalosos despejando água doce no oceano. Cada litro que se mistura com a água salgada carrega 2.3 kJ de energia osmótica. Como capturá-la com eletrodiálise reversa microfluídica?",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&h=440&fit=crop&auto=format",
    tags: ["Blue Energy", "RED", "Energia Renovável"],
    featured: false,
  },
];

const CATS = ["Todos", "Pesquisa", "Tecnologia", "Metodologia", "Negócios", "Infraestrutura"];

export default function Blog() {
  const [cat, setCat] = useState("Todos");
  const { t } = useLang();

  const filtered = cat === "Todos" ? POSTS : POSTS.filter((p) => p.category === cat);
  const featured = filtered.find((p) => p.featured) || filtered[0];
  const rest = filtered.filter((p) => p.slug !== featured?.slug);

  const catColors: Record<string, string> = {
    Pesquisa: "bg-indigo/10 text-indigo",
    Tecnologia: "bg-coral/10 text-coral",
    Metodologia: "bg-lime/25 text-navy",
    Negócios: "bg-navy/8 text-navy/60",
    Infraestrutura: "bg-indigo/8 text-indigo",
  };

  return (
    <div>
      <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
        <OrganicCircle size={500} color="#6B5CE7" opacity={0.1} blur={100} className="-right-20 -top-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-coral text-xs font-bold uppercase tracking-[0.22em] mb-3">
              {t("Conhecimento em Aberto", "Open Knowledge")}
            </p>
            <h1 className="text-5xl sm:text-6xl font-black text-white mb-5">Blog</h1>
            <p className="text-white/55 text-lg max-w-2xl leading-relaxed">
              {t(
                "Artigos técnicos, análises de mercado e bastidores da pesquisa em microfluídica e energia.",
                "Technical articles, market analysis and behind-the-scenes of microfluidics and energy research."
              )}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {CATS.map((c) => (
              <button key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  cat === c ? "bg-indigo text-white" : "bg-white text-navy/60 border border-navy/10 hover:text-navy"
                }`}>
                {c}
              </button>
            ))}
          </div>

          <AnimatePresence mode="popLayout">
            {/* Featured */}
            {featured && (
              <motion.article key={featured.slug} layout
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="bg-white rounded-2xl overflow-hidden border border-navy/6 shadow-sm mb-8 grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto bg-navy/10">
                  <img src={featured.img} alt={featured.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-r from-navy/20 to-transparent" />
                  <span className="absolute top-4 left-4 bg-coral text-white text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-wide">
                    {t("Em destaque", "Featured")}
                  </span>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-4">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${catColors[featured.category] || "bg-surface text-navy/60"}`}>
                      {featured.category}
                    </span>
                    <span className="text-navy/35 text-xs">{featured.date}</span>
                    <span className="text-navy/35 text-xs">· {featured.readTime}</span>
                  </div>
                  <h2 className="text-xl font-black text-navy mb-3 leading-snug">{featured.title}</h2>
                  <p className="text-navy/55 text-sm leading-relaxed mb-5">{featured.excerpt}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {featured.tags.map((tag) => (
                      <span key={tag} className="bg-surface text-navy/50 text-[10px] font-medium px-2 py-0.5 rounded-full">{tag}</span>
                    ))}
                  </div>
                  <button className="text-indigo font-bold text-sm hover:text-indigo-light transition-colors self-start">
                    {t("Ler artigo completo →", "Read full article →")}
                  </button>
                </div>
              </motion.article>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post, i) => (
                <motion.article key={post.slug} layout
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }} transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="bg-white rounded-2xl overflow-hidden border border-navy/6 hover:shadow-lg hover:shadow-navy/6 transition-all group cursor-pointer">
                  <div className="relative h-44 bg-navy/5">
                    <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${catColors[post.category] || "bg-surface text-navy/60"}`}>
                        {post.category}
                      </span>
                      <span className="text-navy/35 text-xs">{post.date}</span>
                      <span className="text-navy/35 text-xs">· {post.readTime}</span>
                    </div>
                    <h3 className="font-bold text-navy text-sm leading-snug mb-2 group-hover:text-indigo transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-navy/50 text-xs leading-relaxed line-clamp-3">{post.excerpt}</p>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="bg-surface text-navy/40 text-[9px] font-medium px-1.5 py-0.5 rounded-full">{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
