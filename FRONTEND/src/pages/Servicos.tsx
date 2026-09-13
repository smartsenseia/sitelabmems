import { motion } from "framer-motion";
import { OrganicCircle } from "../components/ui/OrbDecorations";
import { useLang } from "../context/LangContext";

const SERVICES = [
  {
    title: { pt: "Microfabricação de Precisão", en: "Precision Microfabrication" },
    icon: "🔬",
    color: "bg-indigo",
    tagline: { pt: "FEMTOPRINT — fabricação em vidro por laser de femtossegundo", en: "FEMTOPRINT — femtosecond laser glass fabrication" },
    desc: {
      pt: "Fabricação e selagem de dispositivos de vidro por tecnologia laser de femtossegundo (FEMTOPRINT), com resolução de até 3 μm e geometrias complexas 2D/3D. Capaz de gravar microestruturas em vidro, quartzo e polímeros, habilitando dispositivos lab-on-chip com geometrias impossíveis por fotolitografia convencional.",
      en: "Fabrication and sealing of glass devices using femtosecond laser technology (FEMTOPRINT), with resolution down to 3 μm and complex 2D/3D geometries. Capable of engraving complex microstructures in glass, quartz and polymers, enabling lab-on-chip devices with geometries impossible by conventional photolithography.",
    },
    specs: [
      { label: { pt: "Resolução", en: "Resolution" }, value: "até / down to 3 μm" },
      { label: { pt: "Materiais", en: "Materials" }, value: "Vidro, Quartzo, PMMA" },
      { label: { pt: "Geometria", en: "Geometry" }, value: "2D/3D complexa" },
      { label: { pt: "Tecnologia", en: "Technology" }, value: "FEMTOPRINT Gen 2" },
    ],
    applications: {
      pt: ["Lab-on-chip", "Micromodelos de reservatório", "Sensores ópticos", "Microcanais 3D"],
      en: ["Lab-on-chip", "Reservoir micromodels", "Optical sensors", "3D microchannels"],
    },
  },
  {
    title: { pt: "Prototipagem e Manufatura Avançada", en: "Prototyping and Advanced Manufacturing" },
    icon: "🏗️",
    color: "bg-coral",
    tagline: { pt: "Microfresamento e impressão 3D metálica para componentes funcionais", en: "Micromilling and metal 3D printing for functional components" },
    desc: {
      pt: "Usinagem por microfresamento e manufatura aditiva, incluindo impressão 3D metálica, para protótipos, componentes funcionais e dispositivos customizados. Produção de trocadores de calor compactos, conectores microfluídicos e peças de geometria complexa em aço inoxidável, ligas de titânio e superligas de níquel.",
      en: "Micromachining using micromilling and additive manufacturing, including metal 3D printing, for prototypes, functional components and custom-designed devices. Production of compact heat exchangers, microfluidic connectors and complex-geometry parts in stainless steel, titanium alloys and nickel superalloys.",
    },
    specs: [
      { label: { pt: "Materiais", en: "Materials" }, value: "316L, Ti64, IN718" },
      { label: { pt: "Resolução", en: "Resolution" }, value: "50–100 µm" },
      { label: { pt: "Volume máx.", en: "Max volume" }, value: "250 × 250 × 300 mm" },
      { label: { pt: "Rugosidade Ra", en: "Surface Ra" }, value: "< 5 µm" },
    ],
    applications: {
      pt: ["Trocadores de calor compactos", "Conectores microfluídicos", "Protótipos customizados", "Peças aeroespaciais"],
      en: ["Compact heat exchangers", "Microfluidic connectors", "Custom prototypes", "Aerospace parts"],
    },
  },
  {
    title: { pt: "Cromatografia Gasosa e Líquida", en: "Gas and Liquid Chromatography" },
    icon: "⚗️",
    color: "bg-lime",
    tagline: { pt: "Separação, identificação e quantificação de compostos", en: "Separation, identification and quantification of compounds" },
    desc: {
      pt: "Serviços de cromatografia gasosa e líquida para separação, identificação e quantificação de compostos presentes em amostras líquidas e gasosas. Análise composicional completa de óleos crus, gases naturais e fluidos produzidos, incluindo análise SARA e determinação de propriedades PVT.",
      en: "Gas and liquid chromatography services for the separation, identification and quantification of compounds present in liquid and gaseous samples. Full compositional analysis of crude oils, natural gases and produced fluids, including SARA analysis and PVT property determination.",
    },
    specs: [
      { label: { pt: "Técnica", en: "Technique" }, value: "GC-MS / GC-FID / HPLC" },
      { label: { pt: "Detecção", en: "Detection" }, value: "sensibilidade ppb" },
      { label: { pt: "Compostos", en: "Compounds" }, value: "C1 a / to C40+" },
      { label: { pt: "Tempo de análise", en: "Analysis time" }, value: "30–90 min" },
    ],
    applications: {
      pt: ["Análise SARA", "Propriedades PVT", "Análise de fluidos de reservatório", "QA/QC"],
      en: ["SARA analysis", "PVT properties", "Reservoir fluid analysis", "QA/QC"],
    },
  },
  {
    title: { pt: "Porometria", en: "Porometry" },
    icon: "🔭",
    color: "bg-indigo",
    tagline: { pt: "Caracterização do tamanho de poros por porômetro", en: "Pore size characterization using a porometer" },
    desc: {
      pt: "Caracterização do tamanho de poros e da distribuição de tamanho de poros, incluindo o maior diâmetro de poro (ponto de bolha), utilizando porômetro. O serviço permite avaliar a estrutura porosa, a uniformidade e a integridade de membranas e outros materiais porosos — essencial para a seleção de membranas em projetos de tratamento de água.",
      en: "Characterization of pore size and pore size distribution, including the largest pore diameter, known as the bubble point, using a porometer. This service enables the evaluation of the porous structure, uniformity and integrity of membranes and other porous materials — critical for membrane selection in water treatment projects.",
    },
    specs: [
      { label: { pt: "Técnica", en: "Technique" }, value: "Porometria de ponto de bolha" },
      { label: { pt: "Faixa de poros", en: "Pore range" }, value: "0,02 – 500 µm" },
      { label: { pt: "Amostras", en: "Samples" }, value: "Membranas, filtros, meios porosos" },
      { label: { pt: "Saída", en: "Output" }, value: "Curvas de distribuição de poros" },
    ],
    applications: {
      pt: ["Seleção de membranas", "Tratamento de água", "Rochas reservatório", "Filtros e catalisadores"],
      en: ["Membrane selection", "Water treatment", "Reservoir rock", "Filters and catalysts"],
    },
  },
];

