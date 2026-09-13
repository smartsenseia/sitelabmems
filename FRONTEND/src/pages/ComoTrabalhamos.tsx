import { motion } from "framer-motion";
import { Link } from "react-router";
import { OrganicCircle } from "../components/ui/OrbDecorations";
import { useLang } from "../context/LangContext";

const STEPS = [
  {
    n: "01",
    icon: "📞",
    color: "bg-indigo",
    title: { pt: "Reunião de Briefing", en: "Briefing Meeting" },
    desc: { pt: "Após receber sua proposta, nossa equipe entra em contato em até 48h para agendar uma reunião de alinhamento técnico com a Profa. Naveira-Cotta ou coordenador de área.", en: "After receiving your proposal, our team contacts you within 48h to schedule a technical alignment meeting with Prof. Naveira-Cotta or area coordinator." },
    duration: { pt: "Semana 1–2", en: "Week 1–2" },
  },
  {
    n: "02",
    icon: "📋",
    color: "bg-coral",
    title: { pt: "Proposta Técnica e Financeira", en: "Technical and Financial Proposal" },
    desc: { pt: "Elaboramos uma proposta detalhada com escopo, metodologia, marcos TRL, equipe dedicada, cronograma e orçamento. Documento revisado pelo jurídico COPPETEC.", en: "We prepare a detailed proposal with scope, methodology, TRL milestones, dedicated team, schedule and budget. Document reviewed by COPPETEC legal." },
    duration: { pt: "Semana 2–4", en: "Week 2–4" },
  },
  {
    n: "03",
    icon: "🤝",
    color: "bg-lime",
    title: { pt: "Contrato via COPPETEC", en: "Contract via COPPETEC" },
    desc: { pt: "A formalização ocorre pela Fundação COPPETEC, garantindo gestão administrativa, fiscal e jurídica. Suporte completo para contratos ANP, bilaterais e editais.", en: "Formalization occurs through the COPPETEC Foundation, ensuring administrative, fiscal and legal management. Full support for ANP, bilateral contracts and calls." },
    duration: { pt: "Semana 4–6", en: "Week 4–6" },
  },
  {
    n: "04",
    icon: "🔬",
    color: "bg-indigo",
    title: { pt: "Execução com Marcos TRL", en: "Execution with TRL Milestones" },
    desc: { pt: "A execução é estruturada em fases com marcos mensuráveis vinculados à escala TRL. Relatórios técnicos periódicos, reuniões de acompanhamento e dashboards de progresso.", en: "Execution is structured in phases with measurable milestones tied to the TRL scale. Periodic technical reports, progress meetings and dashboards." },
    duration: { pt: "Duração do projeto", en: "Project duration" },
  },
  {
    n: "05",
    icon: "📊",
    color: "bg-coral",
    title: { pt: "Entregáveis & Propriedade Intelectual", en: "Deliverables & Intellectual Property" },
    desc: { pt: "Entregamos relatórios técnicos, datasets, software, protótipos e publicações científicas. PI negociada conforme modelo contratual — com opções de co-titularidade, licenciamento exclusivo e cessão.", en: "We deliver technical reports, datasets, software, prototypes and scientific publications. IP negotiated according to the contract model — with co-ownership, exclusive licensing and assignment options." },
    duration: { pt: "Ao final de cada fase", en: "At the end of each phase" },
  },
];

const MODELS = [
  {
    icon: "🏛️",
    title: "Cláusula ANP",
    desc: "1% do faturamento bruto do campo. Prazo estendido, foco em P&D upstream. Gestão COPPETEC + relatório ANP anual.",
    color: "border-indigo/20 bg-indigo/4",
  },
  {
    icon: "🤝",
    title: "Bilateral COPPETEC",
    desc: "Escopo customizado, qualquer valor. PI flexível. Início rápido. Indicado para projetos urgentes ou estratégicos.",
    color: "border-coral/20 bg-coral/4",
  },
  {
    icon: "📋",
    title: "Edital EMBRAPII/FINEP",
    desc: "Funding compartilhado 1/3 empresa + 1/3 EMBRAPII + 1/3 lab. Menor aporte inicial, benefícios fiscais.",
    color: "border-lime/30 bg-lime/5",
  },
];

