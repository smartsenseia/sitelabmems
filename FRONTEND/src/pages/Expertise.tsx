import { motion } from "framer-motion";
import { OrganicCircle } from "../components/ui/OrbDecorations";
import { useLang } from "../context/LangContext";

const AREAS = [
  {
    n: "01",
    title: { pt: "Tratamento de Água Produzida e Correntes Complexas", en: "Produced Water and Complex Stream Treatment" },
    icon: "💧",
    color: "bg-indigo",
    desc: {
      pt: "Tratamento de águas complexas (água produzida, água salobra, hipersalina, efluentes industriais) utilizando separação por membranas, recuperação de calor e controle/simulação. Integração com fontes térmicas como solar, motores, turbinas e sistemas híbridos para entrega de água tratada com eficiência energética e circularidade.",
      en: "Treatment of complex waters (produced water, brackish water, hypersaline water, waste streams and industrial streams) using membrane separation, heat recovery and control/simulation. Integration of thermal sources such as solar, engines, turbines and hybrid systems to deliver treated water, energy efficiency and circularity.",
    },
    tags: ["Água Produzida / Produced Water", "Separação por Membrana / Membrane Separation", "Recuperação de Calor / Heat Recovery", "Circularidade / Circularity"],
    projects: { pt: ["Plataforma Água–Energia — Petrobras", "Sistemas de Membrana — Shell"], en: ["Water-Energy Platform — Petrobras", "Membrane Systems — Shell"] },
  },
  {
    n: "02",
    title: { pt: "Meios Porosos, Reservatórios e Recuperação Avançada", en: "Porous Media, Reservoirs and Enhanced Recovery" },
    icon: "🪨",
    color: "bg-coral",
    desc: {
      pt: "A recuperação avançada de petróleo (EOR) depende da compreensão detalhada dos mecanismos de deslocamento multifásico em escala de poros. O LabMEMS integra microfabricação a laser, testes WAG, modificação de superfície e testes em condições HPHT para caracterização visual e quantitativa dos mecanismos de recuperação.",
      en: "Enhanced oil recovery (EOR) depends on detailed understanding of multiphase displacement mechanisms at pore scale. LabMEMS integrates laser microfabrication, water-alternating-gas (WAG) tests, surface modification and testing under HPHT conditions for visual and quantitative characterization of recovery mechanisms.",
    },
    tags: ["EOR", "Escala de Poros / Pore-Scale", "Testes WAG / WAG Tests", "HPHT", "Micromodelos / Micromodels"],
    projects: { pt: ["MiMo EOR — Petrobras", "QatarEnergy P&D"], en: ["MiMo EOR — Petrobras", "QatarEnergy P&D"] },
  },
  {
    n: "03",
    title: { pt: "Microfabricação, Microssistemas e Processos Avançados", en: "Microfabrication, Microsystems and Advanced Processes" },
    icon: "🔬",
    color: "bg-lime",
    desc: {
      pt: "Fabricação e selagem de dispositivos de vidro por tecnologia laser de femtossegundo (FEMTOPRINT), com resolução de até 3 μm e geometrias complexas 2D/3D. Usinagem por microfresamento e manufatura aditiva, incluindo impressão 3D metálica, para protótipos, componentes funcionais e dispositivos customizados.",
      en: "Fabrication and sealing of glass devices using femtosecond laser technology (FEMTOPRINT), with resolution down to 3 μm and complex 2D/3D geometries. Micromachining using micromilling and additive manufacturing, including metal 3D printing, for prototypes, functional components and custom-designed devices.",
    },
    tags: ["FEMTOPRINT", "Laser Femtossegundo / Femtosecond Laser", "Impressão 3D / 3D Printing", "Lab-on-Chip"],
    projects: { pt: ["Microdiapositivos de Vidro", "Microtrocadores Metálicos 3D"], en: ["Glass Microdevices", "Metal 3D Heat Exchangers"] },
  },
  {
    n: "04",
    title: { pt: "Inteligência Artificial, Análise de Dados e Gêmeos Digitais", en: "Artificial Intelligence, Data Analysis and Digital Twins" },
    icon: "🤖",
    color: "bg-indigo",
    desc: {
      pt: "Infraestrutura de monitoramento e controle em escala industrial com expertise em acoplamento ciberfísico entre dados de planta, gêmeos digitais e algoritmos de inteligência artificial. Permite validar em ambiente relevante o que a maioria dos laboratórios realiza apenas em simulação — via PINNs, controle adaptativo e detecção de anomalias.",
      en: "Industrial-scale monitoring and control infrastructure with expertise in cyber-physical coupling between plant data, digital twins and artificial intelligence algorithms. Allows validation in a relevant environment of what most laboratories perform only in simulation — through PINNs, adaptive control and anomaly detection.",
    },
    tags: ["PINNs", "Gêmeos Digitais / Digital Twins", "IA / AI", "Ciberfísico / Cyber-Physical"],
    projects: { pt: ["DigitalFlow — TotalEnergies", "Controle de Planta com IA — Shell"], en: ["DigitalFlow — TotalEnergies", "AI Plant Control — Shell"] },
  },
  {
    n: "05",
    title: { pt: "Eficiência Energética, Recuperação de Calor e Engenharia Circular", en: "Energy Efficiency, Heat Recovery and Circular Engineering" },
    icon: "⚡",
    color: "bg-coral",
    desc: {
      pt: "Caracterização termo-hidráulica de dissipadores de calor em microcanais e unidades de recuperação de calor de exaustão (WHRU) acopladas a microturbinas a gás para cogeração. Testes térmicos em condições reais de exaustão (gases a até 550°C), testes de desempenho de diferentes geometrias de trocadores e aquisição de dados em tempo real para balanços de energia.",
      en: "Thermo-hydraulic characterization of microchannel heat sinks and waste heat recovery units (WHRU) coupled to gas microturbines for cogeneration. Thermal tests under real exhaust conditions (gases up to 550°C), performance testing of different heat-exchanger geometries, and real-time data acquisition for energy balances.",
    },
    tags: ["WHRU", "Cogeração / Cogeneration", "Trocadores de Calor / Heat Exchangers", "Eficiência Térmica / Thermal Efficiency"],
    projects: { pt: ["WHRU Offshore — Petrobras", "Trocadores Compactos — GE"], en: ["WHRU Offshore — Petrobras", "Compact HX — GE"] },
  },
  {
    n: "06",
    title: { pt: "Modelagem, Simulação, Problemas Inversos e Otimização", en: "Modeling, Simulation, Inverse Problems and Optimization" },
    icon: "📊",
    color: "bg-lime",
    desc: {
      pt: "Desenvolvimento e aplicação da Técnica da Transformada Integral Generalizada (GITT) para soluções analítico-numéricas de problemas de transporte. Gêmeos digitais calibrados com dados de planta, redes neurais físico-informadas (PINNs) e otimização Bayesiana para decisões rastreáveis e orientadas por dados em sistemas industriais complexos.",
      en: "Development and application of the Generalized Integral Transform Technique (GITT) for analytical-numerical solutions of transport problems. Digital twins calibrated with plant data, physics-informed neural networks (PINNs) and Bayesian optimization for traceable, data-driven decisions in complex industrial systems.",
    },
    tags: ["GITT", "PINNs", "Problemas Inversos / Inverse Problems", "Otimização Bayesiana / Bayesian Optimization"],
    projects: { pt: ["Plataforma GITT", "Simulação Multiescala"], en: ["GITT Platform", "MultiScale Simulation"] },
  },
  {
    n: "07",
    title: { pt: "Garantia de Escoamento e Fenômenos de Transporte", en: "Flow Assurance and Transport Phenomena" },
    icon: "🌊",
    color: "bg-indigo",
    desc: {
      pt: "Conversão de energia de gradiente de salinidade em eletricidade por membranas de troca iônica (Eletrodiálise Reversa, RED). Plataformas de hidrogênio de baixo carbono integrando eletrolisadores sem membrana, células AEM/PEM e reforma líquida de compostos renováveis. Combina eletroquímica, microfabricação, instrumentação, controle e simulação.",
      en: "Conversion of salinity-gradient energy into electricity using ion-exchange membranes (Reverse Electrodialysis, RED). Development of low-carbon hydrogen platforms integrating membraneless electrolyzers, AEM/PEM cells and liquid reforming of renewable compounds. Combines electrochemistry, microfabrication, instrumentation, control and simulation.",
    },
    tags: ["RED", "Energia Azul / Blue Energy", "H₂ Verde / Green H₂", "Eletrólise / Electrolysis"],
    projects: { pt: ["Blue Energy RED", "Plataforma H₂ de Baixo Carbono"], en: ["Blue Energy RED", "Low-Carbon H₂ Platform"] },
  },
];

