import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router";
import { OrganicCircle } from "../components/ui/OrbDecorations";
import { useLang } from "../context/LangContext";

const CASES = [
  {
    id: "water-energy",
    title: { pt: "Plataforma Água–Energia", en: "Water–Energy Platform" },
    subtitle: { pt: "Tratamento de águas complexas com separação por membranas, recuperação de calor e operação em múltiplas escalas", en: "Treatment of complex waters with membrane separation, heat recovery and operation at multiple scales" },
    trl: 8,
    tag: { pt: "Água / Energia", en: "Water / Energy" },
    sector: "O&G / Ambiental",
    icon: "💧⚡",
    partners: ["Petrobras", "FAPERJ"],
    challenge: { pt: "Tratar águas complexas com alta salinidade e composição variável utilizando energia térmica disponível ou residual. As plataformas geram grandes volumes de água produzida, correntes salobras e hipersalinas que exigem soluções integradas combinando separação, recuperação de calor e circularidade.", en: "Treat complex waters with high salinity and variable composition by using available or waste thermal energy. Platforms generate large volumes of produced water, brackish and hypersaline streams that require integrated solutions combining separation, heat recovery and circularity." },
    capabilities: {
      pt: ["Separação por membranas, recuperação de calor, instrumentação e controle", "Operação e simulação em múltiplas escalas (bancada ao campo)", "Integração com fontes térmicas: solar, motores, turbinas, PVT/HCPV, sistemas híbridos", "Reuso, produção de água potável e redução de descarte"],
      en: ["Membrane separation, heat recovery, instrumentation and control", "Operation and simulation at multiple scales (bench to field)", "Integration with thermal sources: solar, engines, turbines, PVT/HCPV, hybrid systems", "Reuse, potable-water production and disposal reduction"],
    },
    results: [
      { metric: "TRL 4", label: { pt: "Testes de tratabilidade e seleção de membrana", en: "Treatability tests and membrane selection" } },
      { metric: "TRL 6", label: { pt: "Demonstração integrada água–energia", en: "Integrated water–energy demonstration" } },
      { metric: "TRL 8", label: { pt: "Sistema de operação móvel em campo", en: "Mobile field operation system" } },
      { metric: "Área 01", label: { pt: "Plataforma Água & Energia", en: "Water & Energy Platform" } },
    ],
    trls: [1, 2, 3, 4, 5, 6, 7, 8],
  },
  {
    id: "eor-mimo",
    title: { pt: "EOR: Micromodelos (MiMo)", en: "EOR: Micromodels (MiMo)" },
    subtitle: { pt: "Microfabricação a laser, testes WAG e deposição em condições HPHT", en: "Laser fabrication, WAG tests and deposition under HPHT conditions" },
    trl: 6,
    tag: { pt: "Petróleo & Gás", en: "Oil & Gas" },
    sector: "O&G",
    icon: "🪨🔬",
    partners: ["Petrobras", "QatarEnergy", "ANP"],
    challenge: { pt: "A recuperação avançada de petróleo (EOR) depende da compreensão detalhada dos mecanismos de deslocamento multifásico em escala de poros. O LabMEMS integra microfabricação a laser, testes WAG, modificação de superfície e testes HPHT para caracterização visual e quantitativa dos mecanismos de recuperação.", en: "Enhanced oil recovery (EOR) depends on detailed understanding of multiphase displacement mechanisms at pore scale. LabMEMS integrates laser microfabrication, WAG tests, surface modification and HPHT testing for visual and quantitative characterization of recovery mechanisms." },
    capabilities: {
      pt: ["Microfabricação a laser (FEMTOPRINT) — micromodelos de vidro com alta resolução e precisão geométrica", "Micromodelos com geometrias porosas reproduzindo a complexidade de rochas reservatório em 2D/3D", "Testes WAG em escala de poros — visualização direta do deslocamento água–óleo–gás", "Testes HPHT — reprodução de condições representativas de reservatório para avaliação de EOR"],
      en: ["Laser microfabrication (FEMTOPRINT) — glass micromodels with high resolution and geometric precision", "Micromodels with porous geometries reproducing complexity of reservoir rocks in 2D/3D", "Pore-scale WAG tests — direct visualization of water–oil–gas displacement", "HPHT tests — reproduction of representative reservoir conditions for EOR evaluation"],
    },
    results: [
      { metric: "Micromodelos", label: { pt: "fabricados sob especificação", en: "fabricated to specification" } },
      { metric: "Testes WAG", label: { pt: "imagens e vídeos de testes multifásicos", en: "images and videos of multiphase tests" } },
      { metric: "HPHT", label: { pt: "capacidade de alta pressão e alta temperatura", en: "high pressure and high temperature capability" } },
      { metric: "Área 02", label: { pt: "Meios Porosos & Recuperação Avançada", en: "Porous Media & Enhanced Recovery" } },
    ],
    trls: [1, 2, 3, 4, 5, 6],
  },
  {
    id: "digital-twins-ai",
    title: { pt: "Gêmeos Digitais e IA em Ambiente Relevante", en: "Digital Twins and AI in a Relevant Environment" },
    subtitle: { pt: "Acoplamento ciberfísico entre dados de planta, gêmeos digitais e algoritmos de inteligência artificial", en: "Cyber-physical coupling between plant data, digital twins and artificial intelligence algorithms" },
    trl: 8,
    tag: { pt: "IA & Dados", en: "AI & Data" },
    sector: "Transversal",
    icon: "🤖📊",
    partners: ["TotalEnergies", "Shell", "Finep"],
    challenge: { pt: "Reduzir o risco de escalonamento tecnológico: os modelos devem ser confrontados com dados operacionais reais antes do investimento em campo. A infraestrutura de monitoramento e controle em escala industrial permite validar em ambiente relevante o que a maioria dos laboratórios realiza apenas em simulação.", en: "Reduce technology scale-up risk: models must be confronted with real operating data before field investment. Industrial-scale monitoring and control infrastructure allows validation in a relevant environment of what most laboratories perform only in simulation." },
    capabilities: {
      pt: ["Monitoramento e controle em escala industrial com instrumentação e aquisição de dados em tempo real", "Gêmeos digitais e redes neurais físico-informadas (PINNs)", "Controle adaptativo e detecção de anomalias com integração a sistemas supervisórios", "Acoplamento ciberfísico planta–modelo para otimização orientada por IA"],
      en: ["Industrial-scale monitoring and control with real-time instrumentation and data acquisition", "Digital twins and physics-informed neural networks (PINNs)", "Adaptive control and anomaly detection with integration to supervisory systems", "Plant–model cyber-physical coupling for AI-driven optimization"],
    },
    results: [
      { metric: "TRL 6", label: { pt: "Sistema integrado em ambiente relevante", en: "Integrated system in a relevant environment" } },
      { metric: "TRL 7", label: { pt: "Demonstração em escala de planta", en: "Plant-scale demonstration" } },
      { metric: "TRL 8", label: { pt: "Operação qualificada com gestão orientada a dados", en: "Qualified operation with data-driven management" } },
      { metric: "Área 04", label: { pt: "IA, Análise de Dados & Gêmeos Digitais", en: "AI, Data Analysis & Digital Twins" } },
    ],
    trls: [1, 2, 3, 4, 5, 6, 7, 8],
  },
  {
    id: "heat-exchangers",
    title: { pt: "Micro e Mini Trocadores de Calor", en: "Micro and Mini Heat Exchangers" },
    subtitle: { pt: "Caracterização termo-hidráulica de dissipadores de calor em microcanais para recuperação de calor e resfriamento de alto fluxo", en: "Thermo-hydraulic characterization of microchannel heat sinks for heat recovery and high-heat-flux cooling" },
    trl: 4,
    tag: { pt: "Eficiência Energética", en: "Energy Efficiency" },
    sector: "O&G / Indústria",
    icon: "🔥❄️",
    partners: ["GE Baker Hughes", "Petrobras", "CNPq"],
    challenge: { pt: "Transferência de calor em dissipadores de microcanais sob condições controladas: caracterização térmica, cálculo de parâmetros físicos e simulação de cenários operacionais reais — incluindo posicionamento angulado e integração em sistemas compactos.", en: "Heat transfer in microchannel heat sinks under controlled conditions: thermal characterization, calculation of physical parameters and simulation of real operating scenarios — including angled positioning and compact system integration." },
    capabilities: {
      pt: ["Caracterização termo-hidráulica com controle térmico de precisão", "Sensores de pressão de alta precisão e termopares tipo-T", "Testes com carga térmica controlada e estrutura angulada", "Determinação de resistência térmica, coeficiente de transferência de calor, queda de pressão e efetividade"],
      en: ["Thermo-hydraulic characterization with precision thermal control", "High-accuracy pressure sensors and type-T thermocouples", "Tests with controlled thermal load and angled structure", "Determination of thermal resistance, heat-transfer coefficient, pressure drop and effectiveness"],
    },
    results: [
      { metric: "Térmica", label: { pt: "caracterização de dissipadores compactos", en: "characterization of compact heat sinks" } },
      { metric: "Pressão", label: { pt: "medição de queda de pressão e testes de vazão", en: "pressure drop measurement and flow-rate tests" } },
      { metric: "Termográfico", label: { pt: "monitoramento e simulação de rastreamento solar", en: "monitoring and solar-tracking simulation" } },
      { metric: "TRL 3–4", label: { pt: "Caracterização termo-hidráulica", en: "Thermo-hydraulic characterization" } },
    ],
    trls: [1, 2, 3, 4],
  },
  {
    id: "whru",
    title: { pt: "Recuperação de Calor de Exaustão (WHRU)", en: "Exhaust Heat Recovery (WHRU)" },
    subtitle: { pt: "Unidades de recuperação de calor residual acopladas a microturbinas a gás para cogeração", en: "Waste heat recovery units coupled to gas microturbines for cogeneration" },
    trl: 7,
    tag: { pt: "Eficiência Energética", en: "Energy Efficiency" },
    sector: "O&G",
    icon: "⚡🔄",
    partners: ["Petrobras", "Shell", "CAPES"],
    challenge: { pt: "O calor dos gases de exaustão que seria perdido é convertido em energia útil para cogeração e integração com processos térmicos como dessalinização — aumentando a eficiência global e reduzindo emissões.", en: "Heat from exhaust gases that would otherwise be lost is converted into useful energy for cogeneration and integration with thermal processes such as desalination — increasing overall efficiency and reducing emissions." },
    capabilities: {
      pt: ["Testes térmicos em condições reais de exaustão (gases a até 550°C)", "Testes de desempenho de diferentes geometrias de trocadores", "Medição de vazão, pressão diferencial e perfis de temperatura", "Aquisição e processamento de dados em tempo real para balanços de energia"],
      en: ["Thermal tests under real exhaust conditions (gases up to 550°C)", "Performance tests of different heat-exchanger geometries", "Measurement of flow rate, differential pressure and temperature profiles", "Real-time data acquisition and processing for energy balances"],
    },
    results: [
      { metric: "WHRU", label: { pt: "testes de eficiência e avaliação de queda de pressão", en: "efficiency tests and pressure-drop assessment" } },
      { metric: "Mapeamento", label: { pt: "térmico da exaustão", en: "thermal mapping of the exhaust" } },
      { metric: "Controle", label: { pt: "validação de rotinas de controle térmico", en: "validation of thermal-control routines" } },
      { metric: "TRL 4–7", label: { pt: "Unidades de recuperação de calor de exaustão", en: "Exhaust heat recovery units" } },
    ],
    trls: [1, 2, 3, 4, 5, 6, 7],
  },
  {
    id: "blue-energy",
    title: { pt: "Energia Azul — Eletrodiálise Reversa (RED)", en: "Blue Energy — Reverse Electrodialysis (RED)" },
    subtitle: { pt: "Conversão de energia de gradiente de salinidade em eletricidade por membranas de troca iônica", en: "Conversion of salinity-gradient energy into electricity using ion-exchange membranes" },
    trl: 4,
    tag: { pt: "Energia Renovável", en: "Renewable Energy" },
    sector: "Energia / Naval",
    icon: "🌊🔋",
    partners: ["Marinha do Brasil", "FAPERJ", "CNPq"],
    challenge: { pt: "A diferença de salinidade entre correntes industriais descartadas contém uma fonte de energia normalmente dissipada — energia azul. A RED converte essa energia química em eletricidade pelo transporte seletivo de íons.", en: "The salinity difference between industrial streams that are currently discarded contains a source of energy that is usually dissipated — blue energy. RED converts this chemical energy into electricity through the selective transport of ions." },
    capabilities: {
      pt: ["Avaliação de potência e eficiência: concentrações, vazões, cargas e membranas", "Plataforma modular que também opera como eletrodiálise (ED) para dessalinização", "Integração com osmose reversa, destilação por membrana e nanofiltração", "Dados para dimensionamento de unidade piloto e validação de modelo"],
      en: ["Power and efficiency assessment: concentrations, flow rates, loads and membranes", "Modular platform that also operates as electrodialysis (ED) for desalination", "Integration with reverse osmosis, membrane distillation and nanofiltration", "Data for pilot-unit sizing and model validation"],
    },
    results: [
      { metric: "Troca iônica", label: { pt: "teste de membranas e curvas de potência", en: "membrane testing and power curves" } },
      { metric: "Piloto", label: { pt: "dimensionamento e projeto de sistema híbrido", en: "sizing and hybrid system design" } },
      { metric: "Modular", label: { pt: "plataforma RED/ED para energia e dessalinização", en: "RED/ED platform for energy and desalination" } },
      { metric: "TRL 3–4", label: { pt: "Área 07 — Fenômenos de Transporte", en: "Area 07 — Flow Assurance" } },
    ],
    trls: [1, 2, 3, 4],
  },
  {
    id: "hydrogen",
    title: { pt: "Plataforma de Hidrogênio de Baixo Carbono", en: "Low-Carbon Hydrogen Platform" },
    subtitle: { pt: "Produção, Integração Térmica e Modelagem Inteligente de Sistemas para Geração de Hidrogênio", en: "Production, Thermal Integration, and Intelligent Modeling of Systems for Hydrogen Generation" },
    trl: 6,
    tag: { pt: "Hidrogênio Verde", en: "Green Hydrogen" },
    sector: "Energia",
    icon: "⚗️🌿",
    partners: ["FAPERJ", "Finep", "CNPq"],
    challenge: { pt: "Produzir H₂ de baixo carbono com menor custo e menor dependência de materiais críticos. Integrar água, energia e calor residual em rotas compatíveis com a indústria. Reduzir o risco tecnológico em células, materiais e operação por meio de desenvolvimento de múltiplas rotas.", en: "Produce low-carbon H₂ with lower cost and reduced dependence on critical materials. Integrate water, energy and waste heat into industry-compatible pathways. Reduce technological risk in cells, materials and operation through multi-route development." },
    capabilities: {
      pt: ["Eletrolisadores sem membrana e comparação com células PEM/AEM", "Microrreatores e reforma em fase líquida de etanol e glicerol", "Integração térmica e recuperação de calor residual", "Modelagem, PINNs e problemas inversos para otimização de gêmeo digital"],
      en: ["Membraneless electrolyzers and comparison with PEM/AEM cells", "Microreactors and liquid-phase reforming of ethanol and glycerol", "Thermal integration and waste-heat recovery", "Modeling, PINNs and inverse problems for digital twin optimization"],
    },
    results: [
      { metric: "TRL 1–3", label: { pt: "Conceito, células e microrreatores", en: "Concept, cells and microreactors" } },
      { metric: "TRL 3–4", label: { pt: "Testes integrados em bancada", en: "Integrated bench-scale tests" } },
      { metric: "TRL 4–6", label: { pt: "Integração térmica e aplicação futura", en: "Thermal integration and future application" } },
      { metric: "Área 07", label: { pt: "Produção de H₂ de baixo carbono", en: "Low-carbon H₂ production" } },
    ],
    trls: [1, 2, 3, 4, 5, 6],
  },
];

