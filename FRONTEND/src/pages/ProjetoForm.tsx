import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router";
import { OrganicCircle } from "../components/ui/OrbDecorations";
import { useLang } from "../context/LangContext";

type FormData = {
  empresa: string;
  cnpj: string;
  setor: string;
  cargo: string;
  nome: string;
  email: string;
  telefone: string;
  desafio: string;
  area: string;
  trlAtual: number;
  trlAlvo: number;
  prazo: string;
  investimento: string;
  modelo: string;
  sigilo: boolean;
  nda: boolean;
  newsletter: boolean;
};

const SECTORS = ["Petróleo & Gás", "Energia & Utilities", "Defesa & Naval", "Meio Ambiente", "Indústria Geral", "Outro"];
const AREAS = ["Água Produzida", "Meios Porosos / EOR", "Microfabricação", "IA & Gêmeos Digitais", "Eficiência Energética", "Modelagem Multiescala", "Escoamento Multifásico", "Outro"];
const PRAZOS = ["< 6 meses", "6–12 meses", "12–24 meses", "24–36 meses", "> 36 meses"];
const INVESTIMENTOS = ["< R$ 200 mil", "R$ 200–500 mil", "R$ 500 mil – 1 M", "R$ 1–5 M", "> R$ 5 M", "Cláusula ANP"];
const MODELOS = ["Cláusula ANP P&D (1%)", "Contrato Bilateral COPPETEC", "Edital EMBRAPII / FINEP", "Acordo de Cooperação", "A definir"];

const STEPS = [
  { n: 1, label: "Empresa & Contato" },
  { n: 2, label: "Desafio & Escopo" },
  { n: 3, label: "Sigilo & NDA" },
];

const TRL_LABELS: Record<number, string> = {
  1: "Básico", 2: "Conceito", 3: "PoC", 4: "Val. Lab", 5: "Val. Relevante",
  6: "Demo", 7: "Demo Op.", 8: "Sistema",
};

