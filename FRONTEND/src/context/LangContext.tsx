import { createContext, useContext, useState, type ReactNode } from "react";

type Lang = "pt" | "en";

interface LangCtx {
  lang: Lang;
  toggle: () => void;
  t: (pt: string, en: string) => string;
}

const LangContext = createContext<LangCtx>({
  lang: "pt",
  toggle: () => {},
  t: (pt) => pt,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");
  const toggle = () => setLang((l) => (l === "pt" ? "en" : "pt"));
  const t = (pt: string, en: string) => (lang === "pt" ? pt : en);
  return <LangContext.Provider value={{ lang, toggle, t }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
