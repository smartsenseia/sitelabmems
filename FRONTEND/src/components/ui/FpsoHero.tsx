import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router";
import { useLang } from "../../context/LangContext";

const VW = 580;
const VH = 300;

interface Hotspot {
  id: string;
  cx: number;
  cy: number;
  label: Record<"pt" | "en", string>;
  caseTitle: Record<"pt" | "en", string>;
  desc: Record<"pt" | "en", string>;
  num: string;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: "water",
    cx: 113, cy: 173,
    label: { pt: "Água Produzida", en: "Produced Water" },
    caseTitle: { pt: "Plataforma Água–Energia", en: "Water–Energy Platform" },
    desc: { pt: "Separação por membranas + recuperação de calor", en: "Membrane separation + heat recovery" },
    num: "01",
  },
  {
    id: "eor",
    cx: 203, cy: 160,
    label: { pt: "EOR & Reservatório", en: "EOR & Reservoir" },
    caseTitle: { pt: "EOR: Micromodelos (MiMo)", en: "EOR: Micromodels (MiMo)" },
    desc: { pt: "Visualização pore-scale — HPHT", en: "Pore-scale visualization — HPHT" },
    num: "02",
  },
  {
    id: "whru",
    cx: 397, cy: 161,
    label: { pt: "WHRU / Turbinas", en: "WHRU / Turbines" },
    caseTitle: { pt: "Recuperação de Calor (WHRU)", en: "Exhaust Heat Recovery (WHRU)" },
    desc: { pt: "Exaustão de turbinas → cogeração TRL 4–7", en: "Turbine exhaust → cogeneration TRL 4–7" },
    num: "05",
  },
  {
    id: "h2",
    cx: 469, cy: 168,
    label: { pt: "Hidrogênio Verde", en: "Green Hydrogen" },
    caseTitle: { pt: "Plataforma H₂ Baixo Carbono", en: "Low-Carbon Hydrogen Platform" },
    desc: { pt: "Eletrólise + integração térmica — TRL 1–6", en: "Electrolysis + thermal integration — TRL 1–6" },
    num: "07",
  },
];

const STARS: Array<{ cx: number; cy: number; r: number; op: number }> = [
  { cx: 42, cy: 18, r: 0.8, op: 0.55 }, { cx: 110, cy: 8, r: 0.7, op: 0.45 },
  { cx: 175, cy: 28, r: 1.0, op: 0.6 }, { cx: 225, cy: 13, r: 0.6, op: 0.5 },
  { cx: 295, cy: 34, r: 0.9, op: 0.55 }, { cx: 345, cy: 7, r: 0.7, op: 0.45 },
  { cx: 395, cy: 22, r: 0.8, op: 0.5 }, { cx: 448, cy: 11, r: 1.0, op: 0.6 },
  { cx: 502, cy: 31, r: 0.7, op: 0.5 }, { cx: 542, cy: 16, r: 0.9, op: 0.55 },
  { cx: 78, cy: 48, r: 0.5, op: 0.4 }, { cx: 152, cy: 52, r: 0.7, op: 0.45 },
  { cx: 265, cy: 45, r: 0.6, op: 0.4 }, { cx: 418, cy: 40, r: 0.8, op: 0.5 },
  { cx: 512, cy: 52, r: 0.5, op: 0.4 }, { cx: 330, cy: 20, r: 0.5, op: 0.35 },
  { cx: 35, cy: 62, r: 0.6, op: 0.4 }, { cx: 490, cy: 62, r: 0.7, op: 0.45 },
];

const DECK_LIGHTS = [98, 195, 305, 398, 488];
const PORTHOLES = [92, 128, 163, 200, 238, 338, 378, 438, 478, 512];

