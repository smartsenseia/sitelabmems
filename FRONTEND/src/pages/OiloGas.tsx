import { motion } from "framer-motion";
import { Link } from "react-router";
import { OrganicCircle } from "../components/ui/OrbDecorations";
import { useLang } from "../context/LangContext";

function fadeIn(delay = 0) {
  return { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay, duration: 0.6 } };
}

const CHALLENGES = [
  {
    icon: "💧",
    title: "Água Produzida",
    desc: "Separação e tratamento de altos volumes de água produzida em operações offshore. Redução de OPEX e conformidade regulatória.",
    metric: "−40% custo tratamento",
  },
  {
    icon: "🪨",
    title: "EOR em Carbonatos",
    desc: "Recuperação avançada de petróleo em reservatórios carbonáticos heterogêneos via polymer flooding, surfactante e nanopartículas.",
    metric: "+18% fator de recuperação",
  },
  {
    icon: "🌊",
    title: "Escoamento Multifásico",
    desc: "Gestão de regimes de escoamento em risers e dutos. Prevenção de golfadas e otimização de linhas de produção.",
    metric: "Golfadas eliminadas em 87%",
  },
  {
    icon: "🔥",
    title: "WHRU Offshore",
    desc: "Recuperação de calor residual de turbinas a gás em plataformas. Ciclos ORC e integração com sistemas de cogeração.",
    metric: "35% calor recuperado",
  },
  {
    icon: "⚡",
    title: "Cogeração em FPSO",
    desc: "Otimização de sistemas de geração e distribuição de energia em unidades flutuantes. Redução de emissões de CO₂.",
    metric: "−28% emissões CO₂",
  },
  {
    icon: "⚗️",
    title: "H₂ em FPSO / Blue H₂",
    desc: "Produção de hidrogênio de baixo carbono a partir de gás de cabeça de poço. Eletrolisadores compactos para integração offshore.",
    metric: "TRL 3 → 6 em 36 meses",
  },
];

const CASES = [
  { title: "Water-Energy Nexus", trl: 7, partners: ["Petrobras", "FAPERJ"], metric: "−40% OPEX tratamento" },
  { title: "EOR MiMo Digital Twin", trl: 5, partners: ["Petrobras", "QatarEnergy"], metric: "+18% recuperação" },
  { title: "WHRU Offshore Compacto", trl: 6, partners: ["Petrobras", "Shell"], metric: "35% heat recovery" },
  { title: "Low-Carbon H₂ em FPSO", trl: 3, partners: ["FAPERJ", "Finep"], metric: "−40% custo/kg H₂" },
];

const CONTRACT_MODELS = [
  { icon: "🏛️", title: "Cláusula ANP P&D", desc: "Obrigação de 1% do faturamento bruto para P&D. Gestão pela COPPETEC com auditoria ANP." },
  { icon: "🤝", title: "Contrato Bilateral", desc: "Projetos customizados via Fundação COPPETEC. Flexibilidade em escopo, prazo e propriedade intelectual." },
  { icon: "📋", title: "Editais EMBRAPII / FINEP", desc: "Projetos com funding compartilhado. Matching de recursos com benefícios fiscais." },
];

