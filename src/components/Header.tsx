import { useEffect, useState } from "react";
import { products } from "../data";
import { useStore, type Currency } from "../store";
import { Icon, Leaf } from "./ui";

export const Logo = ({ light = false }) => (
  <a href="#home" dir="ltr" className={`flex items-center gap-1 font-display text-2xl font-bold tracking-[.14em] sm:text-3xl ${light ? "text-white" : ""}`}>
    <Leaf className="h-6 w-6 text-rose sm:h-7 sm:w-7" />ARGIMA
  </a>
);

export default function Header() {
  const { t, lang, setLang, dark, toggleDark, currency, setCurrency, money, cart, wish, setPanel } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const on = () => { setScrolled(scrollY > 40); setProgress(scrollY / Math.max(1, document.body.scrollHeight - innerHeight)); };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  return (
    <>
      <div className="bg-[#120e0f] text-[11px] text-white/80">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3 px-4 py-2 md:px-8">
          <p className="hidden md:block">{t.promo}</p>
          <div className="ms-auto flex items-center gap-4">
            <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className="bg-[#120e0f] outline-none">
              <option value="EUR">EUR €</option><option value="USD">USD $</option><option value="SAR">SAR ﷼</option>
            </select>
            <div className="flex overflow-hidden rounded-full border border-white/20" dir="ltr">
              {(["en", "ar"] as const).map((l) => (
                <button key={l} lang={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`px-3 py-0.5 transition ${lang === l ? "bg-rose text-white" : "hover:bg-white/10"}`}>
                  {l === "en" ? "English" : "العربية"}
                </button>
              ))}
            </div>
            <button onClick={toggleDark} aria-label={dark ? t.light : t.dark} title={dark ? t.light : t.dark} className="relative flex h-6 w-12 items-center rounded-full border border-white/20" dir="ltr">
              <span className={`absolute flex h-5 w-5 items-center justify-center rounded-full bg-white text-black transition-all duration-500 ${dark ? "left-[25px] rotate-[360deg]" : "left-0.5"}`}>
                <Icon name={dark ? "moon" : "sun"} className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-40 border-b border-line transition-all duration-500 ${scrolled ? "bg-bg/80 py-2 shadow-xl shadow-black/5 backdrop-blur-xl" : "bg-bg py-4"}`}>
        <div className="mx-auto flex max-w-[1360px] items-center gap-2 px-4 md:px-8">
          <button className="lg:hidden" onClick={() => setMenu(!menu)} aria-label={t.menu} aria-expanded={menu}><Icon name={menu ? "close" : "menu"} /></button>
          <Logo />
          <nav onClick={() => setMenu(false)} className={`${menu ? "pop flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-4 border-b border-line bg-bg p-6 text-sm font-medium lg:static lg:ms-8 lg:flex lg:flex-row lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0`}>
            {[["home", t.home], ["about", t.about], ["shop", t.shop], ["blog", t.blog], ["contact", t.contact]].map(([id, label]) => (
              <a key={id} href={`#${id}`} className="relative transition-colors after:absolute after:-bottom-1 after:start-0 after:h-px after:w-0 after:bg-rose after:transition-all hover:text-rose hover:after:w-full">{label}</a>
            ))}
          </nav>
          <div className="ms-auto flex items-center gap-3 sm:gap-5">
            <p className="hidden text-sm text-muted xl:block">{t.call}: <b dir="ltr" className="inline-block text-ink">(+123) 4567 890</b></p>
            <button onClick={() => setPanel("search")} aria-label={t.search} className="hover:text-rose"><Icon name="search" /></button>
            <button onClick={() => setPanel("wish")} aria-label={t.wishlist} className="relative hover:text-rose"><Icon name="heart" /><Badge n={wish.length} /></button>
            <button onClick={() => setPanel("cart")} aria-label={t.cart} className="flex items-center gap-2 hover:text-rose">
              <span className="relative"><Icon name="bag" /><Badge n={count} /></span>
              <span className="hidden text-sm font-semibold sm:block">{money(totalOf(cart))}</span>
            </button>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-rose to-gold rtl:origin-right" style={{ transform: `scaleX(${progress})` }} />
      </header>
    </>
  );
}

export const totalOf = (cart: Record<string, number>) => products.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);

const Badge = ({ n }: { n: number }) => (
  <span key={n} className="pop absolute -end-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose px-1 text-[9px] font-semibold text-white">{n}</span>
);