export default function ProjetoForm() {
  const navigate = useNavigate();
  const { t } = useLang();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>({
    empresa: "", cnpj: "", setor: "", cargo: "", nome: "", email: "", telefone: "",
    desafio: "", area: "", trlAtual: 1, trlAlvo: 5, prazo: "", investimento: "", modelo: "",
    sigilo: false, nda: false, newsletter: true,
  });

  const set = (key: keyof FormData, val: FormData[keyof FormData]) =>
    setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = () => {
    navigate("/como-trabalhamos");
  };

  const canNext1 = form.empresa && form.nome && form.email && form.setor;
  const canNext2 = form.desafio && form.area && form.prazo && form.investimento && form.modelo;

  return (
    <div>
      <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
        <OrganicCircle size={500} color="#6B5CE7" opacity={0.1} blur={100} className="-right-20 -top-20" />
        <OrganicCircle size={300} color="#E85D3C" opacity={0.07} blur={80} className="-left-10 bottom-0" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-coral text-xs font-bold uppercase tracking-[0.22em] mb-3">
              {t("Comece Agora", "Get Started")}
            </p>
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
              {t("Proponha um Projeto de P&D", "Propose an R&D Project")}
            </h1>
            <p className="text-white/55 max-w-xl leading-relaxed">
              {t("3 etapas simples para transformar seu desafio técnico em proposta formal.", "3 simple steps to turn your technical challenge into a formal proposal.")}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-10">
            {STEPS.map((s, i) => (
              <div key={s.n} className="flex items-center gap-2 flex-1">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0 transition-all ${
                  step === s.n ? "bg-coral text-white shadow-md shadow-coral/30" :
                  step > s.n ? "bg-lime text-navy" : "bg-white border-2 border-navy/15 text-navy/40"
                }`}>
                  {step > s.n ? "✓" : s.n}
                </div>
                <div className="min-w-0">
                  <p className={`text-xs font-bold leading-none ${step === s.n ? "text-navy" : step > s.n ? "text-navy/60" : "text-navy/30"}`}>
                    {t(s.label, s.label)}
                  </p>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`h-px flex-1 ml-2 transition-colors ${step > s.n ? "bg-lime" : "bg-navy/10"}`} />
                )}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* ── STEP 1 ── */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <div className="bg-white rounded-2xl p-8 border border-navy/6 shadow-sm space-y-5">
                  <h2 className="text-xl font-black text-navy">
                    {t("Empresa & Contato", "Company & Contact")}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-black text-navy/50 uppercase tracking-widest mb-1.5">
                        {t("Nome da Empresa *", "Company Name *")}
                      </label>
                      <input type="text" required value={form.empresa}
                        onChange={(e) => set("empresa", e.target.value)}
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors"
                        placeholder={t("Ex.: Petrobras S.A.", "e.g.: ExxonMobil")} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-navy/50 uppercase tracking-widest mb-1.5">CNPJ</label>
                      <input type="text" value={form.cnpj}
                        onChange={(e) => set("cnpj", e.target.value)}
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors"
                        placeholder="00.000.000/0001-00" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-navy/50 uppercase tracking-widest mb-1.5">
                        {t("Setor *", "Sector *")}
                      </label>
                      <select required value={form.setor} onChange={(e) => set("setor", e.target.value)}
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors bg-white">
                        <option value="">{t("Selecione...", "Select...")}</option>
                        {SECTORS.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-navy/50 uppercase tracking-widest mb-1.5">
                        {t("Nome do Contato *", "Contact Name *")}
                      </label>
                      <input type="text" required value={form.nome}
                        onChange={(e) => set("nome", e.target.value)}
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors"
                        placeholder={t("Seu nome completo", "Your full name")} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-navy/50 uppercase tracking-widest mb-1.5">
                        {t("Cargo", "Job Title")}
                      </label>
                      <input type="text" value={form.cargo}
                        onChange={(e) => set("cargo", e.target.value)}
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors"
                        placeholder={t("Ex.: Gerente de P&D", "e.g.: R&D Manager")} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-navy/50 uppercase tracking-widest mb-1.5">
                        E-mail *
                      </label>
                      <input type="email" required value={form.email}
                        onChange={(e) => set("email", e.target.value)}
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors"
                        placeholder="seu@empresa.com" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-navy/50 uppercase tracking-widest mb-1.5">
                        {t("Telefone / WhatsApp", "Phone / WhatsApp")}
                      </label>
                      <input type="tel" value={form.telefone}
                        onChange={(e) => set("telefone", e.target.value)}
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors"
                        placeholder="+55 (21) 9 0000-0000" />
                    </div>
                  </div>

                  <button disabled={!canNext1}
                    onClick={() => setStep(2)}
                    className="w-full bg-coral hover:bg-coral-light disabled:opacity-40 disabled:cursor-not-allowed text-white font-black py-3.5 rounded-xl transition-colors">
                    {t("Próxima Etapa →", "Next Step →")}
                  </button>
                </div>
              </motion.div>
            )}

            {/* ── STEP 2 ── */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <div className="bg-white rounded-2xl p-8 border border-navy/6 shadow-sm space-y-6">
                  <h2 className="text-xl font-black text-navy">
                    {t("Desafio & Escopo", "Challenge & Scope")}
                  </h2>

                  <div>
                    <label className="block text-[10px] font-black text-navy/50 uppercase tracking-widest mb-1.5">
                      {t("Descreva o Desafio Técnico *", "Describe the Technical Challenge *")}
                    </label>
                    <textarea required rows={4} value={form.desafio}
                      onChange={(e) => set("desafio", e.target.value)}
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors resize-none"
                      placeholder={t("Qual problema técnico você precisa resolver? Descreva o contexto, a escala, os requisitos e os resultados esperados.", "What technical problem do you need to solve? Describe the context, scale, requirements and expected results.")} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-navy/50 uppercase tracking-widest mb-1.5">
                        {t("Área de Pesquisa *", "Research Area *")}
                      </label>
                      <select required value={form.area} onChange={(e) => set("area", e.target.value)}
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors bg-white">
                        <option value="">{t("Selecione...", "Select...")}</option>
                        {AREAS.map((a) => <option key={a}>{a}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-navy/50 uppercase tracking-widest mb-1.5">
                        {t("Prazo Desejado *", "Desired Timeline *")}
                      </label>
                      <select required value={form.prazo} onChange={(e) => set("prazo", e.target.value)}
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors bg-white">
                        <option value="">{t("Selecione...", "Select...")}</option>
                        {PRAZOS.map((p) => <option key={p}>{p}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-navy/50 uppercase tracking-widest mb-1.5">
                        {t("Investimento Previsto *", "Expected Investment *")}
                      </label>
                      <select required value={form.investimento} onChange={(e) => set("investimento", e.target.value)}
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors bg-white">
                        <option value="">{t("Selecione...", "Select...")}</option>
                        {INVESTIMENTOS.map((inv) => <option key={inv}>{inv}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-navy/50 uppercase tracking-widest mb-1.5">
                        {t("Modelo Contratual *", "Contract Model *")}
                      </label>
                      <select required value={form.modelo} onChange={(e) => set("modelo", e.target.value)}
                        className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-indigo/30 focus:border-indigo transition-colors bg-white">
                        <option value="">{t("Selecione...", "Select...")}</option>
                        {MODELOS.map((m) => <option key={m}>{m}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* TRL Sliders */}
                  <div className="space-y-5">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-[10px] font-black text-navy/50 uppercase tracking-widest">
                          {t("TRL Atual", "Current TRL")}
                        </label>
                        <span className="bg-indigo/10 text-indigo text-xs font-black px-3 py-0.5 rounded-full">
                          TRL {form.trlAtual} — {TRL_LABELS[form.trlAtual]}
                        </span>
                      </div>
                      <input type="range" min={1} max={8} value={form.trlAtual}
                        onChange={(e) => set("trlAtual", parseInt(e.target.value))}
                        className="w-full accent-indigo h-2 rounded-full cursor-pointer" />
                      <div className="flex justify-between text-[9px] text-navy/30 mt-1">
                        <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-[10px] font-black text-navy/50 uppercase tracking-widest">
                          {t("TRL Alvo", "Target TRL")}
                        </label>
                        <span className="bg-coral/10 text-coral text-xs font-black px-3 py-0.5 rounded-full">
                          TRL {form.trlAlvo} — {TRL_LABELS[form.trlAlvo]}
                        </span>
                      </div>
                      <input type="range" min={1} max={8} value={form.trlAlvo}
                        onChange={(e) => set("trlAlvo", parseInt(e.target.value))}
                        className="w-full accent-coral h-2 rounded-full cursor-pointer" />
                      <div className="flex justify-between text-[9px] text-navy/30 mt-1">
                        <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button onClick={() => setStep(1)}
                      className="flex-1 border border-navy/15 text-navy/60 hover:text-navy font-bold py-3.5 rounded-xl transition-colors">
                      ← {t("Voltar", "Back")}
                    </button>
                    <button disabled={!canNext2} onClick={() => setStep(3)}
                      className="flex-[2] bg-coral hover:bg-coral-light disabled:opacity-40 disabled:cursor-not-allowed text-white font-black py-3.5 rounded-xl transition-colors">
                      {t("Próxima Etapa →", "Next Step →")}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── STEP 3 ── */}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <div className="bg-white rounded-2xl p-8 border border-navy/6 shadow-sm space-y-6">
                  <h2 className="text-xl font-black text-navy">
                    {t("Sigilo & NDA", "Confidentiality & NDA")}
                  </h2>

                  {/* Summary */}
                  <div className="bg-surface rounded-2xl p-5 space-y-2">
                    <p className="text-[10px] font-black text-navy/40 uppercase tracking-widest mb-3">
                      {t("Resumo da Proposta", "Proposal Summary")}
                    </p>
                    {[
                      { l: t("Empresa", "Company"), v: form.empresa },
                      { l: t("Setor", "Sector"), v: form.setor },
                      { l: t("Área de Pesquisa", "Research Area"), v: form.area },
                      { l: "TRL", v: `${form.trlAtual} → ${form.trlAlvo}` },
                      { l: t("Investimento", "Investment"), v: form.investimento },
                      { l: t("Modelo Contratual", "Contract Model"), v: form.modelo },
                    ].map((item) => (
                      <div key={item.l} className="flex items-center justify-between gap-3">
                        <span className="text-navy/40 text-xs">{item.l}</span>
                        <span className="text-navy font-semibold text-xs text-right">{item.v || "—"}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input type="checkbox" checked={form.sigilo}
                        onChange={(e) => set("sigilo", e.target.checked)}
                        className="mt-0.5 w-5 h-5 rounded accent-indigo flex-shrink-0 cursor-pointer" />
                      <div>
                        <p className="font-semibold text-navy text-sm group-hover:text-indigo transition-colors">
                          {t("Solicitar Acordo de Sigilo", "Request Confidentiality Agreement")}
                        </p>
                        <p className="text-navy/45 text-xs mt-0.5">
                          {t("Informações serão tratadas como confidenciais antes da formalização do contrato.", "Information will be treated as confidential before contract formalization.")}
                        </p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input type="checkbox" checked={form.nda}
                        onChange={(e) => set("nda", e.target.checked)}
                        className="mt-0.5 w-5 h-5 rounded accent-indigo flex-shrink-0 cursor-pointer" />
                      <div>
                        <p className="font-semibold text-navy text-sm group-hover:text-indigo transition-colors">
                          {t("Solicitar NDA Formal (COPPETEC)", "Request Formal NDA (COPPETEC)")}
                        </p>
                        <p className="text-navy/45 text-xs mt-0.5">
                          {t("NDA bilateral padrão gerenciado pela Fundação COPPETEC com validade jurídica plena.", "Standard bilateral NDA managed by COPPETEC Foundation with full legal validity.")}
                        </p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input type="checkbox" checked={form.newsletter}
                        onChange={(e) => set("newsletter", e.target.checked)}
                        className="mt-0.5 w-5 h-5 rounded accent-indigo flex-shrink-0 cursor-pointer" />
                      <div>
                        <p className="font-semibold text-navy text-sm group-hover:text-indigo transition-colors">
                          {t("Receber newsletter de publicações e casos LabMEMS", "Receive LabMEMS publications and cases newsletter")}
                        </p>
                      </div>
                    </label>
                  </div>

                  <div className="bg-indigo/6 border border-indigo/15 rounded-xl p-4">
                    <p className="text-navy/65 text-xs leading-relaxed">
                      🔒 {t(
                        "Ao enviar, você concorda que suas informações serão utilizadas exclusivamente para análise e resposta à sua proposta de P&D, conforme a LGPD (Lei 13.709/2018).",
                        "By submitting, you agree that your information will be used exclusively to analyze and respond to your R&D proposal, in accordance with LGPD (Law 13.709/2018)."
                      )}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button onClick={() => setStep(2)}
                      className="flex-1 border border-navy/15 text-navy/60 hover:text-navy font-bold py-3.5 rounded-xl transition-colors">
                      ← {t("Voltar", "Back")}
                    </button>
                    <button onClick={handleSubmit}
                      className="flex-[2] bg-coral hover:bg-coral-light text-white font-black py-3.5 rounded-xl transition-all shadow-lg shadow-coral/25 hover:shadow-coral/40">
                      🚀 {t("Enviar Proposta", "Submit Proposal")}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Trust signals */}
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            {[
              { icon: "🏛️", label: t("Credenciado ANP", "ANP Accredited") },
              { icon: "⚡", label: t("Resposta em 48h", "Response within 48h") },
              { icon: "🤝", label: t("COPPETEC", "COPPETEC") },
            ].map((item) => (
              <div key={item.label} className="bg-white rounded-xl p-3 border border-navy/6">
                <span className="text-xl block mb-1">{item.icon}</span>
                <p className="text-navy/50 text-xs font-semibold">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
