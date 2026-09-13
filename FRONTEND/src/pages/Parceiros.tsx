import { motion } from "framer-motion";
import { OrganicCircle } from "../components/ui/OrbDecorations";
import { useLang } from "../context/LangContext";

const PARTNERS = [
  {
    category: { pt: "Instituições Sede", en: "Host Institutions" },
    items: [
      { name: "UFRJ", desc: { pt: "Universidade Federal do Rio de Janeiro — instituição sede", en: "Universidade Federal do Rio de Janeiro — host university" }, type: "Academia" },
      { name: "COPPE/UFRJ", desc: { pt: "Instituto Alberto Luiz Coimbra de Pós-Graduação e Pesquisa em Engenharia", en: "Instituto Alberto Luiz Coimbra — graduate engineering research institute" }, type: "Academia" },
      { name: "Politécnica UFRJ", desc: { pt: "Escola Politécnica — escola de graduação em engenharia", en: "Escola Politécnica — undergraduate engineering school" }, type: "Academia" },
      { name: "Eng. Mecânica", desc: { pt: "Programa de Engenharia Mecânica (PEM) — departamento sede do LabMEMS", en: "Programa de Engenharia Mecânica (PEM) — LabMEMS home department" }, type: "Academia" },
    ],
  },
  {
    category: { pt: "Parceiros Financiadores (Indústria)", en: "Funding Partners (Industry)" },
    items: [
      { name: "Petrobras", desc: { pt: "Principal parceiro industrial — múltiplos projetos de P&D regulatório ANP em água produzida, EOR e garantia de escoamento", en: "Largest industrial partner — multiple ANP R&D regulatory projects across produced water, EOR and flow assurance" }, type: "Indústria" },
      { name: "Shell", desc: { pt: "Projetos em IA aplicada a EOR e eficiência energética offshore", en: "Projects in AI applied to EOR and offshore energy efficiency" }, type: "Indústria" },
      { name: "Galp", desc: { pt: "Pesquisa em meios porosos e recuperação de petróleo em campos do pré-sal", en: "Research in porous media and oil recovery in pre-salt fields" }, type: "Indústria" },
      { name: "TotalEnergies", desc: { pt: "Desenvolvimento de gêmeos digitais para plantas industriais e unidades de GNL", en: "Development of digital twins for industrial plants and LNG units" }, type: "Indústria" },
      { name: "QatarEnergy", desc: { pt: "Estudos de escoamento em reservatórios carbonáticos do Oriente Médio", en: "Flow studies in carbonate reservoirs of the Middle East" }, type: "Indústria" },
      { name: "General Electric", desc: { pt: "Parceria em trocadores de calor compactos e turbomaquinaria", en: "Partnership in compact heat exchangers and turbomachinery" }, type: "Indústria" },
    ],
  },
  {
    category: { pt: "Agências de Fomento", en: "Funding Agencies" },
    items: [
      { name: "CNPq", desc: { pt: "Conselho Nacional de Desenvolvimento Científico e Tecnológico — bolsas e auxílios à pesquisa", en: "Conselho Nacional de Desenvolvimento Científico e Tecnológico — research grants and fellowships" }, type: "Fomento" },
      { name: "CAPES", desc: { pt: "Coordenação de Aperfeiçoamento de Pessoal de Nível Superior — bolsas de pós-graduação", en: "Coordenação de Aperfeiçoamento de Pessoal de Nível Superior — graduate scholarships" }, type: "Fomento" },
      { name: "FAPERJ", desc: { pt: "Fundação Carlos Chagas Filho de Amparo à Pesquisa do Estado do Rio de Janeiro", en: "Fundação Carlos Chagas Filho de Amparo à Pesquisa do Estado do Rio de Janeiro" }, type: "Fomento" },
      { name: "Finep", desc: { pt: "Financiadora de Estudos e Projetos — projetos de inovação tecnológica", en: "Financiadora de Estudos e Projetos — technology innovation projects" }, type: "Fomento" },
    ],
  },
  {
    category: { pt: "Colaboradores Institucionais", en: "Institutional Collaborators" },
    items: [
      { name: "UFF", desc: { pt: "Universidade Federal Fluminense — parceiro de colaboração em pesquisa", en: "Universidade Federal Fluminense — research collaboration partner" }, type: "Governo" },
      { name: "UERJ", desc: { pt: "Universidade do Estado do Rio de Janeiro — colaborador institucional", en: "Universidade do Estado do Rio de Janeiro — institutional collaborator" }, type: "Governo" },
      { name: "Marinha do Brasil", desc: { pt: "Projetos em energia azul e sistemas de dessalinização compactos", en: "Projects in blue energy and compact desalination systems" }, type: "Governo" },
      { name: "IPqM", desc: { pt: "Instituto de Pesquisas da Marinha — instituto de pesquisa naval", en: "Instituto de Pesquisas da Marinha — naval research institute" }, type: "Governo" },
      { name: "COPPETEC", desc: { pt: "Fundação COPPETEC — gestão administrativa de contratos de P&D com a indústria", en: "Fundação COPPETEC — administrative management of R&D contracts with industry" }, type: "Governo" },
    ],
  },
];

const typeColors: Record<string, string> = {
  Academia: "bg-indigo/10 text-indigo",
  Indústria: "bg-coral/10 text-coral",
  Fomento: "bg-lime/30 text-navy",
  Governo: "bg-navy/10 text-navy",
};

const typeLabels: Record<string, { pt: string; en: string }> = {
  Academia: { pt: "Academia", en: "Academia" },
  Indústria: { pt: "Indústria", en: "Industry" },
  Fomento: { pt: "Fomento", en: "Funding" },
  Governo: { pt: "Governo", en: "Government" },
};

export default function Parceiros() {
  const { lang, t } = useLang();

  return (
    <div>
      <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
        <OrganicCircle size={500} color="#6B5CE7" opacity={0.1} blur={100} className="-right-20 -top-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-coral text-xs font-bold uppercase tracking-[0.2em] mb-3">
              {t("Ecossistema de Inovação", "Innovation Ecosystem")}
            </p>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6">
              {t("Parceiros", "Partners")}
            </h1>
            <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
              {t(
                "Uma rede de parceiros estratégicos que conecta ciência fundamental à inovação industrial de impacto real.",
                "A network of strategic partners connecting fundamental science to real-impact industrial innovation."
              )}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {PARTNERS.map((group, ci) => (
              <motion.div
                key={ci}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.1, duration: 0.6 }}
              >
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-navy/40 mb-6 border-b border-navy/10 pb-3">
                  {group.category[lang]}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.items.map((partner, i) => (
                    <motion.div
                      key={partner.name}
                      initial={{ opacity: 0, scale: 0.96 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07, duration: 0.4 }}
                      className="bg-white rounded-2xl p-6 border border-navy/5 hover:shadow-md transition-shadow flex items-start gap-4"
                    >
                      <div className="w-12 h-12 bg-navy/5 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="font-extrabold text-navy text-xs text-center leading-tight px-1">
                          {partner.name.slice(0, 4)}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-navy text-sm">{partner.name}</h3>
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${typeColors[partner.type]}`}>
                            {typeLabels[partner.type][lang]}
                          </span>
                        </div>
                        <p className="text-navy/55 text-xs leading-relaxed">{partner.desc[lang]}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
