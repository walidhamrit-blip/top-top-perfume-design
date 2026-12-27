import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { dict, type Lang, type T } from "./i18n";
import type { Product } from "./data";

export type Currency = "EUR" | "USD" | "SAR";
const rates: Record<Currency, number> = { EUR: 1, USD: 1.08, SAR: 4.05 }; // indicative demo rates

type Store = {
  lang: Lang; setLang: (l: Lang) => void; t: T;
  dark: boolean; toggleDark: () => void;
  currency: Currency; setCurrency: (c: Currency) => void; money: (n: number) => string;
  cart: Record<string, number>; setQty: (id: string, q: number) => void; addToCart: (p: Product) => void;
  wish: string[]; toggleWish: (id: string) => void;
  panel: "cart" | "wish" | "search" | null; setPanel: (p: Store["panel"]) => void;
  quick: Product | null; setQuick: (p: Product | null) => void;
  toast: string; notify: (m: string) => void;
};

const Ctx = createContext<Store>(null!);
export const useStore = () => useContext(Ctx);

function useSaved<V>(key: string, initial: V) {
  const [v, setV] = useState<V>(() => {
    try { const s = localStorage.getItem(key); return s ? (JSON.parse(s) as V) : initial; } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* storage unavailable */ } }, [key, v]);
  return [v, setV] as const;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useSaved<Lang>("argima-lang", "en");
  const [dark, setDark] = useSaved("argima-dark", false);
  const [currency, setCurrency] = useSaved<Currency>("argima-cur", "EUR");
  const [cart, setCart] = useSaved<Record<string, number>>("argima-cart", {});
  const [wish, setWish] = useSaved<string[]>("argima-wish", []);
  const [panel, setPanel] = useState<Store["panel"]>(null);
  const [quick, setQuick] = useState<Product | null>(null);
  const [toast, setToast] = useState("");
  const timer = useRef<number>(0);
  const t = dict[lang];

  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"; }, [lang]);
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); document.documentElement.style.colorScheme = dark ? "dark" : "light"; }, [dark]);
  useEffect(() => {
    document.body.style.overflow = panel || quick ? "hidden" : "";
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setPanel(null); setQuick(null); } };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [panel, quick]);

  const notify = (m: string) => { setToast(m); clearTimeout(timer.current); timer.current = window.setTimeout(() => setToast(""), 2600); };
  const setQty = (id: string, q: number) => setCart((c) => { const n = { ...c }; if (q <= 0) delete n[id]; else n[id] = q; return n; });
  const money = (n: number) => new Intl.NumberFormat(lang === "ar" ? "ar-u-nu-latn" : "en-IE", { style: "currency", currency }).format(n * rates[currency]);

  return (
    <Ctx.Provider value={{
      lang, setLang, t, dark, toggleDark: () => setDark((d) => !d), currency, setCurrency, money, cart, setQty,
      addToCart: (p) => { setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + 1 })); notify(t.added); },
      wish, toggleWish: (id) => setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
      panel, setPanel, quick, setQuick, toast, notify,
    }}>
      {children}
    </Ctx.Provider>
  );
}