export default function Cases() {
  const [selected, setSelected] = useState(CASES[0]);
  const { lang, t } = useLang();

  return (
    <div>
      <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
        <OrganicCircle size={500} color="#6B5CE7" opacity={0.1} blur={100} className="-right-20 -top-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-coral text-xs font-bold uppercase tracking-[0.22em] mb-3">
              {t("Impacto Comprovado", "Proven Impact")}
            </p>
            <h1 className="text-5xl sm:text-6xl font-black text-white mb-5">
              {t("Cases de Pesquisa", "Research Cases")}
            </h1>
            <p className="text-white/55 text-lg max-w-2xl leading-relaxed">
              {t(
                "Resultados quantitativos, rastreados por nível TRL. Do laboratório ao campo.",
                "Quantitative results, tracked by TRL level. From the laboratory to the field."
              )}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-2">
              {CASES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelected(c)}
                  className={`w-full text-left rounded-2xl p-4 border-2 transition-all duration-200 ${
                    selected.id === c.id
                      ? "bg-navy border-navy shadow-xl shadow-navy/20"
                      : "bg-white border-transparent hover:border-navy/10 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="bg-coral text-white text-[9px] font-black px-2 py-0.5 rounded-full">TRL {c.trl}</span>
                    <span className={`text-[9px] font-medium ${selected.id === c.id ? "text-white/40" : "text-navy/40"}`}>
                      {c.sector}
                    </span>
                  </div>
                  <p className={`font-bold text-sm leading-snug ${selected.id === c.id ? "text-white" : "text-navy"}`}>
                    {c.title[lang]}
                  </p>
                </button>
              ))}
            </div>

            {/* Detail */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                  className="bg-white rounded-2xl border border-navy/6 shadow-sm overflow-hidden"
                >
                  {/* Header */}
                  <div className="p-8 border-b border-navy/8">
                    <div className="flex items-start gap-4 mb-5">
                      <span className="text-4xl">{selected.icon}</span>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="bg-coral text-white text-xs font-black px-3 py-1 rounded-full">TRL {selected.trl}</span>
                          <span className="bg-surface text-navy/60 text-xs font-medium px-3 py-1 rounded-full">{selected.tag[lang]}</span>
                          <span className="bg-surface text-navy/60 text-xs font-medium px-3 py-1 rounded-full">{selected.sector}</span>
                        </div>
                        <h2 className="text-2xl font-black text-navy">{selected.title[lang]}</h2>
                        <p className="text-navy/45 text-sm mt-1">{selected.subtitle[lang]}</p>
                      </div>
                    </div>

                    {/* TRL Timeline */}
                    <div>
                      <p className="text-[10px] font-black text-navy/35 uppercase tracking-widest mb-2">
                        {t("Progresso TRL", "TRL Progress")}
                      </p>
                      <div className="flex gap-1 mb-1">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((lvl) => (
                          <div key={lvl} className={`flex-1 h-2.5 rounded-full transition-colors ${lvl <= selected.trl ? "bg-coral" : "bg-navy/8"}`} />
                        ))}
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[9px] text-navy/35">TRL 1 — {t("Básico", "Basic")}</span>
                        <span className="text-[9px] text-navy/35">TRL 8 — {t("Sistema completo", "Full system")}</span>
                      </div>
                    </div>
                  </div>

                  {/* Results grid — hero metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-navy/6">
                    {selected.results.map((r) => (
                      <div key={r.metric} className="bg-white p-5 text-center">
                        <p className="text-2xl font-black text-navy mb-1">{r.metric}</p>
                        <p className="text-navy/45 text-[10px] leading-tight">{r.label[lang]}</p>
                      </div>
                    ))}
                  </div>

                  {/* Content */}
                  <div className="p-8 space-y-7">
                    <div>
                      <h3 className="text-xs font-black text-coral uppercase tracking-widest mb-3">
                        {t("Desafio", "Challenge")}
                      </h3>
                      <p className="text-navy/65 text-sm leading-relaxed">{selected.challenge[lang]}</p>
                    </div>

                    <div>
                      <h3 className="text-xs font-black text-indigo uppercase tracking-widest mb-3">
                        {t("Capacidades Aplicadas", "Applied Capabilities")}
                      </h3>
                      <ul className="space-y-2">
                        {selected.capabilities[lang].map((cap) => (
                          <li key={cap} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo mt-1.5 flex-shrink-0" />
                            <span className="text-navy/65 text-sm">{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xs font-black text-navy/35 uppercase tracking-widest mb-3">
                        {t("Parceiros", "Partners")}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {selected.partners.map((p) => (
                          <span key={p} className="bg-surface border border-navy/10 text-navy/65 text-xs font-medium px-3 py-1.5 rounded-lg">{p}</span>
                        ))}
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-wrap gap-3 pt-2 border-t border-navy/8">
                      <Link to="/propor-projeto"
                        className="flex items-center gap-2 bg-coral hover:bg-coral-light text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-colors">
                        <span>🚀</span>
                        {t("Quero projeto assim", "I want a similar project")}
                      </Link>
                      <button
                        onClick={() => alert("One-pager disponível sob solicitação.")}
                        className="flex items-center gap-2 border border-navy/15 text-navy/70 hover:text-navy hover:border-navy/30 text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
                      >
                        <span>📄</span>
                        {t("One-pager PDF", "One-pager PDF")}
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
