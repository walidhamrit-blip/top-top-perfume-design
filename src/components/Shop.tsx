import { useEffect, useState } from "react";
import { products, type Product } from "../data";
import { useStore } from "../store";
import model from "../assets/model.webp";
import cream from "../assets/cream.webp";
import ProductCard, { Price, Stars } from "./ProductCard";
import { Parallax, Reveal, Title } from "./ui";

export function NewArrivals() {
  const { t } = useStore();
  return (
    <section id="shop" className="mx-auto max-w-6xl px-4 py-20">
      <Title title={t.newT} sub={t.newS} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {products.slice(0, 4).map((p, i) => <Reveal key={p.id} delay={i * 130}><ProductCard p={p} /></Reveal>)}
      </div>
    </section>
  );
}

function Countdown() {
  const { t } = useStore();
  // weekly offer: ends every Sunday at midnight (local time)
  const left = () => { const e = new Date(); e.setDate(e.getDate() + ((7 - e.getDay()) % 7)); e.setHours(23, 59, 59, 999); return Math.max(0, e.getTime() - Date.now()); };
  const [ms, setMs] = useState(left);
  useEffect(() => { const id = setInterval(() => setMs(left()), 1000); return () => clearInterval(id); }, []);
  const s = Math.floor(ms / 1000);
  const parts = [[Math.floor(s / 86400), t.days], [Math.floor(s / 3600) % 24, t.hours], [Math.floor(s / 60) % 60, t.mins], [s % 60, t.secs]] as const;
  return (
    <div className="mt-4 flex justify-center gap-2" dir="ltr">
      {parts.map(([v, l]) => (
        <div key={l} className="w-14 rounded-lg bg-rose py-1.5 text-white">
          <b key={v} className="pop block text-lg tabular-nums">{String(v).padStart(2, "0")}</b>
          <span className="block text-[9px] uppercase">{l}</span>
        </div>
      ))}
    </div>
  );
}

export function Promo() {
  const { t, lang, setQuick } = useStore();
  const deal: Product = products[0];
  return (
    <section id="about" className="mx-auto grid max-w-[1360px] gap-5 px-4 md:px-8 lg:grid-cols-[2fr_1.05fr_1fr]">
      <Reveal wipe>
        <div dir="ltr" className="group relative h-full min-h-[440px] overflow-hidden bg-[#c5868b]">
          <Parallax src={model} alt="" position="72% center" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4a1f27]/80 to-transparent sm:bg-gradient-to-r sm:from-[#4a1f27]/45" />
          <div dir={lang === "ar" ? "rtl" : "ltr"} className="absolute bottom-0 left-0 p-8 text-white sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:p-10">
            <p className="text-sm uppercase tracking-[.25em]">{t.skin}</p>
            <p className="my-1 font-display text-5xl font-bold xl:text-7xl">{t.off}</p>
            <p className="max-w-[240px]">{t.balance}</p>
            <a href="#products" className="shine mt-6 inline-block rounded-full bg-white px-7 py-3 text-xs font-semibold uppercase text-neutral-900 transition hover:bg-rose hover:text-white">{t.shopNow}</a>
          </div>
        </div>
      </Reveal>
      <Reveal wipe delay={150}>
        <div className="relative h-full min-h-[360px] overflow-hidden bg-[#efc3c4]"><Parallax src={cream} alt="" /></div>
      </Reveal>
      <Reveal delay={300}>
        <div className="flex h-full flex-col justify-center border border-rose/60 p-5 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[.3em] text-rose">{t.deal}</p>
          <button onClick={() => setQuick(deal)} className="mx-auto w-full max-w-[240px] rounded-xl bg-tile">
            <img src={deal.img} alt={deal.name[lang]} className="float w-full mix-blend-multiply" />
          </button>
          <h3 className="mt-3 text-sm">{deal.name[lang]}</h3>
          <Stars /><Price p={deal} />
          <Countdown />
        </div>
      </Reveal>
    </section>
  );
}

export function OurProducts({ tab, setTab }: { tab: Product["cat"]; setTab: (c: Product["cat"]) => void }) {
  const { t } = useStore();
  const tabs = [["makeup", t.makeup], ["skincare", t.skincare], ["health", t.health]] as const;
  return (
    <section id="products" className="mx-auto max-w-6xl px-4 py-20">
      <Title title={t.ourT} sub={t.ourS} />
      <div className="-mt-4 mb-10 flex justify-center gap-6">
        {tabs.map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} aria-pressed={tab === k} className={`border-b-2 pb-1 text-xs font-semibold uppercase tracking-wider transition ${tab === k ? "border-rose text-rose" : "border-transparent hover:text-rose"}`}>{l}</button>
        ))}
      </div>
      <div key={tab} className="flex flex-wrap justify-center gap-4 md:gap-6">
        {products.filter((p) => p.cat === tab).map((p, i) => (
          <div key={p.id} className="pop w-[calc(50%-8px)] md:w-[calc(25%-18px)]" style={{ animationDelay: `${i * 100}ms` }}><ProductCard p={p} /></div>
        ))}
      </div>
    </section>
  );
}
