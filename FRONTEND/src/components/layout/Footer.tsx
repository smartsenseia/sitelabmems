import { useState } from "react";
import { Link } from "react-router";
import { useLang } from "../../context/LangContext";

export default function Footer() {
  const { t } = useLang();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer className="bg-navy-dark text-white/65">
      {/* Newsletter CTA band */}
      <div className="bg-navy border-b border-white/8 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white font-black text-lg mb-1">
                {t("Receba publicações e cases LabMEMS", "Receive LabMEMS publications and cases")}
              </h3>
              <p className="text-white/45 text-sm">
                {t("Artigos, novos projetos e oportunidades de parceria. Sem spam.", "Articles, new projects and partnership opportunities. No spam.")}
              </p>
            </div>
            {subscribed ? (
              <div className="flex items-center gap-2 bg-lime/15 border border-lime/30 text-lime text-sm font-bold px-5 py-3 rounded-xl">
                <span>✅</span>
                {t("Inscrito! Obrigado.", "Subscribed! Thank you.")}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto">
                <input
                  type="email" required value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("seu@empresa.com", "your@company.com")}
                  className="border border-white/15 bg-white/5 text-white placeholder:text-white/30 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:border-indigo-light w-full md:w-56 transition-colors"
                />
                <button type="submit"
                  className="bg-coral hover:bg-coral-light text-white font-bold text-sm px-5 py-2.5 rounded-xl transition-colors flex-shrink-0">
                  {t("Inscrever", "Subscribe")}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo to-indigo-light flex items-center justify-center">
                <span className="text-white font-black text-xs">LM</span>
              </div>
              <div>
                <p className="text-white font-black text-lg leading-tight">LabMEMS</p>
                <p className="text-lime text-[9px] font-black tracking-[0.2em] uppercase">COPPE / UFRJ</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              {t(
                "Laboratório de Nano e Microfluídica e Microssistemas. P&D de excelência em engenharia de fluidos para a indústria de energia.",
                "Nano and Microfluidics and Microsystems Laboratory. Excellence R&D in fluid engineering for the energy industry."
              )}
            </p>
            <div className="flex flex-wrap gap-2">
              {["Credenciado ANP", "Fundação COPPETEC", "ISO 9001"].map((b) => (
                <span key={b} className="border border-white/12 text-white/35 text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Pesquisa */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-widest mb-4">
              {t("Pesquisa", "Research")}
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: "/expertise", label: t("Áreas de Expertise", "Expertise Areas") },
                { to: "/cases", label: t("Cases", "Cases") },
                { to: "/publicacoes", label: t("Publicações", "Publications") },
                { to: "/blog", label: "Blog" },
                { to: "/infraestrutura", label: t("Infraestrutura", "Infrastructure") },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-lime transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-widest mb-4">
              {t("Para Empresas", "For Companies")}
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: "/oleo-gas", label: t("Soluções Óleo & Gás", "Oil & Gas Solutions") },
                { to: "/servicos", label: t("Serviços", "Services") },
                { to: "/propor-projeto", label: t("Proponha um Projeto", "Propose a Project") },
                { to: "/como-trabalhamos", label: t("Como Trabalhamos", "How We Work") },
                { to: "/parceiros", label: t("Parceiros", "Partners") },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-lime transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-widest mb-4">
              {t("Contato", "Contact")}
            </h4>
            <address className="not-italic text-sm space-y-2">
              <p>Av. Moniz Aragão, 360</p>
              <p>CT2 — COPPE/UFRJ</p>
              <p>Rio de Janeiro, RJ</p>
              <a href="mailto:carolina@mecanica.coppe.ufrj.br" className="block mt-3 hover:text-lime transition-colors">
                carolina@mecanica.coppe.ufrj.br
              </a>
              <a href="tel:+552139388401" className="block hover:text-lime transition-colors">
                +55 (21) 3938-8401
              </a>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>© 2026 LabMEMS — COPPE/UFRJ. {t("Todos os direitos reservados.", "All rights reserved.")}</p>
          <div className="flex items-center gap-4">
            <Link to="/propor-projeto" className="text-coral hover:text-coral-light font-bold transition-colors">
              {t("Proponha um Projeto", "Propose a Project")}
            </Link>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
              {t("Sistema operacional", "System operational")}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