export default function Servicos() {
  const { lang, t } = useLang();

  return (
    <div>
      <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
        <OrganicCircle size={500} color="#6B5CE7" opacity={0.1} blur={100} className="-right-20 -top-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-coral text-xs font-bold uppercase tracking-[0.2em] mb-3">
              {t("Tecnologia Avançada", "Advanced Technology")}
            </p>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6">
              {t("Serviços", "Services")}
            </h1>
            <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
              {t(
                "Oferecemos serviços especializados de fabricação, análise e caracterização para pesquisadores e parceiros industriais.",
                "We offer specialized fabrication, analysis and characterization services for researchers and industrial partners."
              )}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="bg-white rounded-2xl overflow-hidden border border-navy/5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`${service.color} p-6 flex items-center gap-4`}>
                  <span className="text-4xl">{service.icon}</span>
                  <div>
                    <h3 className="text-white font-extrabold text-xl">{service.title[lang]}</h3>
                    <p className="text-white/70 text-sm">{service.tagline[lang]}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-navy/65 text-sm leading-relaxed mb-6">{service.desc[lang]}</p>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {service.specs.map((spec, j) => (
                      <div key={j} className="bg-surface rounded-xl p-3">
                        <p className="text-navy/40 text-[10px] font-bold uppercase tracking-widest mb-1">{spec.label[lang]}</p>
                        <p className="text-navy font-bold text-sm">{spec.value}</p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <p className="text-navy/40 text-[10px] font-bold uppercase tracking-widest mb-2">
                      {t("Aplicações", "Applications")}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.applications[lang].map((app) => (
                        <span key={app} className="bg-navy/5 text-navy/60 text-xs font-medium px-3 py-1 rounded-lg">
                          {app}
                        </span>
                      ))}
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
