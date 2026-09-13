import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { OrganicCircle } from "../components/ui/OrbDecorations";
import LogoTicker from "../components/ui/LogoTicker";
import CounterSection from "../components/ui/AnimatedCounter";
import FpsoHero from "../components/ui/FpsoHero";
import { useLang } from "../context/LangContext";

const TRL_LEVELS = [
  { level: 1, label: "Basic principles", color: "#6B5CE7", phase: "Concept" },
  { level: 2, label: "Concept formulated", color: "#6B5CE7", phase: "Concept" },
  { level: 3, label: "Proof of concept", color: "#6B5CE7", phase: "Proof of Concept" },
  { level: 4, label: "Lab validation", color: "#E85D3C", phase: "Proof of Concept" },
  { level: 5, label: "Relevant validation", color: "#E85D3C", phase: "Validation" },
  { level: 6, label: "System demo", color: "#E85D3C", phase: "Validation" },
  { level: 7, label: "Operational demo", color: "#D4E157", phase: "Demonstration" },
  { level: 8, label: "Full system", color: "#D4E157", phase: "Demonstration" },
];

const CASES_BY_TRL: Record<number, { title: string; tag: string }[]> = {
  1: [{ title: "Low-Carbon Hydrogen Platform", tag: "Hidrogênio Verde" }],
  2: [{ title: "Low-Carbon Hydrogen Platform", tag: "Hidrogênio Verde" }],
  3: [
    { title: "Low-Carbon Hydrogen Platform", tag: "Hidrogênio Verde" },
    { title: "Blue Energy — Reverse Electrodialysis (RED)", tag: "Energia Renovável" },
  ],
  4: [
    { title: "Blue Energy — Reverse Electrodialysis (RED)", tag: "Energia Renovável" },
    { title: "Micro and Mini Heat Exchangers", tag: "Eficiência Energética" },
    { title: "Water–Energy Platform", tag: "Água / Energia" },
  ],
  5: [
    { title: "EOR: Micromodels (MiMo)", tag: "Petróleo & Gás" },
    { title: "Exhaust Heat Recovery (WHRU)", tag: "Eficiência Energética" },
  ],
  6: [
    { title: "EOR: Micromodels (MiMo)", tag: "Petróleo & Gás" },
    { title: "Low-Carbon Hydrogen Platform", tag: "Hidrogênio Verde" },
    { title: "Digital Twins and AI", tag: "IA & Dados" },
  ],
  7: [
    { title: "Exhaust Heat Recovery (WHRU)", tag: "Eficiência Energética" },
    { title: "Digital Twins and AI", tag: "IA & Dados" },
  ],
  8: [
    { title: "Water–Energy Platform", tag: "Água / Energia" },
    { title: "Digital Twins and AI", tag: "IA & Dados" },
  ],
};

const SECTORS = [
  { slug: "oleo-gas", icon: "⛽", title: { pt: "Óleo & Gás", en: "Oil & Gas" }, desc: { pt: "EOR, água produzida, FPSO, WHRU, cogeração", en: "EOR, produced water, FPSO, WHRU, cogeneration" }, highlight: true },
  { slug: "energia", icon: "⚡", title: { pt: "Energia & Utilities", en: "Energy & Utilities" }, desc: { pt: "Hidrogênio verde, Blue Energy, eficiência térmica", en: "Green hydrogen, Blue Energy, thermal efficiency" }, highlight: false },
  { slug: "defesa", icon: "⚓", title: { pt: "Defesa & Naval", en: "Defense & Naval" }, desc: { pt: "Dessalinização, sistemas compactos, Marinha", en: "Desalination, compact systems, Navy" }, highlight: false },
  { slug: "ambiente", icon: "🌿", title: { pt: "Meio Ambiente", en: "Environment" }, desc: { pt: "Tratamento de água, remediação, monitoramento", en: "Water treatment, remediation, monitoring" }, highlight: false },
  { slug: "industria", icon: "🏭", title: { pt: "Indústria Geral", en: "General Industry" }, desc: { pt: "Microfabricação, IA industrial, processos térmicos", en: "Microfabrication, industrial AI, thermal processes" }, highlight: false },
];

function fadeIn(delay = 0) {
  return { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay, duration: 0.6 } };
}

