import { useState } from "react";
import { products, type Product, type L } from "../data";
import { useStore } from "../store";
import catMakeup from "../assets/catMakeup.webp";
import catSkin from "../assets/catSkin.webp";
import catEyes from "../assets/catEyes.webp";
import catTools from "../assets/catTools.webp";
import catLash from "../assets/catLash.webp";
import natural from "../assets/natural.webp";
import blog1 from "../assets/blog1.webp";
import blog2 from "../assets/blog2.webp";
import blog3 from "../assets/blog3.webp";
import { Icon, Parallax, Reveal, Title } from "./ui";

export function Marquee() {
  const { lang } = useStore();
  const words = lang === "ar" ? ["إشراقة", "أناقة", "عناية", "طبيعة", "جمال خالد"] : ["Radiance", "Elegance", "Skin ritual", "Botanicals", "Timeless beauty"];
  return (
    <div className="overflow-hidden border-y border-line py-4" dir="ltr" aria-hidden>
      <div className="marquee flex w-max">
        {[0, 1, 2, 3].map((k) => words.map((w) => (
          <span key={k + w} className="flex items-center whitespace-nowrap font-display text-3xl italic text-muted md:text-5xl"><span className="px-8">{w}</span><span className="text-xl text-rose">✦</span></span>
        )))}
      </div>
    </div>
  );
}

export function Features() {
  const { t } = useStore();
  const list = [["truck", t.f1, t.f1s], ["back", t.f2, t.f2s], ["headset", t.f3, t.f3s], ["card", t.f4, t.f4s]] as const;
  return (
    <div className="mx-auto max-w-[1360px] px-4 md:px-8">
      <Reveal className="grid gap-6 bg-gradient-to-r from-[#e85d77] to-[#f07f90] p-8 text-white sm:grid-cols-2 lg:grid-cols-4">
        {list.map(([icon, a, b]) => (
          <div key={icon} className="group flex items-center gap-4 lg:justify-center">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/60 transition duration-500 group-hover:rotate-[360deg] group-hover:bg-white group-hover:text-rose"><Icon name={icon} className="h-6 w-6" /></span>
            <div><p className="text-xs font-bold uppercase">{a}</p><p className="text-xs">{b}</p></div>
          </div>
        ))}
      </Reveal>
    </div>
  );
}

