import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "../../context/LangContext";

const NAV = [
  { to: "/sobre", pt: "Sobre", en: "About" },
  { to: "/expertise", pt: "Áreas", en: "Areas" },
  { to: "/cases", pt: "Cases", en: "Cases" },
  { to: "/servicos", pt: "Serviços", en: "Services" },
  { to: "/publicacoes", pt: "Publicações", en: "Publications" },
  { to: "/blog", pt: "Blog", en: "Blog" },
  { to: "/contato", pt: "Contato", en: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, toggle, t } = useLang();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-navy/96 backdrop-blur-md shadow-xl shadow-navy/30" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4 h-16 lg:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo to-indigo-light flex items-center justify-center shadow-md">
              <span className="text-white font-black text-xs tracking-tight">LM</span>
            </div>
            <div className="leading-none">
              <span className="text-white font-black text-base tracking-tight">LabMEMS</span>
              <p className="text-lime text-[9px] font-bold tracking-[0.18em] uppercase">COPPE / UFRJ</p>
            </div>
          </Link>

          {/* ANP Seal */}
          <div className="hidden lg:flex items-center gap-1.5 border border-lime/30 rounded-full px-2.5 py-1 flex-shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-lime" />
            <span className="text-lime text-[9px] font-bold tracking-widest uppercase">
              {t("Credenciado ANP", "ANP Accredited")}
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-0.5 flex-1 justify-center">
            {NAV.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 ${
                    isActive
                      ? "text-lime bg-white/10"
                      : "text-white/75 hover:text-white hover:bg-white/10"
                  }`
                }
              >
                {lang === "pt" ? link.pt : link.en}
              </NavLink>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2 ml-auto flex-shrink-0">
            {/* PT/EN Toggle */}
            <button
              onClick={toggle}
              className="hidden sm:flex items-center gap-1 border border-white/20 rounded-lg px-2.5 py-1.5 text-xs font-bold text-white/70 hover:text-white hover:border-white/40 transition-colors"
              aria-label="Toggle language"
            >
              <span className={lang === "pt" ? "text-lime" : "text-white/40"}>PT</span>
              <span className="text-white/20">|</span>
              <span className={lang === "en" ? "text-lime" : "text-white/40"}>EN</span>
            </button>

            {/* Propose Project CTA */}
            <Link
              to="/propor-projeto"
              className="hidden sm:inline-flex items-center gap-2 bg-coral hover:bg-coral-light text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors duration-200 shadow-md shadow-coral/20"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
              {t("Proponha um Projeto", "Propose a Project")}
            </Link>

            {/* Burger */}
            <button
              className="xl:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <div className="w-5 space-y-1">
                <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
                <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="xl:hidden bg-navy-dark border-t border-white/10 px-4 pb-5 pt-2"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1.5 border border-lime/30 rounded-full px-2.5 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                  <span className="text-lime text-[9px] font-bold tracking-widest uppercase">
                    {t("Credenciado ANP", "ANP Accredited")}
                  </span>
                </div>
                <button onClick={toggle} className="border border-white/20 rounded-lg px-2 py-1 text-xs font-bold text-white/60 hover:text-white ml-auto">
                  {lang === "pt" ? "PT | EN" : "EN | PT"}
                </button>
              </div>
              {NAV.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-2.5 px-3 rounded-lg text-sm font-semibold my-0.5 transition-colors ${
                      isActive ? "text-lime bg-white/10" : "text-white/75 hover:text-white hover:bg-white/10"
                    }`
                  }
                >
                  {lang === "pt" ? link.pt : link.en}
                </NavLink>
              ))}
              <Link
                to="/propor-projeto"
                onClick={() => setMenuOpen(false)}
                className="mt-3 flex items-center gap-2 bg-coral text-white text-sm font-bold px-4 py-2.5 rounded-lg justify-center"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
                {t("Proponha um Projeto", "Propose a Project")}
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