export default function Expertise() {
  const { lang, t } = useLang();

  return (
    <div>
      <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
        <OrganicCircle size={500} color="#6B5CE7" opacity={0.1} blur={100} className="-right-20 -top-20" />
        <OrganicCircle size={300} color="#E85D3C" opacity={0.08} blur={80} className="left-0 bottom-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-coral text-xs font-bold uppercase tracking-[0.2em] mb-3">
              {t("Pesquisa & Inovação", "Research & Innovation")}
            </p>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6">
              {t("Áreas de Expertise", "Areas of Expertise")}
            </h1>
            <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
              {t(
                "Nossas capacidades integram ciência fundamental, desenvolvimento experimental, simulação computacional e análise de dados para transformar problemas industriais complexos em rotas tecnológicas testáveis e aplicáveis.",
                "Our capabilities integrate fundamental science, experimental development, computational simulation and data analysis to transform complex industrial problems into testable, traceable and applicable technological routes."
              )}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {AREAS.map((area, i) => (
              <motion.div
                key={area.n}
                initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl p-8 border border-navy/5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="flex-shrink-0 flex items-start gap-5">
                    <span className="text-3xl font-black text-navy/10 tabular-nums w-12">{area.n}</span>
                    <div className={`w-14 h-14 ${area.color} rounded-full flex items-center justify-center text-2xl flex-shrink-0`}>
                      {area.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-navy mb-3">{area.title[lang]}</h3>
                    <p className="text-navy/60 leading-relaxed mb-5">{area.desc[lang]}</p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {area.tags.map((tag) => (
                        <span key={tag} className="bg-surface text-navy/60 text-xs font-medium px-3 py-1 rounded-full border border-navy/10">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div>
                      <p className="text-xs text-navy/40 font-semibold uppercase tracking-widest mb-2">
                        {t("Projetos Associados", "Associated Projects")}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {area.projects[lang].map((p) => (
                          <span key={p} className="bg-indigo/10 text-indigo text-xs font-semibold px-3 py-1 rounded-lg">
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
