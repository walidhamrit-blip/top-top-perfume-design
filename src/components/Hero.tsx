import { useEffect, useState } from "react";
import { useStore } from "../store";
import hero1 from "../assets/hero1.webp";
import hero2 from "../assets/hero2.webp";
import hero3 from "../assets/hero3.webp";
import { Icon } from "./ui";

const slides = [
  { img: hero1, dark: false, en: ["Real cover cushion", "Face Makeup", "Sale 40% Off"], ar: ["كوشن بتغطية طبيعية", "مكياج الوجه", "خصم 40٪"] },
  { img: hero2, dark: true, en: ["The golden elixir", "Parfum &", "Precious Serum"], ar: ["الإكسير الذهبي", "عطر فاخر", "وسيروم ثمين"] },
  { img: hero3, dark: false, en: ["Couture colour", "Velvet Lips", "New Collection"], ar: ["ألوان الأزياء الراقية", "شفاه مخملية", "مجموعة جديدة"] },
];
const DURATION = 7000;

export default function Hero() {
  const { t, lang } = useStore();
  const [i, setI] = useState(-1);
  useEffect(() => { const id = setTimeout(() => setI(0), 1600); return () => clearTimeout(id); }, []);
  useEffect(() => {
    if (i < 0) return;
    const id = setTimeout(() => setI((x) => (x + 1) % slides.length), DURATION);
    return () => clearTimeout(id);
  }, [i]);
  const active = Math.max(i, 0);

  return (
    <section id="home" className="relative h-[640px] overflow-hidden bg-soft md:h-[clamp(460px,42vw,720px)]">
      {slides.map((s, n) => {
        const [kicker, a, b] = s[lang];
        const light = s.dark;
        return (
          // physical layout stays left-image / right-text to match the photography
          <div key={n} dir="ltr" inert={n !== active} className={`slide absolute inset-0 transition-opacity duration-[1400ms] ${n === active ? "opacity-100" : "opacity-0"} ${n === i ? "on" : ""} ${light ? "bg-[#24101c]" : "bg-[#e9e0da]"}`}>
            <div className="absolute inset-x-0 top-0 h-[58%] overflow-hidden md:h-full">
              <img src={s.img} alt={`${a} ${b}`} className="h-full w-full object-cover object-[18%_center] md:object-center" />
            </div>
            <div className={`absolute inset-x-0 bottom-0 flex h-[42%] items-center justify-center md:inset-y-0 md:left-auto md:right-0 md:h-full md:w-[44%] md:justify-start ${light ? "text-white" : "text-[#1b1415]"}`}>
              <div dir={lang === "ar" ? "rtl" : "ltr"} className="px-6 pb-6 text-center md:pb-0 md:text-start">
                <p className="fade mb-2 text-xs uppercase tracking-[.35em] md:text-sm">{kicker}</p>
                <h1 className="font-display text-4xl leading-[1.05] md:text-5xl xl:text-7xl">
                  <span className="line"><span className="font-medium">{a}</span></span>
                  <span className="line"><span className="font-bold uppercase" style={{ transitionDelay: ".15s" }}>{b}</span></span>
                </h1>
                <div className="fade mt-5 md:mt-8">
                  <a href="#shop" className="shine inline-flex items-center gap-3 rounded-full bg-rose px-8 py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-xl shadow-rose/30 transition hover:scale-105">
                    {t.shopNow}<Icon name="arrow" className={`h-4 w-4 ${lang === "ar" ? "rotate-180" : ""}`} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      })}
      {Array.from({ length: 9 }, (_, n) => (
        <span key={n} aria-hidden className="petal" style={{ left: `${(n * 23 + 5) % 100}%`, animationDuration: `${9 + (n % 4) * 3}s`, animationDelay: `${n * 1.3}s`, scale: `${0.6 + (n % 3) * 0.3}`, opacity: 0 }} />
      ))}
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2" dir="ltr">
        {slides.map((_, n) => (
          <button key={n} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} className={`h-1.5 overflow-hidden rounded-full bg-neutral-500/50 transition-all ${n === active ? "w-12" : "w-4"}`}>
            {n === i && <span className="block h-full origin-left bg-rose" style={{ animation: `progress ${DURATION}ms linear both` }} />}
          </button>
        ))}
      </div>
    </section>
  );
}
