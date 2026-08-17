import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang } from "./site";

type Ctx = {
  lang: Lang;
  dir: "rtl" | "ltr";
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  tr: <T extends { en: string; ar: string }>(o: T) => string;
};

const SiteCtx = createContext<Ctx | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const sl = localStorage.getItem("alhamd-lang") as Lang | null;
    const st = localStorage.getItem("alhamd-theme") as "light" | "dark" | null;
    if (sl === "ar" || sl === "en") setLangState(sl);
    if (st === "light" || st === "dark") setTheme(st);
  }, []);

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.classList.toggle("font-ar", lang === "ar");
    localStorage.setItem("alhamd-lang", lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("alhamd-theme", theme);
  }, [theme]);

  const tr = useCallback(
    <T extends { en: string; ar: string }>(o: T) => (lang === "ar" ? o.ar : o.en),
    [lang],
  );

  return (
    <SiteCtx.Provider
      value={{
        lang,
        dir: lang === "ar" ? "rtl" : "ltr",
        setLang: setLangState,
        toggleLang: () => setLangState((l) => (l === "ar" ? "en" : "ar")),
        theme,
        toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
        tr,
      }}
    >
      {children}
    </SiteCtx.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteCtx);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const [shown, setShown] = useState(false);
  const ref = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -20px 0px", threshold: 0.05 },
    );
    io.observe(node);
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}
