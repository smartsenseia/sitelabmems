import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { OrganicCircle } from "../components/ui/OrbDecorations";
import { useLang } from "../context/LangContext";

export default function Contato() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div>
      <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
        <OrganicCircle size={500} color="#6B5CE7" opacity={0.1} blur={100} className="-right-20 -top-20" />
        <OrganicCircle size={300} color="#E85D3C" opacity={0.07} blur={80} className="left-0 bottom-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-coral text-xs font-bold uppercase tracking-[0.2em] mb-3">Fale Conosco</p>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6">Contato</h1>
            <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
              Entre em contato para parcerias, projetos de P&D, prestação de serviços ou informações sobre o laboratório.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-extrabold text-navy mb-8">Envie uma Mensagem</h2>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-2xl p-10 border border-navy/5 text-center"
                >
                  <div className="w-16 h-16 bg-lime rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                    ✅
                  </div>
                  <h3 className="font-bold text-navy text-xl mb-2">Mensagem Enviada!</h3>
                  <p className="text-navy/55 text-sm">Entraremos em contato em até 2 dias úteis.</p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                    className="mt-6 text-indigo text-sm font-semibold hover:underline"
                  >
                    Enviar outra mensagem
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 border border-navy/5 shadow-sm space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-navy text-xs font-bold uppercase tracking-widest mb-2">Nome</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors"
                        placeholder="Seu nome completo"
                      />
                    </div>
                    <div>
                      <label className="block text-navy text-xs font-bold uppercase tracking-widest mb-2">E-mail</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors"
                        placeholder="seu@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-navy text-xs font-bold uppercase tracking-widest mb-2">Assunto</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors bg-white"
                    >
                      <option value="">Selecione um assunto</option>
                      <option>Parceria de Pesquisa</option>
                      <option>Projeto de P&D Industrial</option>
                      <option>Prestação de Serviços</option>
                      <option>Pós-Graduação</option>
                      <option>Tour Virtual / Visita</option>
                      <option>Imprensa</option>
                      <option>Outro</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-navy text-xs font-bold uppercase tracking-widest mb-2">Mensagem</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors resize-none"
                      placeholder="Descreva sua proposta ou dúvida..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-coral hover:bg-coral-light text-white font-bold py-3.5 rounded-xl transition-colors duration-200"
                  >
                    Enviar Mensagem
                  </button>
                </form>
              )}
            </motion.div>

            {/* Info + Map */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-extrabold text-navy">Como Chegar</h2>

              <div className="bg-white rounded-2xl p-6 border border-navy/5 shadow-sm space-y-5">
                {[
                  { icon: "📍", label: "Endereço", value: "Av. Moniz Aragão, 360\nCT2 — Block 4, 2nd Floor\nRio de Janeiro, RJ 21941-594" },
                  { icon: "✉️", label: "E-mail", value: "carolina@mecanica.coppe.ufrj.br" },
                  { icon: "📞", label: "Telefone", value: "+55 (21) 3938-8401" },
                  { icon: "🕐", label: "Horário", value: "Segunda a Sexta\n09h00 – 18h00" },
                ].map((info) => (
                  <div key={info.label} className="flex items-start gap-4">
                    <span className="text-xl w-8 flex-shrink-0">{info.icon}</span>
                    <div>
                      <p className="text-xs font-bold text-navy/40 uppercase tracking-widest mb-1">{info.label}</p>
                      <p className="text-navy text-sm whitespace-pre-line">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="bg-navy rounded-2xl overflow-hidden relative h-64 shadow-lg">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                  <OrganicCircle size={200} color="#6B5CE7" opacity={0.2} blur={50} className="top-0 right-0" />
                  <span className="text-4xl mb-3">📍</span>
                  <p className="text-white font-bold text-sm">COPPE / UFRJ</p>
                  <p className="text-white/60 text-xs mt-1">Av. Moniz Aragão, 360 — CT2</p>
                  <a
                    href="https://maps.google.com/?q=COPPE+UFRJ+Av+Moniz+Aragao+360+CT2+Rio+de+Janeiro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 bg-coral text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-coral-light transition-colors"
                  >
                    Abrir no Google Maps →
                  </a>
                </div>
              </div>

              {/* Social */}
              <div className="bg-white rounded-2xl p-6 border border-navy/5 shadow-sm">
                <p className="text-xs font-bold text-navy/40 uppercase tracking-widest mb-4">Redes Sociais</p>
                <div className="flex flex-wrap gap-3">
                  {[
                    { label: "LinkedIn", icon: "💼", href: "#" },
                    { label: "ResearchGate", icon: "🔬", href: "#" },
                    { label: "YouTube", icon: "▶️", href: "#" },
                    { label: "Instagram", icon: "📸", href: "#" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="flex items-center gap-2 bg-surface border border-navy/10 text-navy text-xs font-semibold px-3 py-2 rounded-lg hover:border-indigo/30 hover:text-indigo transition-colors"
                    >
                      <span>{s.icon}</span>
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Calendly-style booking */}
      <section className="py-16 bg-navy relative overflow-hidden">
        <OrganicCircle size={400} color="#6B5CE7" opacity={0.1} blur={90} className="-right-20 -top-20" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-coral text-xs font-bold uppercase tracking-[0.22em] mb-3">
              {t("Agendamento", "Scheduling")}
            </p>
            <h2 className="text-3xl font-black text-white mb-4">
              {t("Agende uma reunião de briefing", "Schedule a briefing meeting")}
            </h2>
            <p className="text-white/50 mb-8 leading-relaxed">
              {t(
                "Reserve 30 minutos com a coordenadora ou um pesquisador sênior para discutir seu desafio técnico antes de formalizar uma proposta.",
                "Reserve 30 minutes with the coordinator or a senior researcher to discuss your technical challenge before formalizing a proposal."
              )}
            </p>
            <div className="bg-white/6 border border-white/10 rounded-2xl p-6 mb-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                {[
                  { icon: "📞", label: t("Reunião de Briefing", "Briefing Meeting"), time: "30 min", avail: t("Qua / Sex", "Wed / Fri") },
                  { icon: "🔬", label: t("Demo Técnica", "Technical Demo"), time: "60 min", avail: t("Sob agendamento", "By appointment") },
                  { icon: "🏛️", label: t("Visita ao Lab", "Lab Visit"), time: "2 h", avail: t("Terças", "Tuesdays") },
                ].map((meeting) => (
                  <div key={meeting.label} className="bg-white/6 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-colors cursor-pointer">
                    <span className="text-2xl block mb-2">{meeting.icon}</span>
                    <p className="text-white font-bold text-sm mb-1">{meeting.label}</p>
                    <p className="text-white/45 text-xs">{meeting.time} · {meeting.avail}</p>
                  </div>
                ))}
              </div>
              <a href="mailto:labmems@coppe.ufrj.br?subject=Agendamento de Reunião — LabMEMS"
                className="inline-flex items-center gap-2 bg-coral hover:bg-coral-light text-white font-black px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-coral/25">
                <span>📅</span>
                {t("Solicitar agendamento via e-mail", "Request scheduling via email")}
              </a>
            </div>
            <p className="text-white/25 text-xs">
              {t("Integração com Calendly disponível sob solicitação.", "Calendly integration available upon request.")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA para proposta */}
      <section className="py-12 bg-surface border-t border-navy/8">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-navy/50 text-sm mb-4">
            {t("Pronto para propor um projeto formal?", "Ready to propose a formal project?")}
          </p>
          <Link to="/propor-projeto"
            className="inline-flex items-center gap-2 bg-coral hover:bg-coral-light text-white font-black px-7 py-3.5 rounded-xl transition-all shadow-md shadow-coral/20">
            <span>🚀</span>
            {t("Proponha um Projeto de P&D", "Propose an R&D Project")}
          </Link>
        </div>
      </section>
    </div>
  );
}