export default function OiloGas() {
  const { t } = useLang();

  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative pt-32 pb-24 bg-navy overflow-hidden">
        <OrganicCircle size={600} color="#6B5CE7" opacity={0.12} blur={120} className="-right-32 -top-20" />
        <OrganicCircle size={350} color="#E85D3C" opacity={0.08} blur={90} className="-left-10 bottom-0" />
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-px bg-lime" />
              <span className="text-lime text-[11px] font-bold uppercase tracking-[0.22em]">
                {t("Setor Estratégico", "Strategic Sector")}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-5xl">⛽</span>
                  <div>
                    <span className="bg-coral text-white text-xs font-black px-3 py-1 rounded-full">
                      {t("Destaque", "Featured Sector")}
                    </span>
                  </div>
                </div>
                <h1 className="text-5xl sm:text-6xl font-black text-white mb-5 leading-tight">
                  {t("Soluções para", "Solutions for")}
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-coral to-indigo-light">
                    {t("Óleo & Gás", "Oil & Gas")}
                  </span>
                </h1>
                <p className="text-white/60 text-lg leading-relaxed mb-8">
                  {t(
                    "Pesquisa aplicada em escala de poros, gêmeos digitais e microfluídica para os desafios mais complexos da produção offshore — com validação TRL e rastreabilidade de resultados.",
                    "Applied research at pore scale, digital twins and microfluidics for the most complex offshore production challenges — with TRL validation and result traceability."
                  )}
                </p>

                <div className="flex flex-wrap gap-3 mb-8">
                  {["Credenciado ANP", "Contratos COPPETEC", "ISO 9001", "Equipe > 30 pesquisadores"].map((badge) => (
                    <span key={badge} className="border border-white/15 text-white/60 text-xs font-medium px-3 py-1.5 rounded-full">
                      {badge}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  <Link to="/propor-projeto"
                    className="bg-coral hover:bg-coral-light text-white font-black px-7 py-3.5 rounded-xl transition-all shadow-xl shadow-coral/25 hover:-translate-y-0.5">
                    {t("Propor Projeto O&G →", "Propose O&G Project →")}
                  </Link>
                  <a href="#portfolio-pdf"
                    className="border-2 border-white/20 hover:border-white/40 text-white font-bold px-7 py-3.5 rounded-xl transition-all hover:bg-white/5 flex items-center gap-2">
                    <span>📄</span>
                    {t("Download Portfólio PDF", "Download Portfolio PDF")}
                  </a>
                </div>
              </div>

              {/* Stats panel */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { n: "28", s: t("anos em O&G", "years in O&G"), c: "bg-coral/15 border-coral/20" },
                  { n: "TRL 1–8", s: t("cobertura completa", "full coverage"), c: "bg-indigo/15 border-indigo/20" },
                  { n: "6", s: t("desafios cobertos", "covered challenges"), c: "bg-lime/15 border-lime/20" },
                  { n: "4", s: t("modelos contratuais", "contract models"), c: "bg-white/5 border-white/10" },
                ].map((stat) => (
                  <div key={stat.s} className={`${stat.c} border rounded-2xl p-6 text-center`}>
                    <p className="text-3xl font-black text-white mb-1">{stat.n}</p>
                    <p className="text-white/50 text-xs">{stat.s}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CHALLENGES ── */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn(0)} className="mb-12">
            <p className="text-coral text-xs font-bold uppercase tracking-[0.22em] mb-3">
              {t("Desafios que Resolvemos", "Challenges We Solve")}
            </p>
            <h2 className="text-4xl font-black text-navy">
              {t("6 frentes de inovação para O&G", "6 innovation fronts for O&G")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CHALLENGES.map((ch, i) => (
              <motion.div key={ch.title} {...fadeIn(i * 0.08)}
                className="bg-white rounded-2xl p-7 border border-navy/6 hover:shadow-lg hover:shadow-navy/8 hover:border-indigo/20 transition-all group">
                <div className="text-3xl mb-5">{ch.icon}</div>
                <h3 className="font-black text-navy text-lg mb-3 group-hover:text-indigo transition-colors">{ch.title}</h3>
                <p className="text-navy/55 text-sm leading-relaxed mb-5">{ch.desc}</p>
                <div className="bg-lime/20 rounded-xl px-4 py-2.5 inline-block">
                  <p className="text-navy font-black text-sm">{ch.metric}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AUTO-FILTERED CASES ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn(0)} className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <p className="text-coral text-xs font-bold uppercase tracking-[0.22em] mb-3">
                {t("Comprovado em Campo", "Proven in Field")}
              </p>
              <h2 className="text-4xl font-black text-navy">
                {t("Cases Óleo & Gás", "Oil & Gas Cases")}
              </h2>
            </div>
            <Link to="/cases" className="text-indigo font-bold text-sm hover:text-indigo-light transition-colors">
              {t("Ver todos os cases →", "See all cases →")}
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CASES.map((c, i) => (
              <motion.div key={c.title} {...fadeIn(i * 0.1)}>
                <Link to="/cases"
                  className="block bg-surface rounded-2xl p-6 border border-navy/6 hover:shadow-lg hover:shadow-navy/8 transition-all group h-full">
                  <span className="bg-coral text-white text-[10px] font-black px-2 py-0.5 rounded-full">TRL {c.trl}</span>
                  <h3 className="font-bold text-navy text-sm mt-3 mb-3 group-hover:text-indigo transition-colors leading-snug">{c.title}</h3>
                  <div className="bg-lime/20 rounded-xl px-3 py-2 mb-4 inline-block">
                    <p className="text-navy font-black text-xs">{c.metric}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {c.partners.map((p) => (
                      <span key={p} className="bg-white border border-navy/10 text-navy/50 text-[10px] px-2 py-0.5 rounded-full">{p}</span>
                    ))}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTRACT MODELS ── */}
      <section className="py-20 bg-navy relative overflow-hidden">
        <OrganicCircle size={400} color="#6B5CE7" opacity={0.1} blur={90} className="-left-20 top-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div {...fadeIn(0)} className="text-center mb-12">
            <p className="text-coral text-xs font-bold uppercase tracking-[0.22em] mb-3">
              {t("Como Contratar", "How to Contract")}
            </p>
            <h2 className="text-4xl font-black text-white">
              {t("Modelos contratuais", "Contract models")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {CONTRACT_MODELS.map((m, i) => (
              <motion.div key={m.title} {...fadeIn(i * 0.1)}
                className="bg-white/6 border border-white/10 rounded-2xl p-7 hover:bg-white/10 transition-colors">
                <span className="text-3xl block mb-4">{m.icon}</span>
                <h3 className="font-black text-white text-base mb-3">{m.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeIn(0.3)} className="text-center">
            <Link to="/propor-projeto"
              className="inline-flex items-center gap-3 bg-coral hover:bg-coral-light text-white font-black px-10 py-4 rounded-xl text-lg transition-all shadow-xl shadow-coral/25 hover:shadow-coral/40 hover:-translate-y-0.5">
              <span>🚀</span>
              {t("Propor Projeto Óleo & Gás", "Propose Oil & Gas Project")}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── PORTFOLIO DOWNLOAD ── */}
      <section id="portfolio-pdf" className="py-16 bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeIn(0)}
            className="bg-white rounded-2xl p-10 border border-navy/8 shadow-sm">
            <span className="text-5xl block mb-5">📄</span>
            <h3 className="text-2xl font-black text-navy mb-3">
              {t("Portfólio Óleo & Gás 2026", "Oil & Gas Portfolio 2026")}
            </h3>
            <p className="text-navy/55 text-sm mb-6 leading-relaxed">
              {t(
                "Documento completo com capacidades, cases, equipe e modelos contratuais do LabMEMS para o setor de O&G.",
                "Complete document with LabMEMS capabilities, cases, team and contract models for the O&G sector."
              )}
            </p>
            <button
              className="bg-navy hover:bg-navy-light text-white font-bold px-8 py-3.5 rounded-xl transition-colors shadow-md flex items-center gap-2 mx-auto"
              onClick={() => alert("PDF disponível sob solicitação — entre em contato pelo formulário.")}
            >
              <span>⬇️</span>
              {t("Baixar PDF gratuito", "Download free PDF")}
            </button>
            <p className="text-navy/35 text-xs mt-3">
              {t("Sem cadastro necessário", "No registration required")}
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