export function Categories({ pick }: { pick: (c: Product["cat"]) => void }) {
  const { t } = useStore();
  const count = (c: Product["cat"]) => products.filter((p) => p.cat === c).length;
  const cats = [[catMakeup, t.cMakeup, "makeup"], [catSkin, t.cSkin, "skincare"], [catEyes, t.cEyes, "makeup"], [catTools, t.cTools, "health"], [catLash, t.cLash, "makeup"]] as const;
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <Title title={t.catT} sub={t.catS} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        {cats.map(([img, name, c], i) => (
          <Reveal key={name} delay={i * 110} className="last:col-span-2 md:last:col-span-1">
            <a href="#products" onClick={() => pick(c)} className="group block bg-soft text-center">
              <div className="aspect-[4/5] overflow-hidden"><img src={img} alt="" loading="lazy" className="h-full w-full object-cover transition duration-1000 group-hover:rotate-2 group-hover:scale-115" /></div>
              <div className="py-4 transition group-hover:bg-rose group-hover:text-white">
                <p className="text-[11px] opacity-60">{count(c)} {t.products}</p>
                <h3 className="font-display text-xl font-semibold">{name}</h3>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const reviews: { name: L; text: L }[] = [
  { name: { en: "Sofia L.", ar: "صوفيا ل." }, text: { en: "The textures are divine and my skin has never looked so luminous. The packaging feels like a gift.", ar: "القوام رائع وبشرتي لم تبدُ بهذا الإشراق من قبل. التغليف يشبه الهدية." } },
  { name: { en: "Nour A.", ar: "نور أ." }, text: { en: "Fast delivery, elegant products and a lipstick shade that stays all day. I will order again.", ar: "توصيل سريع ومنتجات أنيقة ولون أحمر شفاه يدوم طوال اليوم. سأطلب مجدداً." } },
  { name: { en: "Camille R.", ar: "كاميل ر." }, text: { en: "A real boutique experience. The setting mist is now part of my daily ritual.", ar: "تجربة متجر راقٍ حقاً. أصبح رذاذ التثبيت جزءاً من روتيني اليومي." } },
  { name: { en: "Lina K.", ar: "لينا ك." }, text: { en: "Gentle, refined and beautifully presented. The palette blends effortlessly.", ar: "لطيف وراقٍ ومقدّم بشكل جميل. ألوان الباليت تندمج بسهولة." } },
];

export function Testimonials() {
  const { t, lang } = useStore();
  const [page, setPage] = useState(0);
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20">
      <Title title={t.testT} sub={t.testS} />
      <div key={page} className="grid gap-6 md:grid-cols-2">
        {reviews.slice(page * 2, page * 2 + 2).map((r, i) => (
          <figure key={r.name.en} className="pop" style={{ animationDelay: `${i * 120}ms` }}>
            <figcaption className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-rose to-gold font-display text-2xl text-white">{r.name[lang][0]}</span>
              <div><b className="text-sm">{r.name[lang]}</b><p className="text-xs text-muted">{t.sample}</p></div>
            </figcaption>
            <blockquote className="relative mt-4 bg-soft p-6 text-sm leading-7 text-muted before:absolute before:-top-2 before:start-5 before:h-4 before:w-4 before:rotate-45 before:bg-soft">{r.text[lang]}</blockquote>
          </figure>
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-2">
        {[0, 1].map((n) => <button key={n} onClick={() => setPage(n)} aria-label={`${n + 1}`} className={`h-2 rounded-full transition-all ${page === n ? "w-8 bg-rose" : "w-2 bg-line"}`} />)}
      </div>
    </section>
  );
}

export function NaturalBanner() {
  const { t, lang } = useStore();
  return (
    <div className="mx-auto max-w-[1360px] px-4 md:px-8">
      <Reveal wipe>
        <a href="#shop" dir="ltr" className="shine relative block h-64 overflow-hidden bg-[#fbd3c6] md:h-72">
          <Parallax src={natural} alt="" position="left center" />
          <div dir={lang === "ar" ? "rtl" : "ltr"} className="absolute inset-y-0 right-0 flex w-[62%] flex-col justify-center bg-gradient-to-l from-[#fbd3c6] via-[#fbd3c6]/70 to-transparent px-4 text-center text-[#7a3b39] md:w-[55%]">
            <p className="font-display text-3xl font-semibold uppercase tracking-[.18em] md:text-6xl">{t.super}</p>
            <p className="font-display text-3xl italic text-[#c8455e] md:text-5xl">{t.beauty}</p>
            <p className="text-sm md:text-lg">{t.superS}</p>
          </div>
        </a>
      </Reveal>
    </div>
  );
}

const posts: { img: string; tag: L; title: L; body: L }[] = [
  { img: blog1, tag: { en: "Trends", ar: "صيحات" }, title: { en: "Sunset eyes: the colour story of the season", ar: "عيون الغروب: ألوان الموسم" }, body: { en: "Blend a soft coral into the crease, warm it with marigold near the outer corner, then add a whisper of aqua under the lash line. Keep skin fresh and lips bare so the eyes lead.", ar: "ادمجي المرجاني الناعم في ثنية الجفن، وأضيفي الأصفر الدافئ عند الزاوية الخارجية، ثم لمسة فيروزية أسفل الرموش. اجعلي البشرة منتعشة والشفاه طبيعية لتبرز العينان." } },
  { img: blog2, tag: { en: "Backstage", ar: "الكواليس" }, title: { en: "Behind the chair with a makeup artist", ar: "خلف الكرسي مع خبيرة المكياج" }, body: { en: "Great makeup begins with preparation: cleanse, hydrate and wait a minute before base. Build coverage in thin layers and check your work in natural light.", ar: "المكياج الرائع يبدأ بالتحضير: نظّفي ورطّبي وانتظري دقيقة قبل الأساس. ابني التغطية بطبقات رقيقة وتحققي من النتيجة في الضوء الطبيعي." } },
  { img: blog3, tag: { en: "Ritual", ar: "طقوس" }, title: { en: "A five-minute everyday eye look", ar: "إطلالة عيون يومية في خمس دقائق" }, body: { en: "Sweep one neutral shade across the lid, smudge a deeper tone along the lashes and finish with mascara from root to tip.", ar: "مرّري لوناً حيادياً على الجفن، وادمجي لوناً أغمق على خط الرموش، ثم أنهي بالماسكارا من الجذور حتى الأطراف." } },
];

export function Blog() {
  const { t, lang } = useStore();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="blog" className="mx-auto max-w-6xl px-4 py-20">
      <Title title={t.blogT} sub={t.blogS} />
      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal key={i} delay={i * 130}>
            <article className="group">
              <div className="aspect-[4/3] overflow-hidden"><img src={p.img} alt="" loading="lazy" className="h-full w-full object-cover grayscale-[25%] transition duration-1000 group-hover:scale-110 group-hover:grayscale-0" /></div>
              <div className="relative ms-7 -mt-10 bg-bg p-4 transition group-hover:-translate-y-2">
                <p className="text-[10px] uppercase tracking-widest text-rose">{p.tag[lang]}</p>
                <h3 className="my-1 font-display text-xl font-semibold leading-snug">{p.title[lang]}</h3>
                {open === i && <p className="pop my-2 text-sm leading-6 text-muted">{p.body[lang]}</p>}
                <p className="text-xs text-muted">{t.by}</p>
                <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="mt-2 text-xs font-semibold text-rose">{open === i ? t.close : t.read}</button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
