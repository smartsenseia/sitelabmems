import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OrganicCircle } from "../components/ui/OrbDecorations";
import FpsoHero from "../components/ui/FpsoHero";
import { useLang } from "../context/LangContext";

const TEAM = {
  Docentes: [
    {
      name: "Profa. Carolina P. Naveira-Cotta, DSc.",
      role: "LabMEMS Coordinator",
      area: "Heat & Mass Transfer, Microfluidics, Transport Phenomena",
      bio: "LabMEMS — the Laboratory of Nano- and Microfluidics and Microsystems at COPPE/UFRJ — is dedicated to understanding transport phenomena at the nanoscale and microscale and applying this knowledge to the development of new technologies at the macroscale. Its scientific focus on heat and mass transfer processes naturally leads to applications in energy, with an emphasis on sustainability, circular economy, energy transition, and process intensification.",
      lattes: "http://lattes.cnpq.br/0225181120381785",
      initials: "CN",
      color: "bg-indigo",
    },
    {
      name: "Prof. Renato Machado Cotta",
      role: "Professor Emérito",
      area: "Método da Transformada Integral Generalizada",
      bio: "Professor Emérito da COPPE/UFRJ. Criador do Método da Transformada Integral Generalizada (GITT). Membro da Academia Brasileira de Ciências. Referência mundial em métodos analíticos-numéricos para problemas de transporte.",
      lattes: "http://lattes.cnpq.br/",
      initials: "RC",
      color: "bg-coral",
    },
  ],
  "Pós-Doutorado": [
    {
      name: "Dr. Marcos Lopes",
      role: "Pesquisador Pós-Doc",
      area: "Gêmeos Digitais e Machine Learning",
      bio: "Doutor em Engenharia Química pela USP. Pesquisa gêmeos digitais aplicados à recuperação de petróleo. Bolsista FAPERJ.",
      lattes: "http://lattes.cnpq.br/",
      initials: "ML",
      color: "bg-lime",
    },
  ],
  Doutorado: [
    {
      name: "Doutoranda Ana Beatriz Silva",
      role: "Doutoranda",
      area: "Escoamento em Meios Porosos",
      bio: "Pesquisa escoamento bifásico em micromodelos de rochas carbonáticas. Bolsista CNPq.",
      lattes: "http://lattes.cnpq.br/",
      initials: "AS",
      color: "bg-indigo",
    },
    {
      name: "Doutorando Pedro Henrique Costa",
      role: "Doutorando",
      area: "Microfabricação e FEMTOPRINT",
      bio: "Desenvolvendo técnicas de microfabricação por ablação a laser para dispositivos lab-on-chip. Bolsista CAPES.",
      lattes: "http://lattes.cnpq.br/",
      initials: "PC",
      color: "bg-coral",
    },
  ],
  Mestrado: [
    {
      name: "Mestranda Juliana Torres",
      role: "Mestranda",
      area: "Energia Azul — Eletrodiálise Reversa",
      bio: "Estuda a geração de eletricidade a partir de gradientes de salinidade utilizando membranas de troca iônica em escala microfluídica.",
      lattes: "http://lattes.cnpq.br/",
      initials: "JT",
      color: "bg-lime",
    },
  ],
  Técnicos: [
    {
      name: "Eng. Ricardo Fonseca",
      role: "Técnico de Laboratório",
      area: "Operação de Equipamentos",
      bio: "Responsável pela operação e manutenção dos equipamentos do LabMEMS, incluindo o sistema FEMTOPRINT e equipamentos de caracterização.",
      lattes: "",
      initials: "RF",
      color: "bg-navy",
    },
  ],
};