export default function Home() {
  const [activeTrl, setActiveTrl] = useState<number | null>(null);
  const { lang, t } = useLang();

  const filteredCases = activeTrl !== null ? (CASES_BY_TRL[activeTrl] ?? []) : [];

  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative min-h-screen bg-navy flex items-center overflow-hidden">
        <OrganicCircle size={700} color="#6B5CE7" opacity={0.12} blur={140} className="-top-40 -right-40" />
        <OrganicCircle size={450} color="#E85D3C" opacity={0.08} blur={100} className="bottom-0 -left-20" />
        <OrganicCircle size={250} color="#D4E157" opacity={0.06} blur={80} className="top-1/3 left-1/3" />

        {/* subtle grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/20 via-transparent to-navy" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}
              className="flex items-center gap-3 mb-7">
              <span className="w-10 h-px bg-lime" />
              <span className="text-lime text-[11px] font-bold uppercase tracking-[0.22em]">
                {t("Laboratório de Nano e Microfluídica — COPPE/UFRJ", "Nano & Microfluidics Lab — COPPE/UFRJ")}
              </span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
              className="text-5xl sm:text-6xl lg:text-6xl xl:text-7xl font-black text-white leading-[1.02] tracking-tight mb-7">
              {t("Pesquisa que vira", "Research that")}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-light via-indigo to-coral">
                {t("resultado industrial", "becomes industry results")}
              </span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.6 }}
              className="text-white/65 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl">
              {t(
                "Transformamos desafios técnicos em soluções comprovadas. Do TRL 1 ao 8 — microfluídica, gêmeos digitais e IA aplicados à indústria de energia.",
                "We turn technical challenges into proven solutions. From TRL 1 to 8 — microfluidics, digital twins and AI applied to the energy industry."
              )}
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.5 }}
              className="flex flex-wrap gap-4">
              <Link to="/oleo-gas"
                className="group flex items-center gap-3 bg-coral hover:bg-coral-light text-white font-bold px-7 py-4 rounded-xl transition-all duration-200 shadow-xl shadow-coral/25 hover:shadow-coral/40 hover:-translate-y-0.5">
                <span className="text-xl">⛽</span>
                <div className="text-left">
                  <p className="text-sm font-black leading-none">{t("Sou Empresa", "I'm a Company")}</p>
                  <p className="text-white/70 text-xs mt-0.5">{t("Quero propor um projeto", "I want to propose a project")}</p>
                </div>
              </Link>
              <Link to="/sobre"
                className="group flex items-center gap-3 border-2 border-white/25 hover:border-white/50 text-white font-bold px-7 py-4 rounded-xl transition-all duration-200 hover:bg-white/5 backdrop-blur-sm">
                <span className="text-xl">🎓</span>
                <div className="text-left">
                  <p className="text-sm font-black leading-none">{t("Sou Pesquisador", "I'm a Researcher")}</p>
                  <p className="text-white/60 text-xs mt-0.5">{t("Quero me juntar ao lab", "I want to join the lab")}</p>
                </div>
              </Link>
            </motion.div>

            {/* Stat pills */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65, duration: 0.5 }}
              className="flex flex-wrap gap-3 mt-12">
              {[
                { n: "47+", l: t("Projetos concluídos", "Completed projects") },
                { n: "12", l: t("Patentes", "Patents") },
                { n: "23+", l: t("Empresas parceiras", "Partner companies") },
              ].map((s) => (
                <div key={s.l} className="bg-white/6 border border-white/12 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
                  <span className="font-black text-white text-base">{s.n}</span>
                  <span className="text-white/50 text-xs">{s.l}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* FPSO interactive hero — desktop only */}
          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: "easeOut" }}
          >
            <FpsoHero />
          </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center pt-2">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* ── LOGO TICKER ── */}
      <LogoTicker />

      {/* ── COUNTERS ── */}
      <CounterSection lang={lang} />

      {/* ── TRL FILTER ── */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn(0)} className="text-center mb-12">
            <p className="text-coral text-xs font-bold uppercase tracking-[0.22em] mb-3">
              {t("Maturidade Tecnológica", "Technology Readiness")}
            </p>
            <h2 className="text-4xl font-black text-navy mb-3">
              {t("Selecione um nível TRL para ver os cases", "Select a TRL level to see cases")}
            </h2>
            <p className="text-navy/50 text-sm max-w-lg mx-auto">
              {t("Cada nível corresponde a uma fase de maturidade. Clique para filtrar os projetos.", "Each level corresponds to a maturity phase. Click to filter projects.")}
            </p>
          </motion.div>

          <div className="grid grid-cols-4 lg:grid-cols-8 gap-3 mb-10">
            {TRL_LEVELS.map((trl, i) => (
              <motion.button
                key={trl.level}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                onClick={() => setActiveTrl(activeTrl === trl.level ? null : trl.level)}
                className={`group rounded-2xl p-4 text-center border-2 transition-all duration-200 ${
                  activeTrl === trl.level
                    ? "border-transparent scale-105 shadow-lg"
                    : "border-transparent bg-white hover:scale-105 hover:shadow-md"
                }`}
                style={activeTrl === trl.level ? { background: trl.color, borderColor: trl.color } : {}}
              >
                <div className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center font-black text-sm"
                  style={{ background: activeTrl === trl.level ? "rgba(255,255,255,0.2)" : trl.color, color: trl.level >= 7 ? "#1E1B4B" : "#fff" }}>
                  {trl.level}
                </div>
                <p className={`text-[10px] leading-tight font-semibold ${activeTrl === trl.level ? "text-white" : "text-navy/60"}`}>
                  {trl.label}
                </p>
                <p className={`text-[9px] mt-1 font-bold uppercase tracking-wide ${activeTrl === trl.level ? "text-white/70" : "text-navy/30"}`}>
                  {trl.phase}
                </p>
              </motion.button>
            ))}
          </div>

          {/* Case results */}
          {activeTrl !== null && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
              {filteredCases.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredCases.map((c) => (
                    <Link key={c.title} to="/cases"
                      className="bg-white rounded-2xl p-6 border border-navy/8 hover:shadow-lg hover:shadow-navy/8 transition-all group">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="bg-coral text-white text-[10px] font-bold px-2 py-0.5 rounded-full">TRL {activeTrl}</span>
                        <span className="bg-surface text-navy/60 text-[10px] font-medium px-2 py-0.5 rounded-full">{c.tag}</span>
                      </div>
                      <h3 className="font-bold text-navy text-sm group-hover:text-indigo transition-colors">{c.title}</h3>
                      <p className="text-indigo text-xs font-semibold mt-3 group-hover:underline">
                        {t("Ver case completo →", "View full case →")}
                      </p>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 bg-white rounded-2xl border border-navy/8">
                  <p className="text-navy/40 text-sm">
                    {t("Nenhum case público neste nível ainda — entre em contato para projetos customizados.", "No public cases at this level yet — contact us for custom projects.")}
                  </p>
                  <Link to="/propor-projeto" className="inline-block mt-4 bg-coral text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-coral-light transition-colors">
                    {t("Propor um projeto neste TRL", "Propose a project at this TRL")}
                  </Link>
                </div>
              )}
            </motion.div>
          )}

          {activeTrl === null && (
            <p className="text-center text-navy/35 text-sm py-4">
              {t("↑ Clique em um nível para filtrar", "↑ Click a level to filter")}
            </p>
          )}
        </div>
      </section>

      {/* ── 5 SECTORS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn(0)} className="mb-12">
            <p className="text-coral text-xs font-bold uppercase tracking-[0.22em] mb-3">
              {t("Setores de Atuação", "Industry Sectors")}
            </p>
            <h2 className="text-4xl font-black text-navy">
              {t("Onde atuamos", "Where we operate")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SECTORS.map((sector, i) => (
              <motion.div
                key={sector.slug}
                {...fadeIn(i * 0.1)}
              >
                <Link
                  to={sector.slug === "oleo-gas" ? "/oleo-gas" : `/expertise`}
                  className={`block rounded-2xl p-6 h-full border-2 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl group ${
                    sector.highlight
                      ? "bg-navy border-navy text-white hover:shadow-navy/25"
                      : "bg-surface border-navy/6 hover:border-indigo/30 hover:shadow-navy/8"
                  }`}
                >
                  {sector.highlight && (
                    <span className="inline-block bg-coral text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest mb-3">
                      {t("Destaque", "Featured")}
                    </span>
                  )}
                  <div className="text-3xl mb-4">{sector.icon}</div>
                  <h3 className={`font-black text-base mb-2 ${sector.highlight ? "text-white" : "text-navy group-hover:text-indigo transition-colors"}`}>
                    {lang === "pt" ? sector.title.pt : sector.title.en}
                  </h3>
                  <p className={`text-xs leading-relaxed ${sector.highlight ? "text-white/60" : "text-navy/55"}`}>
                    {lang === "pt" ? sector.desc.pt : sector.desc.en}
                  </p>
                  {sector.highlight && (
                    <p className="text-lime text-xs font-bold mt-4 group-hover:underline">
                      {t("Ver soluções →", "View solutions →")}
                    </p>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COORDENADORA QUOTE ── */}
      <section className="py-20 bg-navy relative overflow-hidden">
        <OrganicCircle size={500} color="#6B5CE7" opacity={0.1} blur={100} className="-right-20 top-0" />
        <OrganicCircle size={300} color="#D4E157" opacity={0.06} blur={80} className="-left-10 bottom-0" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div {...fadeIn(0)}>
            <span className="text-5xl text-indigo-light opacity-50 font-serif">"</span>
            <blockquote className="text-2xl sm:text-3xl font-bold text-white leading-snug mt-2 mb-6">
              {t(
                "Nossa pesquisa começa na física dos poros e termina nos resultados operacionais da indústria. Essa é a ponte que construímos.",
                "Our research begins in the physics of pores and ends in industrial operational results. That is the bridge we build."
              )}
            </blockquote>
            <cite className="not-italic">
              <p className="text-coral font-bold">Profa. Carolina Naveira-Cotta</p>
              <p className="text-white/40 text-sm mt-1">{t("Coordenadora do LabMEMS — COPPE/UFRJ", "LabMEMS Coordinator — COPPE/UFRJ")}</p>
            </cite>
          </motion.div>
        </div>
      </section>

      {/* ── CASES HIGHLIGHT ── */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn(0)} className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <p className="text-coral text-xs font-bold uppercase tracking-[0.22em] mb-3">
                {t("Resultados Comprovados", "Proven Results")}
              </p>
              <h2 className="text-4xl font-black text-navy">
                {t("Cases em destaque", "Featured cases")}
              </h2>
            </div>
            <Link to="/cases" className="text-indigo font-bold text-sm hover:text-indigo-light transition-colors">
              {t("Ver todos os cases →", "See all cases →")}
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: "Water–Energy Platform", trl: 8, tag: t("Água / Energia", "Water / Energy"), metric: "TRL 4→8" },
              { title: "EOR: Micromodels (MiMo)", trl: 6, tag: "Petróleo & Gás", metric: "Pore-scale WAG" },
              { title: "Blue Energy — RED", trl: 4, tag: t("Energia Renovável", "Renewable Energy"), metric: "RED/ED platform" },
              { title: "Low-Carbon H₂ Platform", trl: 6, tag: t("Hidrogênio Verde", "Green Hydrogen"), metric: "TRL 1→6" },
            ].map((c, i) => (
              <motion.div key={c.title} {...fadeIn(i * 0.1)}>
                <Link to="/cases"
                  className="block bg-white rounded-2xl p-6 border border-navy/6 hover:shadow-lg hover:shadow-navy/8 transition-all group h-full">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-coral text-white text-[10px] font-black px-2 py-0.5 rounded-full">TRL {c.trl}</span>
                    <span className="bg-surface text-navy/60 text-[10px] px-2 py-0.5 rounded-full">{c.tag}</span>
                  </div>
                  <h3 className="font-bold text-navy text-sm mb-3 group-hover:text-indigo transition-colors">{c.title}</h3>
                  <div className="bg-lime/20 rounded-xl px-3 py-2 inline-block">
                    <p className="text-navy font-black text-sm">{c.metric}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 bg-navy relative overflow-hidden">
        <OrganicCircle size={600} color="#6B5CE7" opacity={0.12} blur={120} className="-bottom-40 -right-40" />
        <OrganicCircle size={400} color="#E85D3C" opacity={0.08} blur={100} className="-top-20 -left-20" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeIn(0)}>
            <p className="text-coral text-xs font-bold uppercase tracking-[0.22em] mb-4">
              {t("Pronto para começar?", "Ready to start?")}
            </p>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-5 leading-tight">
              {t("Transforme seu desafio técnico em projeto de P&D", "Transform your technical challenge into an R&D project")}
            </h2>
            <p className="text-white/55 mb-8">
              {t("Da concepção ao resultado — trabalhamos com contratos via COPPETEC, modelos ANP e bilaterais.", "From conception to results — we work with COPPETEC contracts, ANP and bilateral models.")}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/propor-projeto"
                className="bg-coral hover:bg-coral-light text-white font-black px-8 py-4 rounded-xl text-base transition-all shadow-xl shadow-coral/25 hover:shadow-coral/40 hover:-translate-y-0.5">
                {t("Proponha um Projeto", "Propose a Project")}
              </Link>
              <Link to="/oleo-gas"
                className="border-2 border-white/25 hover:border-white/50 text-white font-bold px-8 py-4 rounded-xl text-base transition-all hover:bg-white/5">
                {t("Soluções Óleo & Gás", "Oil & Gas Solutions")}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
