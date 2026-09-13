import { motion } from "framer-motion";
import { OrganicCircle } from "../components/ui/OrbDecorations";

const NEWS = [
  {
    date: "2 Set 2026",
    category: "Premiação",
    title: "LabMEMS recebe Prêmio CREA-RJ de Inovação Tecnológica 2026",
    excerpt: "O projeto de tratamento de água produzida por microfluídica desenvolvido em parceria com a Petrobras foi reconhecido como destaque nacional.",
    img: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=600&h=380&fit=crop&auto=format",
    color: "bg-lime text-navy",
  },
  {
    date: "18 Ago 2026",
    category: "Parceria",
    title: "Acordo de P&D com TotalEnergies para gêmeos digitais em plataformas de GNL",
    excerpt: "Novo contrato de 3 anos apoiará o desenvolvimento de modelos preditivos de escoamento para otimização de produção em campos de gás natural.",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=380&fit=crop&auto=format",
    color: "bg-coral text-white",
  },
  {
    date: "5 Jul 2026",
    category: "Publicação",
    title: "Artigo sobre membranas nanocondutoras para Blue Energy publicado na Nature Energy",
    excerpt: "O trabalho liderado pela Mestranda Juliana Torres demonstra densidade de potência recorde em células RED em escala microfluídica.",
    img: "https://images.unsplash.com/photo-1584949091598-c31daaaa4aa9?w=600&h=380&fit=crop&auto=format",
    color: "bg-indigo text-white",
  },
  {
    date: "22 Jun 2026",
    category: "Evento",
    title: "LabMEMS sedia o 1° Workshop Brasileiro de Microfluídica Aplicada à Energia",
    excerpt: "Evento reuniu mais de 200 pesquisadores de 35 instituições para discutir o estado da arte em aplicações microfluídicas para o setor energético.",
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=380&fit=crop&auto=format",
    color: "bg-lime text-navy",
  },
  {
    date: "10 Mai 2026",
    category: "Formação",
    title: "Três doutores defendem teses com distinção no LabMEMS em 2026",
    excerpt: "Ana Beatriz Silva, Pedro Henrique Costa e Marcos Lopes concluíram seus doutorados com louvor, reforçando a excelência do programa de pós-graduação.",
    img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=380&fit=crop&auto=format",
    color: "bg-coral text-white",
  },
  {
    date: "3 Abr 2026",
    category: "Equipamento",
    title: "Novo sistema FEMTOPRINT de segunda geração instalado no laboratório",
    excerpt: "O equipamento, adquirido com recursos FAPERJ-EQUIPAMENTOS, oferece resolução de 200 nm e capacidade de gravação em substrato de quartzo fundido.",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=380&fit=crop&auto=format",
    color: "bg-indigo text-white",
  },
];

export default function Noticias() {
  return (
    <div>
      <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
        <OrganicCircle size={500} color="#6B5CE7" opacity={0.1} blur={100} className="-right-20 -top-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-coral text-xs font-bold uppercase tracking-[0.2em] mb-3">Últimas Atualizações</p>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6">Notícias</h1>
            <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
              Novidades sobre projetos, parcerias, publicações e eventos do LabMEMS.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl overflow-hidden border border-navy/5 shadow-sm mb-8 grid grid-cols-1 lg:grid-cols-2"
          >
            <div className="relative h-64 lg:h-auto bg-navy/10">
              <img
                src={NEWS[0].img}
                alt={NEWS[0].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy/30 to-transparent" />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${NEWS[0].color}`}>
                  {NEWS[0].category}
                </span>
                <span className="text-navy/40 text-xs">{NEWS[0].date}</span>
              </div>
              <h2 className="text-2xl font-extrabold text-navy mb-3 leading-tight">{NEWS[0].title}</h2>
              <p className="text-navy/60 text-sm leading-relaxed mb-5">{NEWS[0].excerpt}</p>
              <button className="text-indigo font-semibold text-sm hover:text-indigo-light transition-colors self-start">
                Ler mais →
              </button>
            </div>
          </motion.div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {NEWS.slice(1).map((news, i) => (
              <motion.article
                key={news.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl overflow-hidden border border-navy/5 hover:shadow-md transition-shadow group cursor-pointer"
              >
                <div className="relative h-44 bg-navy/5">
                  <img
                    src={news.img}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${news.color}`}>
                      {news.category}
                    </span>
                    <span className="text-navy/40 text-xs">{news.date}</span>
                  </div>
                  <h3 className="font-bold text-navy text-sm leading-snug mb-2 group-hover:text-indigo transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-navy/55 text-xs leading-relaxed line-clamp-3">{news.excerpt}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
