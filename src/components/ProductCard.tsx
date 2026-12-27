import type { MouseEvent } from "react";
import type { Product } from "../data";
import { useStore } from "../store";
import { Icon } from "./ui";

export const Stars = () => <div className="text-sm tracking-widest text-amber-400" aria-label="5/5">★★★★★</div>;

export function Price({ p, className = "" }: { p: Product; className?: string }) {
  const { money } = useStore();
  return (
    <p className={`flex items-baseline justify-center gap-2 font-semibold ${className}`}>
      {p.old && <del className="text-xs font-normal text-muted">{money(p.old)}</del>}
      <span className={p.old ? "text-rose" : ""}>{money(p.price)}</span>
    </p>
  );
}

export const tilt = (e: MouseEvent<HTMLElement>) => {
  if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  e.currentTarget.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
};
export const untilt = (e: MouseEvent<HTMLElement>) => { e.currentTarget.style.transform = ""; };

export default function ProductCard({ p }: { p: Product }) {
  const { t, lang, wish, toggleWish, addToCart, setQuick } = useStore();
  const liked = wish.includes(p.id);
  const off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  return (
    <article className="group text-center">
      <div onMouseMove={tilt} onMouseLeave={untilt} className="shine relative aspect-square rounded-xl bg-tile transition-[transform,box-shadow] duration-300 group-hover:shadow-2xl group-hover:shadow-rose/15">
        <button onClick={() => setQuick(p)} aria-label={`${t.quick}: ${p.name[lang]}`} className="absolute inset-0 overflow-hidden rounded-xl">
          <img src={p.img} alt="" loading="lazy" className="h-full w-full object-cover mix-blend-multiply transition duration-700 group-hover:scale-110" />
        </button>
        <div className="pointer-events-none absolute end-2 top-2 flex flex-col gap-1 text-[10px] font-semibold text-white">
          {p.isNew && <span className="rounded bg-rose px-2 py-0.5">{t.new}</span>}
          {off > 0 && <span dir="ltr" className="rounded bg-emerald-600 px-2 py-0.5">-{off}%</span>}
        </div>
        <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-2 transition duration-500 md:translate-y-4 md:opacity-0 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          {([["heart", t.wishlist, () => toggleWish(p.id)], ["bag", t.add, () => addToCart(p)], ["eye", t.quick, () => setQuick(p)]] as const).map(([icon, label, fn]) => (
            <button key={icon} onClick={fn} aria-label={label} title={label} className={`flex h-9 w-9 items-center justify-center rounded-full shadow-lg transition hover:bg-rose hover:text-white ${icon === "heart" && liked ? "bg-rose text-white" : "bg-white text-neutral-900"}`}>
              <Icon name={icon} className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>
      <h3 className="mt-3 text-sm">{p.name[lang]}</h3>
      <Stars />
      <Price p={p} />
    </article>
  );
}