export default function ComoTrabalhamos() {
  const { lang, t } = useLang();

  return (
    <div>
      {/* ── HERO: success ── */}
      <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
        <OrganicCircle size={500} color="#D4E157" opacity={0.1} blur={100} className="-right-20 -top-20" />
        <OrganicCircle size={300} color="#6B5CE7" opacity={0.08} blur={80} className="-left-10 bottom-0" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
            <div className="w-20 h-20 rounded-full bg-lime flex items-center justify-center text-4xl mx-auto mb-6 shadow-xl shadow-lime/20">
              ✅
            </div>
            <p className="text-lime text-xs font-black uppercase tracking-[0.22em] mb-3">
              {t("Proposta Recebida!", "Proposal Received!")}
            </p>
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-5 leading-tight">
              {t("Entraremos em contato em até 48 horas.", "We will contact you within 48 hours.")}
            </h1>
            <p className="text-white/55 text-lg leading-relaxed">
              {t(
                "Enquanto isso, conheça nosso processo de trabalho — da reunião de briefing até os entregáveis finais.",
                "In the meantime, learn about our work process — from the briefing meeting to the final deliverables."
              )}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <p className="text-coral text-xs font-bold uppercase tracking-[0.22em] mb-3">
              {t("Processo", "Process")}
            </p>
            <h2 className="text-4xl font-black text-navy">
              {t("Como trabalhamos", "How we work")}
            </h2>
          </motion.div>

          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-7 top-10 bottom-10 w-px bg-navy/10 hidden sm:block" />

            <div className="space-y-8">
              {STEPS.map((step, i) => (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex gap-6 items-start"
                >
                  <div className={`w-14 h-14 ${step.color} rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-md z-10`}>
                    {step.icon}
                  </div>
                  <div className="bg-white rounded-2xl p-6 border border-navy/6 flex-1 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-black text-navy text-base">
                        {lang === "pt" ? step.title.pt : step.title.en}
                      </h3>
                      <span className="bg-surface text-navy/40 text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap flex-shrink-0">
                        {lang === "pt" ? step.duration.pt : step.duration.en}
                      </span>
                    </div>
                    <p className="text-navy/60 text-sm leading-relaxed">
                      {lang === "pt" ? step.desc.pt : step.desc.en}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTRACT MODELS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <p className="text-coral text-xs font-bold uppercase tracking-[0.22em] mb-3">
              {t("Modelos Contratuais", "Contract Models")}
            </p>
            <h2 className="text-3xl font-black text-navy">
              {t("Como formalizar a parceria", "How to formalize the partnership")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {MODELS.map((m, i) => (
              <motion.div key={m.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`rounded-2xl p-6 border-2 ${m.color}`}>
                <span className="text-3xl block mb-4">{m.icon}</span>
                <h3 className="font-black text-navy text-base mb-3">{m.title}</h3>
                <p className="text-navy/60 text-sm leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 bg-surface">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-navy/40 text-sm mb-6">
              {t("Tem mais dúvidas? Explore mais do LabMEMS:", "Have more questions? Explore more of LabMEMS:")}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/cases" className="bg-navy text-white font-bold px-6 py-3 rounded-xl hover:bg-navy-light transition-colors text-sm">
                {t("Ver Cases", "See Cases")}
              </Link>
              <Link to="/expertise" className="border border-navy/20 text-navy font-bold px-6 py-3 rounded-xl hover:bg-navy/5 transition-colors text-sm">
                {t("Áreas de Expertise", "Expertise Areas")}
              </Link>
              <Link to="/contato" className="border border-navy/20 text-navy font-bold px-6 py-3 rounded-xl hover:bg-navy/5 transition-colors text-sm">
                {t("Contato direto", "Direct contact")}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
