import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "../../context/LangContext";

export default function FloatingCTA() {
  const [open, setOpen] = useState(false);
  const { t } = useLang();

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="bg-white rounded-2xl shadow-2xl shadow-navy/20 p-5 w-64 border border-navy/8"
          >
            <p className="font-bold text-navy text-sm mb-1">
              {t("Como podemos ajudar?", "How can we help?")}
            </p>
            <p className="text-navy/55 text-xs mb-4 leading-relaxed">
              {t("Fale com nossa equipe sobre seu projeto de P&D", "Talk to our team about your R&D project")}
            </p>
            <div className="space-y-2">
              <Link
                to="/propor-projeto"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 w-full bg-coral text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-coral-light transition-colors"
              >
                <span>🚀</span>
                {t("Proponha um Projeto", "Propose a Project")}
              </Link>
              <Link
                to="/contato"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 w-full bg-surface border border-navy/10 text-navy text-xs font-semibold px-4 py-2.5 rounded-xl hover:bg-navy/5 transition-colors"
              >
                <span>💬</span>
                {t("Falar com a equipe", "Talk to the team")}
              </Link>
              <Link
                to="/oleo-gas"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 w-full bg-surface border border-navy/10 text-navy text-xs font-semibold px-4 py-2.5 rounded-xl hover:bg-navy/5 transition-colors"
              >
                <span>⛽</span>
                {t("Soluções para Óleo & Gás", "Oil & Gas Solutions")}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen(!open)}
        className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 ${
          open
            ? "bg-navy rotate-45 shadow-navy/30"
            : "bg-coral shadow-coral/30 hover:bg-coral-light hover:scale-110"
        }`}
        aria-label={t("Proponha um projeto", "Propose a project")}
      >
        {open ? (
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <span className="text-xl">💡</span>
        )}
      </button>
    </div>
  );
}
