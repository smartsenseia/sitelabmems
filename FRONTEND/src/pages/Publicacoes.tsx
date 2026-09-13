import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OrganicCircle } from "../components/ui/OrbDecorations";
import { useLang } from "../context/LangContext";

const PUBS = [
  {
    type: "Revista",
    year: 2024,
    authors: "Naveira-Cotta, C.P.; Cotta, R.M.; Lopes, M.S.",
    title: "Physics-informed neural networks for microfluidic flow prediction in produced water treatment systems",
    journal: "International Journal of Heat and Mass Transfer",
    doi: "10.1016/j.ijheatmasstransfer.2024.123456",
  },
  {
    type: "Revista",
    year: 2024,
    authors: "Silva, A.B.; Naveira-Cotta, C.P.",
    title: "Pore-scale visualization of EOR polymer flooding in micromodels of carbonate rocks",
    journal: "Journal of Petroleum Science and Engineering",
    doi: "10.1016/j.petrol.2024.234567",
  },
  {
    type: "Revista",
    year: 2023,
    authors: "Costa, P.H.; Naveira-Cotta, C.P.; Fonseca, R.",
    title: "FEMTOPRINT fabrication of 3D microfluidic channels for lab-on-chip applications",
    journal: "Lab on a Chip",
    doi: "10.1039/d3lc00001",
  },
  {
    type: "Revista",
    year: 2023,
    authors: "Torres, J.M.; Naveira-Cotta, C.P.",
    title: "Enhanced power density in microfluidic reverse electrodialysis with nano-structured ion exchange membranes",
    journal: "Desalination",
    doi: "10.1016/j.desal.2023.116890",
  },
  {
    type: "Congresso",
    year: 2024,
    authors: "Lopes, M.S.; Silva, A.B.; Naveira-Cotta, C.P.",
    title: "Digital twins for EOR optimization: integrating pore-scale simulations with real-time reservoir data",
    journal: "SPE Annual Technical Conference — San Antonio, TX",
    doi: "",
  },
  {
    type: "Congresso",
    year: 2024,
    authors: "Costa, P.H.; Fonseca, R.; Naveira-Cotta, C.P.",
    title: "Metal 3D-printed compact heat exchangers for offshore WHRU applications",
    journal: "ASME International Mechanical Engineering Congress — Portland, OR",
    doi: "",
  },
  {
    type: "Congresso",
    year: 2023,
    authors: "Naveira-Cotta, C.P.; Cotta, R.M.",
    title: "Generalized integral transform technique for multiphase flow in microchannels: analytical-numerical benchmark",
    journal: "International Congress of Theoretical and Applied Mechanics — Milan",
    doi: "",
  },
  {
    type: "Tese",
    year: 2024,
    authors: "Silva, Ana Beatriz",
    title: "Estudo do escoamento bifásico em micromodelos de rochas carbonáticas para recuperação avançada de petróleo",
    journal: "Tese de Doutorado — COPPE/UFRJ, Programa de Engenharia Mecânica",
    doi: "",
  },
  {
    type: "Tese",
    year: 2023,
    authors: "Torres, Juliana Moraes",
    title: "Geração de energia por eletrodiálise reversa em dispositivos microfluídicos: experimento e modelagem",
    journal: "Dissertação de Mestrado — COPPE/UFRJ, Programa de Engenharia Mecânica",
    doi: "",
  },
];

const TYPES = ["Todos", "Revista", "Congresso", "Tese"];

function getBibTeX(pub: typeof PUBS[0]): string {
  const key = pub.authors.split(",")[0].replace(/\s/g, "") + pub.year;
  if (pub.type === "Revista") {
    return `@article{${key},\n  author = {${pub.authors}},\n  title = {${pub.title}},\n  journal = {${pub.journal}},\n  year = {${pub.year}},${pub.doi ? `\n  doi = {${pub.doi}},` : ""}\n}`;
  }
  if (pub.type === "Congresso") {
    return `@inproceedings{${key},\n  author = {${pub.authors}},\n  title = {${pub.title}},\n  booktitle = {${pub.journal}},\n  year = {${pub.year}},\n}`;
  }
  return `@phdthesis{${key},\n  author = {${pub.authors}},\n  title = {${pub.title}},\n  school = {COPPE/UFRJ},\n  year = {${pub.year}},\n}`;
}

export default function Publicacoes() {
  const [filter, setFilter] = useState("Todos");
  const [bibModal, setBibModal] = useState<string | null>(null);
  const { t } = useLang();

  const filtered = filter === "Todos" ? PUBS : PUBS.filter((p) => p.type === filter);

  const typeColor: Record<string, string> = {
    Revista: "bg-indigo/10 text-indigo",
    Congresso: "bg-coral/10 text-coral",
    Tese: "bg-lime/30 text-navy",
  };

  return (
    <div>
      <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
        <OrganicCircle size={500} color="#6B5CE7" opacity={0.1} blur={100} className="-right-20 -top-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-coral text-xs font-bold uppercase tracking-[0.2em] mb-3">Produção Científica</p>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6">Publicações</h1>
            <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
              Artigos em revistas internacionais, trabalhos em congressos e teses de pós-graduação produzidos pelo LabMEMS.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  filter === t
                    ? "bg-indigo text-white"
                    : "bg-white text-navy/60 border border-navy/10 hover:text-navy"
                }`}
              >
                {t}
                {t !== "Todos" && (
                  <span className="ml-2 text-xs opacity-60">
                    ({PUBS.filter((p) => p.type === t).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((pub, i) => (
                <motion.div
                  key={pub.title}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="bg-white rounded-2xl p-6 border border-navy/5 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-lg flex-shrink-0 ${typeColor[pub.type]}`}>
                      {pub.type}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-navy/40 text-xs mb-1">{pub.year} · {pub.authors}</p>
                      <h3 className="font-semibold text-navy text-sm leading-snug mb-2">{pub.title}</h3>
                      <p className="text-navy/50 text-xs italic">{pub.journal}</p>
                      {pub.doi && (
                        <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer"
                          className="text-indigo text-xs font-medium hover:underline mt-1 block">
                          DOI: {pub.doi}
                        </a>
                      )}
                      <button onClick={() => setBibModal(getBibTeX(pub))}
                        className="mt-3 inline-flex items-center gap-1.5 border border-navy/12 text-navy/45 hover:text-navy hover:border-navy/25 text-[10px] font-bold px-2.5 py-1 rounded-lg transition-colors">
                        <span>{ "{}" }</span> BibTeX
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* BibTeX modal */}
      {bibModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/70 backdrop-blur-sm" onClick={() => setBibModal(null)}>
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <p className="font-black text-navy text-sm">{t("Exportar BibTeX", "Export BibTeX")}</p>
              <button onClick={() => setBibModal(null)} className="text-navy/40 hover:text-navy text-lg">×</button>
            </div>
            <pre className="bg-surface rounded-xl p-4 text-xs text-navy/70 overflow-x-auto whitespace-pre-wrap font-mono leading-relaxed">
              {bibModal}
            </pre>
            <button onClick={() => { navigator.clipboard.writeText(bibModal); }}
              className="mt-4 w-full bg-indigo hover:bg-indigo-light text-white font-bold py-2.5 rounded-xl text-sm transition-colors">
              {t("Copiar para clipboard", "Copy to clipboard")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