export default function Sobre() {
  const [activeTab, setActiveTab] = useState("Docentes");
  const [modalPerson, setModalPerson] = useState<null | (typeof TEAM.Docentes[0])>(null);
  const { t } = useLang();

  const allTeam = TEAM[activeTab as keyof typeof TEAM] || [];

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
        <OrganicCircle size={500} color="#6B5CE7" opacity={0.1} blur={100} className="-right-20 -top-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-coral text-xs font-bold uppercase tracking-[0.2em] mb-3">
              {t("Sobre Nós", "About Us")}
            </p>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6">
              {t("Sobre o LabMEMS", "About LabMEMS")}
            </h1>
            <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
              {t(
                "O Laboratório de Nano e Microfluídica e Microssistemas da COPPE/UFRJ — dedicado à compreensão dos fenômenos de transporte em escala nanométrica e micrométrica e à aplicação desse conhecimento no desenvolvimento de novas tecnologias em escala macroscópica.",
                "The Laboratory of Nano- and Microfluidics and Microsystems at COPPE/UFRJ — dedicated to understanding transport phenomena at the nanoscale and microscale and applying this knowledge to the development of new technologies at the macroscale."
              )}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Credenciais */}
      {/* About us text block */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <p className="text-coral text-xs font-bold uppercase tracking-[0.2em] mb-3">{t("Sobre Nós", "About Us")}</p>
              <h2 className="text-4xl font-extrabold text-navy mb-5">{t("Laboratório de Pesquisa Aplicada", "Applied Research Laboratory")}</h2>
              <p className="text-navy/65 leading-relaxed mb-4">
                {t(
                  "O LabMEMS é um laboratório de pesquisa aplicada no PEM/COPPE/UFRJ, dedicado ao desenvolvimento de tecnologias em microfluídica, microssistemas, fenômenos de transporte, processos de separação, manufatura avançada, simulação computacional e inteligência artificial.",
                  "LabMEMS is an applied research laboratory within PEM/COPPE/UFRJ, dedicated to developing technologies in microfluidics, microsystems, transport phenomena, separation processes, advanced manufacturing, computational simulation and artificial intelligence."
                )}
              </p>
              <p className="text-navy/65 leading-relaxed">
                {t(
                  "Atuamos em níveis de maturidade tecnológica do TRL 1 ao TRL 8, integrando ciência fundamental, desenvolvimento experimental e demonstração tecnológica. Nosso trabalho reúne capacidades multidisciplinares para enfrentar problemas complexos de engenharia, com ênfase em aplicações em óleo e gás, dessalinização, hidrogênio, recuperação de calor, processos de manufatura e transição energética.",
                  "We operate across technology readiness levels from TRL 1 to TRL 8, integrating fundamental science, experimental development and technology demonstration. Our work brings together multidisciplinary capabilities to address complex engineering problems, with emphasis on applications in oil and gas, desalination, hydrogen, heat recovery, manufacturing processes and energy transition."
                )}
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="bg-navy rounded-2xl p-8">
                <h3 className="text-white font-extrabold text-lg mb-4">{t("Visão", "Vision")}</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  {t(
                    "Ser referência nacional e internacional em pesquisa aplicada, capaz de transformar conhecimento científico em tecnologias robustas, integradas e aplicáveis. Como laboratório da COPPE/UFRJ, buscamos contribuir não apenas com soluções tecnológicas para a indústria e a sociedade, mas também com a formação de recursos humanos altamente qualificados.",
                    "To be a national and international reference in applied research, capable of transforming scientific knowledge into robust, integrated and applicable technologies. As a laboratory within COPPE/UFRJ, we seek to contribute not only with technological solutions for industry and society, but also the training of highly qualified human resources."
                  )}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white/8 rounded-xl p-4">
                    <p className="text-coral font-bold text-xs uppercase tracking-widest mb-2">{t("Primeira Missão", "First Mission")}</p>
                    <p className="text-white/60 text-xs leading-relaxed">
                      {t(
                        "Desenvolver, validar e maturar tecnologias aplicadas a problemas complexos de engenharia combinando experimentação, simulação computacional, manufatura, instrumentação e análise de dados.",
                        "Develop, validate and mature technologies applied to complex engineering problems by combining experimentation, computational simulation, manufacturing, instrumentation and data analysis."
                      )}
                    </p>
                  </div>
                  <div className="bg-white/8 rounded-xl p-4">
                    <p className="text-lime font-bold text-xs uppercase tracking-widest mb-2">{t("Segunda Missão", "Second Mission")}</p>
                    <p className="text-white/60 text-xs leading-relaxed">
                      {t(
                        "Contribuir para a transição energética, a engenharia circular e o uso eficiente dos recursos naturais, promovendo pesquisa em recuperação de calor, processos de separação, energia renovável e tecnologias complementares.",
                        "Contribute to the energy transition, circular engineering and the efficient use of natural resources by promoting research in heat recovery, separation processes, renewable energy and complementary technologies."
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FPSO Interactive Section */}
      <section className="relative py-16 overflow-hidden" style={{ backgroundColor: "#1E1B4B" }}>
        <OrganicCircle size={500} color="#6B5CE7" opacity={0.1} blur={120} className="-left-20 -bottom-20" />
        <OrganicCircle size={350} color="#E85D3C" opacity={0.07} blur={100} className="-right-10 top-10" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-coral text-xs font-bold uppercase tracking-[0.22em] mb-3">
                {t("Plataforma de Atuação", "Operating Platform")}
              </p>
              <h2 className="text-4xl font-extrabold text-white mb-5">
                {t("P&D embarcado no FPSO", "R&D aboard the FPSO")}
              </h2>
              <p className="text-white/60 leading-relaxed mb-6">
                {t(
                  "Do tratamento de água produzida à geração de hidrogênio de baixo carbono, o LabMEMS atua em todos os sistemas críticos de uma plataforma offshore. Clique nos hotspots para explorar cada linha de pesquisa.",
                  "From produced water treatment to low-carbon hydrogen generation, LabMEMS operates across all critical systems of an offshore platform. Click the hotspots to explore each research line."
                )}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {([
                  { num: "01", pt: "Água Produzida", en: "Produced Water" },
                  { num: "02", pt: "EOR & Reservatório", en: "EOR & Reservoir" },
                  { num: "05", pt: "WHRU / Turbinas", en: "WHRU / Turbines" },
                  { num: "07", pt: "Hidrogênio Verde", en: "Green Hydrogen" },
                ] as const).map((item) => (
                  <div key={item.num} className="flex items-center gap-2.5 bg-white/5 rounded-xl p-3 border border-white/8">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: "#E85D3C" }} />
                    <div>
                      <p className="text-[9px] font-black" style={{ color: "#E85D3C" }}>Case {item.num}</p>
                      <p className="text-white text-xs font-semibold leading-tight">{t(item.pt, item.en)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <FpsoHero />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "🏛️",
                title: t("Credenciamento ANP", "ANP Accreditation"),
                desc: t("O LabMEMS tem experiência na elaboração, execução e acompanhamento técnico de projetos de P&D&I em parceria com empresas, agências de fomento e instituições públicas, incluindo iniciativas enquadradas nas regulamentações da ANP.", "LabMEMS has experience in the preparation, execution and technical monitoring of R&D&I projects in partnership with companies, funding agencies and public institutions, including initiatives framed under ANP regulations."),
                badge: t("Credenciado", "Accredited"),
                badgeColor: "bg-lime text-navy",
              },
              {
                icon: "🤝",
                title: "Fundação COPPETEC",
                desc: t("A gestão administrativa e financeira dos projetos é realizada em conjunto com a Fundação COPPETEC, responsável pelo apoio à gestão de projetos de pesquisa, desenvolvimento, inovação, treinamento, contratos e acordos.", "Administrative and financial management of projects is carried out together with Fundação COPPETEC, responsible for supporting the management of research, development, innovation, training, contract and agreement projects."),
                badge: t("Parceiro", "Partner"),
                badgeColor: "bg-indigo text-white",
              },
              {
                icon: "🎓",
                title: "COPPE / UFRJ",
                desc: t("Vinculado ao Programa de Engenharia Mecânica (PEM) da COPPE, um dos principais centros de pesquisa em engenharia do Brasil. A formação de mestres e doutores nas temáticas contratadas conta como dispêndio qualificado na cláusula de P&D&I.", "Linked to the Programa de Engenharia Mecânica (PEM) at COPPE, one of Brazil's leading engineering research centers. The training of master's and doctoral students counts as qualified expenditure under the R&D&I clause."),
                badge: "PEM/COPPE",
                badgeColor: "bg-coral text-white",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl p-7 border border-navy/5 shadow-sm"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-navy text-base">{item.title}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                </div>
                <p className="text-navy/55 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="text-coral text-xs font-bold uppercase tracking-[0.2em] mb-3">{t("Pessoas", "People")}</p>
            <h2 className="text-4xl font-extrabold text-navy">{t("Nossa Equipe", "Our Team")}</h2>
          </motion.div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {Object.keys(TEAM).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  activeTab === tab
                    ? "bg-indigo text-white"
                    : "bg-surface text-navy/60 hover:text-navy hover:bg-navy/5"
                }`}
              >
                {tab}
                <span className="ml-2 text-xs opacity-60">
                  ({TEAM[tab as keyof typeof TEAM].length})
                </span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            <AnimatePresence mode="popLayout">
              {allTeam.map((person, i) => (
                <motion.div
                  key={person.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="bg-surface rounded-2xl p-6 border border-navy/5 hover:shadow-md transition-shadow cursor-pointer group"
                  onClick={() => setModalPerson(person)}
                >
                  <div
                    className={`w-14 h-14 ${person.color} rounded-full flex items-center justify-center text-white font-bold text-lg mb-4`}
                  >
                    {person.initials}
                  </div>
                  <h3 className="font-bold text-navy text-sm leading-tight mb-1 group-hover:text-indigo transition-colors">
                    {person.name}
                  </h3>
                  <p className="text-coral text-xs font-medium mb-1">{person.role}</p>
                  <p className="text-navy/50 text-xs leading-tight">{person.area}</p>
                  <p className="text-indigo text-xs font-medium mt-3 group-hover:underline">{t("Ver perfil →", "View profile →")}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {modalPerson && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/70 backdrop-blur-sm"
            onClick={() => setModalPerson(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start gap-4 mb-6">
                <div
                  className={`w-16 h-16 ${modalPerson.color} rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0`}
                >
                  {modalPerson.initials}
                </div>
                <div>
                  <h3 className="font-bold text-navy text-lg leading-tight">{modalPerson.name}</h3>
                  <p className="text-coral text-sm font-medium">{modalPerson.role}</p>
                  <p className="text-navy/50 text-xs mt-0.5">{modalPerson.area}</p>
                </div>
              </div>
              <p className="text-navy/65 text-sm leading-relaxed mb-6">{modalPerson.bio}</p>
              <div className="flex items-center gap-3">
                {modalPerson.lattes && (
                  <a
                    href={modalPerson.lattes}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-indigo text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-indigo-light transition-colors"
                  >
                    {t("Currículo Lattes", "Lattes CV")}
                  </a>
                )}
                <button
                  onClick={() => setModalPerson(null)}
                  className="text-navy/50 text-sm hover:text-navy transition-colors"
                >
                  {t("Fechar", "Close")}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