export default function FpsoHero() {
  const [activeHs, setActiveHs] = useState<string | null>(null);
  const { lang, t } = useLang();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <div ref={containerRef} className="relative w-full select-none">
      <motion.div style={{ y: parallaxY }} className="w-full">
        <svg
          viewBox={`0 0 ${VW} ${VH}`}
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto block"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="fp-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0A0820" />
              <stop offset="65%" stopColor="#12103A" />
              <stop offset="100%" stopColor="#1A184A" />
            </linearGradient>
            <linearGradient id="fp-sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0F1E42" />
              <stop offset="100%" stopColor="#060C1C" />
            </linearGradient>
            <linearGradient id="fp-hull" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2E2B6E" />
              <stop offset="100%" stopColor="#1C1A48" />
            </linearGradient>
            <linearGradient id="fp-mod" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#262464" />
              <stop offset="100%" stopColor="#18164C" />
            </linearGradient>
            <radialGradient id="fp-flame" cx="50%" cy="75%" r="50%">
              <stop offset="0%" stopColor="#FFE060" />
              <stop offset="55%" stopColor="#FF7020" />
              <stop offset="100%" stopColor="#E85D3C" stopOpacity="0" />
            </radialGradient>
            <filter id="fp-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* SKY */}
          <rect width={VW} height={VH} fill="url(#fp-sky)" />

          {/* Stars */}
          {STARS.map((s, i) => (
            <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="white" opacity={s.op} />
          ))}

          {/* Moon */}
          <circle cx={518} cy={36} r={18} fill="#E0D8C0" opacity={0.07} />
          <circle cx={524} cy={33} r={13} fill="#E0D8C0" opacity={0.11} />
          <circle cx={524} cy={33} r={10} fill="url(#fp-sky)" opacity={0.92} />

          {/* Horizon atmospheric glow */}
          <ellipse cx={290} cy={246} rx={210} ry={14} fill="#1E1B6A" opacity={0.3} />

          {/* SEA */}
          <rect x={0} y={248} width={VW} height={52} fill="url(#fp-sea)" />

          {/* Wave 1 — surface (y-translation, no path morphing) */}
          <motion.g
            animate={{ y: [-3, 3, -3] }}
            transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity }}
          >
            <path
              d="M 0 251 Q 72 245 145 251 Q 218 257 290 251 Q 362 245 435 251 Q 507 257 580 251 L 580 270 L 0 270 Z"
              fill="#172248"
              opacity={0.8}
            />
          </motion.g>

          {/* Wave 2 — deeper */}
          <motion.g
            animate={{ y: [2, -2, 2] }}
            transition={{ duration: 6.5, ease: "easeInOut", repeat: Infinity, delay: 1.2 }}
          >
            <path
              d="M 0 256 Q 96 250 192 256 Q 288 262 385 256 Q 482 250 580 256 L 580 278 L 0 278 Z"
              fill="#0F1A38"
              opacity={0.65}
            />
          </motion.g>

          {/* Wave 3 — foam caps */}
          <motion.g
            animate={{ y: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 3.2, ease: "easeInOut", repeat: Infinity, delay: 0.5 }}
          >
            <path
              d="M 0 249 Q 48 246 96 249 Q 144 252 192 249 Q 240 246 290 249 Q 340 252 388 249 Q 436 246 485 249 Q 533 252 580 249 L 580 255 L 0 255 Z"
              fill="#1E3065"
              opacity={0.45}
            />
          </motion.g>

          {/* HULL BELOW WATERLINE */}
          <path d="M 68 248 L 532 248 L 526 282 L 74 282 Z" fill="#060C18" opacity={0.9} />
          <path d="M 68 248 L 532 248 L 532 256 L 68 256 Z" fill="#1E1B4B" opacity={0.18} />

          {/* MAIN HULL */}
          <path d="M 55 244 L 62 207 L 532 207 L 537 244 Z" fill="url(#fp-hull)" />
          {/* Bow */}
          <path d="M 55 244 L 44 254 L 48 244 L 56 220 L 62 207 Z" fill="#14124C" />
          {/* Hull highlight stripe */}
          <path d="M 60 216 L 530 216 L 532 220 L 60 220 Z" fill="#3D3A82" opacity={0.22} />

          {/* WATERLINE CORAL STRIPE */}
          <rect x={55} y={237} width={484} height={7} rx={1} fill="#E85D3C" opacity={0.55} />

          {/* PORTHOLES */}
          {PORTHOLES.map((x, i) => (
            <circle key={i} cx={x} cy={227} r={3.5} fill="#0C0A22" stroke="#6B5CE7" strokeWidth={0.8} opacity={0.72} />
          ))}

          {/* MAIN DECK */}
          <rect x={62} y={201} width={472} height={9} rx={1} fill="#252578" />
          <rect x={62} y={201} width={472} height={2.5} rx={1} fill="#6B5CE7" opacity={0.45} />
          <rect x={72} y={205} width={458} height={1} rx={0.5} fill="#6B5CE7" opacity={0.3} />
          <rect x={72} y={208} width={458} height={1} rx={0.5} fill="#6B5CE7" opacity={0.18} />

          {/* BOW TURRET / MOORING */}
          <circle cx={72} cy={217} r={10} fill="#1C1A58" stroke="#6B5CE7" strokeWidth={1} />
          <circle cx={72} cy={217} r={5} fill="#252590" />
          <line x1={64} y1={224} x2={44} y2={258} stroke="#6B5CE7" strokeWidth={1} opacity={0.35} />
          <line x1={80} y1={224} x2={80} y2={258} stroke="#6B5CE7" strokeWidth={1} opacity={0.35} />

          {/* MODULE A — Water Treatment (x=80–148, y=163–204) */}
          <rect x={80} y={163} width={67} height={41} rx={2} fill="url(#fp-mod)" />
          <rect x={80} y={163} width={67} height={6} rx={2} fill="#6B5CE7" opacity={0.55} />
          <circle cx={100} cy={183} r={9} fill="#141236" stroke="#6B5CE7" strokeWidth={0.9} opacity={0.8} />
          <circle cx={100} cy={183} r={5} fill="#252590" opacity={0.6} />
          <rect x={116} y={172} width={22} height={20} rx={1} fill="#141236" />
          <rect x={119} y={176} width={16} height={2} rx={0.5} fill="#6B5CE7" opacity={0.55} />
          <rect x={119} y={181} width={16} height={2} rx={0.5} fill="#6B5CE7" opacity={0.4} />
          <rect x={119} y={186} width={12} height={2} rx={0.5} fill="#6B5CE7" opacity={0.3} />

          {/* MODULE B — EOR/Separation (x=154–248, y=152–204) */}
          <rect x={154} y={152} width={93} height={52} rx={2} fill="url(#fp-mod)" />
          <rect x={154} y={152} width={93} height={6} rx={2} fill="#E85D3C" opacity={0.35} />
          <line x1={196} y1={158} x2={196} y2={204} stroke="#6B5CE7" strokeWidth={0.6} opacity={0.3} />
          <rect x={161} y={163} width={30} height={28} rx={1} fill="#141236" />
          <rect x={200} y={160} width={39} height={32} rx={1} fill="#141236" />
          <rect x={165} y={194} width={78} height={2.5} rx={1} fill="#6B5CE7" opacity={0.4} />

          {/* MODULE C — Central Processing (x=256–356, y=146–204) */}
          <rect x={256} y={146} width={98} height={58} rx={2} fill="url(#fp-mod)" />
          <rect x={256} y={146} width={98} height={7} rx={2} fill="#6B5CE7" opacity={0.6} />
          <line x1={290} y1={153} x2={290} y2={204} stroke="#6B5CE7" strokeWidth={0.6} opacity={0.28} />
          <line x1={324} y1={153} x2={324} y2={204} stroke="#6B5CE7" strokeWidth={0.6} opacity={0.28} />
          <rect x={262} y={158} width={24} height={33} rx={1} fill="#141236" />
          <rect x={294} y={156} width={26} height={36} rx={1} fill="#141236" />
          <rect x={328} y={158} width={20} height={30} rx={1} fill="#141236" />
          <rect x={265} y={152} width={8} height={4} rx={0.5} fill="#E85D3C" opacity={0.38} />
          <rect x={280} y={152} width={8} height={4} rx={0.5} fill="#E85D3C" opacity={0.38} />

          {/* MODULE D — WHRU/Power (x=364–430, y=152–204) */}
          <rect x={364} y={152} width={64} height={52} rx={2} fill="url(#fp-mod)" />
          <rect x={364} y={152} width={64} height={6} rx={2} fill="#E85D3C" opacity={0.45} />
          <rect x={372} y={163} width={20} height={28} rx={1} fill="#141236" />
          <rect x={398} y={160} width={22} height={32} rx={1} fill="#141236" />
          {/* Exhaust stacks */}
          <rect x={375} y={130} width={12} height={24} rx={2} fill="#1A1C5A" />
          <rect x={396} y={125} width={12} height={29} rx={2} fill="#1A1C5A" />
          <rect x={375} y={128} width={12} height={5} rx={1} fill="#252592" opacity={0.7} />
          <rect x={396} y={123} width={12} height={5} rx={1} fill="#252592" opacity={0.7} />

          {/* MODULE E — H₂/Utilities (x=440–502, y=160–204) */}
          <rect x={440} y={160} width={60} height={44} rx={2} fill="url(#fp-mod)" />
          <rect x={440} y={160} width={60} height={6} rx={2} fill="#6B5CE7" opacity={0.5} />
          <circle cx={466} cy={181} r={13} fill="#141236" stroke="#6B5CE7" strokeWidth={0.9} opacity={0.85} />
          <circle cx={466} cy={181} r={7.5} fill="#1E1C5C" opacity={0.7} />
          <circle cx={466} cy={181} r={3.5} fill="#6B5CE7" opacity={0.55} />

          {/* CRANE (x≈175) */}
          <rect x={176} y={106} width={5} height={62} rx={1} fill="#1C1E5A" />
          <line x1={179} y1={106} x2={222} y2={122} stroke="#1C1E5A" strokeWidth={3.5} strokeLinecap="round" />
          <line x1={179} y1={106} x2={210} y2={168} stroke="#252578" strokeWidth={0.9} opacity={0.42} />
          <line x1={179} y1={106} x2={158} y2={168} stroke="#252578" strokeWidth={0.9} opacity={0.42} />
          <line x1={220} y1={125} x2={220} y2={164} stroke="#6B5CE7" strokeWidth={0.9} opacity={0.5} strokeDasharray="2,2" />

          {/* FLARE TOWER (stern) */}
          <rect x={487} y={103} width={5} height={62} rx={1} fill="#1C1E5A" />
          <line x1={492} y1={110} x2={551} y2={97} stroke="#1C1E5A" strokeWidth={4.5} strokeLinecap="round" />
          <line x1={492} y1={110} x2={551} y2={97} stroke="#252578" strokeWidth={2} strokeLinecap="round" opacity={0.45} />
          <line x1={492} y1={103} x2={516} y2={168} stroke="#252578" strokeWidth={0.9} opacity={0.38} />

          {/* Flare flame */}
          <motion.g
            animate={{ scale: [1, 1.2, 0.88, 1.12, 1], opacity: [0.9, 1, 0.78, 1, 0.9] }}
            transition={{ duration: 2.8, ease: "easeInOut", repeat: Infinity }}
            style={{ transformOrigin: "550px 95px", transformBox: "fill-box" }}
          >
            <ellipse cx={550} cy={95} rx={5.5} ry={9} fill="url(#fp-flame)" filter="url(#fp-glow)" />
            <ellipse cx={550} cy={97} rx={3} ry={5.5} fill="#FFB040" opacity={0.85} />
          </motion.g>

          {/* HELIPAD */}
          <circle cx={516} cy={183} r={14} fill="#181840" stroke="#6B5CE7" strokeWidth={1} opacity={0.75} />
          <circle cx={516} cy={183} r={10} fill="none" stroke="#6B5CE7" strokeWidth={0.8} strokeDasharray="3,2" opacity={0.5} />
          <text x={516} y={187} textAnchor="middle" fill="#6B5CE7" fontSize={9} fontWeight="bold" opacity={0.75} fontFamily="sans-serif">H</text>

          {/* NAVIGATION LIGHTS */}
          <motion.circle cx={47} cy={227} r={3.5} fill="#FF4444" filter="url(#fp-glow)"
            animate={{ opacity: [0.95, 0.12, 0.95] }}
            transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
          />
          <motion.circle cx={537} cy={227} r={3.5} fill="#44FF88" filter="url(#fp-glow)"
            animate={{ opacity: [0.9, 0.12, 0.9] }}
            transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, delay: 0.35 }}
          />

          {/* Deck lights */}
          {DECK_LIGHTS.map((x, i) => (
            <motion.circle key={i} cx={x} cy={204} r={2.2} fill="white"
              animate={{ opacity: [0.8, 0.3, 0.8] }}
              transition={{ duration: 3.5 + i * 0.5, ease: "easeInOut", repeat: Infinity, delay: i * 0.45 }}
            />
          ))}

          {/* SMOKE — stack 1 */}
          {[0, 1, 2].map((i) => (
            <motion.circle
              key={`sm1-${i}`}
              cx={381 + i}
              cy={130}
              r={3 + i * 0.5}
              fill="#3A3868"
              animate={{
                cy: [130, 110, 90],
                opacity: [0, 0.45, 0],
                r: [3 + i * 0.5, 5 + i, 8 + i * 1.2],
                cx: [381 + i, 379 + i, 376 + i],
              }}
              transition={{ duration: 3.5, ease: "easeOut", repeat: Infinity, delay: i * 1.15 }}
            />
          ))}

          {/* SMOKE — stack 2 */}
          {[0, 1, 2].map((i) => (
            <motion.circle
              key={`sm2-${i}`}
              cx={402 + i}
              cy={123}
              r={4 + i * 0.5}
              fill="#2E2C58"
              animate={{
                cy: [123, 100, 78],
                opacity: [0, 0.4, 0],
                r: [4 + i * 0.5, 7 + i, 11 + i * 1.3],
                cx: [402 + i, 404 + i, 406 + i],
              }}
              transition={{ duration: 4.5, ease: "easeOut", repeat: Infinity, delay: i * 1.5 + 0.6 }}
            />
          ))}

          {/* HOTSPOT visual indicators (SVG, non-interactive) */}
          {HOTSPOTS.map((hs) => (
            <g key={hs.id} aria-hidden="true">
              <circle cx={hs.cx} cy={hs.cy} r={11} fill="#E85D3C" opacity={0.1} />
              <circle cx={hs.cx} cy={hs.cy} r={6} fill="#E85D3C" opacity={0.22} />
              <circle cx={hs.cx} cy={hs.cy} r={3.5} fill="#E85D3C" opacity={0.88} />
            </g>
          ))}
        </svg>

        {/* HOTSPOT INTERACTIVE OVERLAY */}
        <div
          className="absolute inset-0"
          role="group"
          aria-label={t("Sistemas LabMEMS no FPSO — clique para explorar", "LabMEMS systems on the FPSO — click to explore")}
        >
          {HOTSPOTS.map((hs) => {
            const left = (hs.cx / VW) * 100;
            const top = (hs.cy / VH) * 100;
            const isActive = activeHs === hs.id;
            const flipLeft = hs.cx > VW / 2;

            return (
              <div
                key={hs.id}
                className="absolute"
                style={{ left: `${left}%`, top: `${top}%`, transform: "translate(-50%,-50%)", zIndex: isActive ? 30 : 10 }}
              >
                {/* Pulsing outer ring */}
                <motion.div
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    width: 28, height: 28, top: -14, left: -14,
                    backgroundColor: "#E85D3C",
                  }}
                  animate={{ scale: [0.8, 2.6, 0.8], opacity: [0.45, 0, 0.45] }}
                  transition={{
                    duration: 2.5, ease: "easeInOut", repeat: Infinity,
                    delay: HOTSPOTS.findIndex((h) => h.id === hs.id) * 0.42,
                  }}
                />

                {/* Interactive button */}
                <button
                  aria-label={`${hs.label[lang as "pt" | "en"]} — Case ${hs.num}: ${hs.caseTitle[lang as "pt" | "en"]}`}
                  className="relative z-10 rounded-full border-2 border-white/75 shadow-lg cursor-pointer transition-transform duration-150 hover:scale-125 focus:scale-125 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  style={{ width: 24, height: 24, backgroundColor: "#E85D3C", boxShadow: "0 0 12px rgba(232,93,60,0.5)" }}
                  onMouseEnter={() => setActiveHs(hs.id)}
                  onMouseLeave={() => setActiveHs(null)}
                  onFocus={() => setActiveHs(hs.id)}
                  onBlur={() => setActiveHs(null)}
                  onClick={() => navigate("/cases")}
                />

                {/* Tooltip */}
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 5, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.15 }}
                    className={`absolute z-20 rounded-xl p-3 shadow-2xl w-48 pointer-events-none ${flipLeft ? "right-8" : "left-8"}`}
                    style={{
                      top: -14,
                      backgroundColor: "#1E1B4B",
                      border: "1px solid rgba(107,92,231,0.4)",
                    }}
                  >
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <span className="text-white text-[9px] font-black px-1.5 py-0.5 rounded-full leading-none"
                        style={{ backgroundColor: "#E85D3C" }}>
                        Case {hs.num}
                      </span>
                    </div>
                    <p className="text-white font-bold text-xs leading-tight mb-0.5">
                      {hs.label[lang as "pt" | "en"]}
                    </p>
                    <p className="text-[11px] font-semibold leading-snug mb-1.5" style={{ color: "#8B7EF0" }}>
                      {hs.caseTitle[lang as "pt" | "en"]}
                    </p>
                    <p className="text-white/50 text-[10px] leading-snug">
                      {hs.desc[lang as "pt" | "en"]}
                    </p>
                    <p className="text-[10px] font-semibold mt-2" style={{ color: "#E85D3C" }}>
                      {t("Ver case →", "View case →")}
                    </p>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* MOBILE HOTSPOT CARDS */}
      <div className="lg:hidden mt-3 grid grid-cols-2 gap-2">
        {HOTSPOTS.map((hs) => (
          <button
            key={hs.id}
            onClick={() => navigate("/cases")}
            aria-label={`${hs.label[lang as "pt" | "en"]} — ${hs.caseTitle[lang as "pt" | "en"]}`}
            className="text-left rounded-xl p-3 transition-colors focus:outline-none"
            style={{
              backgroundColor: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(232,93,60,0.4)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: "#E85D3C" }} />
              <span className="text-[9px] font-black" style={{ color: "#E85D3C" }}>Case {hs.num}</span>
            </div>
            <p className="text-white text-xs font-bold leading-tight">{hs.label[lang as "pt" | "en"]}</p>
            <p className="text-[9px] mt-0.5 leading-snug" style={{ color: "rgba(255,255,255,0.4)" }}>
              {hs.caseTitle[lang as "pt" | "en"]}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
