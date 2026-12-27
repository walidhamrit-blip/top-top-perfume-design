import { useState } from "react";
import { products } from "../data";
import { useStore } from "../store";
import { totalOf } from "./Header";
import { Price, Stars } from "./ProductCard";
import { Icon } from "./ui";

function Close({ onClick }: { onClick: () => void }) {
  const { t } = useStore();
  return <button autoFocus onClick={onClick} aria-label={t.close} className="rounded-full p-2 transition hover:rotate-90 hover:text-rose"><Icon name="close" /></button>;
}

function Drawer() {
  const { t, lang, panel, setPanel, cart, setQty, wish, toggleWish, addToCart, money, notify } = useStore();
  const isCart = panel === "cart";
  const items = products.filter((p) => (isCart ? cart[p.id] : wish.includes(p.id)));
  const total = totalOf(cart);
  return (
    <div role="dialog" aria-modal="true" aria-label={isCart ? t.cart : t.wishlist} className="pop absolute inset-y-0 end-0 flex w-full max-w-md flex-col bg-card shadow-2xl">
      <div className="flex items-center justify-between border-b border-line p-5">
        <h2 className="font-display text-2xl font-semibold">{isCart ? t.cart : t.wishlist}</h2><Close onClick={() => setPanel(null)} />
      </div>
      <ul className="flex-1 space-y-4 overflow-y-auto p-5">
        {!items.length && <li className="py-10 text-center text-muted">{isCart ? t.emptyCart : t.emptyWish}</li>}
        {items.map((p) => (
          <li key={p.id} className="pop flex gap-4">
            <span className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-tile"><img src={p.img} alt="" className="mix-blend-multiply" /></span>
            <div className="flex-1">
              <p className="text-sm">{p.name[lang]}</p>
              <p className="text-sm font-semibold text-rose">{money(p.price)}</p>
              {isCart ? (
                <div className="mt-1 inline-flex items-center gap-3 rounded-full border border-line px-2 py-1" dir="ltr">
                  <button onClick={() => setQty(p.id, cart[p.id] - 1)} aria-label="-"><Icon name="minus" className="h-3.5 w-3.5" /></button>
                  <span className="text-xs">{cart[p.id]}</span>
                  <button onClick={() => setQty(p.id, cart[p.id] + 1)} aria-label="+"><Icon name="plus" className="h-3.5 w-3.5" /></button>
                </div>
              ) : <button onClick={() => addToCart(p)} className="text-xs font-semibold underline">{t.add}</button>}
            </div>
            <button onClick={() => (isCart ? setQty(p.id, 0) : toggleWish(p.id))} aria-label={`${t.close}: ${p.name[lang]}`} className="self-start text-muted hover:text-rose"><Icon name="close" className="h-4 w-4" /></button>
          </li>
        ))}
      </ul>
      {isCart && items.length > 0 && (
        <div className="border-t border-line p-5">
          <p className="mb-2 text-xs text-muted">{total >= 75 ? t.freeOk : t.freeLeft.replace("{x}", money(75 - total))}</p>
          <div className="mb-4 h-1.5 rounded-full bg-line"><div className="h-full rounded-full bg-rose transition-all duration-700" style={{ width: `${Math.min(100, (total / 75) * 100)}%` }} /></div>
          <p className="mb-4 flex justify-between font-semibold"><span>{t.subtotal}</span><span>{money(total)}</span></p>
          <button onClick={() => notify(t.checkoutNote)} className="shine w-full rounded-full bg-rose py-3 text-sm font-semibold text-white">{t.checkout}</button>
          <p className="mt-2 text-center text-[11px] text-muted">{t.checkoutNote}</p>
        </div>
      )}
    </div>
  );
}

function Search() {
  const { t, lang, setPanel, setQuick } = useStore();
  const [q, setQ] = useState("");
  const found = products.filter((p) => `${p.name.en} ${p.name.ar}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div role="dialog" aria-modal="true" aria-label={t.search} className="pop relative mx-auto mt-16 flex max-h-[80vh] w-[min(720px,92vw)] flex-col rounded-2xl bg-card p-5 shadow-2xl">
      <div className="flex items-center gap-3 border-b border-line pb-3">
        <Icon name="search" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} aria-label={t.search} className="min-w-0 flex-1 bg-transparent font-display text-2xl outline-none" />
        <Close onClick={() => setPanel(null)} />
      </div>
      <div className="grid grid-cols-2 gap-3 overflow-y-auto pt-4 sm:grid-cols-4">
        {found.map((p) => (
          <button key={p.id} onClick={() => { setPanel(null); setQuick(p); }} className="group text-center">
            <span className="block overflow-hidden rounded-lg bg-tile"><img src={p.img} alt="" className="mix-blend-multiply transition group-hover:scale-110" /></span>
            <span className="mt-1 block text-xs">{p.name[lang]}</span>
          </button>
        ))}
        {!found.length && <p className="col-span-full py-8 text-center text-muted">{t.noResult}</p>}
      </div>
    </div>
  );
}

export default function Overlays() {
  const { t, lang, panel, setPanel, quick, setQuick, addToCart, wish, toggleWish, toast } = useStore();
  return (
    <>
      {(panel || quick) && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => { setPanel(null); setQuick(null); }} />
          {panel === "search" ? <Search /> : panel ? <Drawer /> : quick && (
            <div role="dialog" aria-modal="true" aria-label={quick.name[lang]} className="pop relative mx-auto mt-[6vh] grid max-h-[88vh] w-[min(860px,92vw)] overflow-y-auto rounded-2xl bg-card shadow-2xl md:grid-cols-2">
              <div className="overflow-hidden bg-tile"><img src={quick.img} alt={quick.name[lang]} className="float mx-auto w-full max-w-[440px] mix-blend-multiply" /></div>
              <div className="flex flex-col justify-center p-8 text-center">
                <h2 className="font-display text-3xl font-semibold">{quick.name[lang]}</h2>
                <Stars />
                <Price p={quick} className="my-3 text-xl" />
                <p className="mb-6 text-sm leading-7 text-muted">{quick.desc[lang]}</p>
                <button onClick={() => { addToCart(quick); setQuick(null); }} className="shine rounded-full bg-rose py-3 text-sm font-semibold text-white">{t.add}</button>
                <button onClick={() => toggleWish(quick.id)} aria-pressed={wish.includes(quick.id)} className="mt-3 text-sm hover:text-rose">{wish.includes(quick.id) ? "♥" : "♡"} {t.wishlist}</button>
              </div>
              <div className="absolute end-2 top-2 rounded-full bg-card"><Close onClick={() => setQuick(null)} /></div>
            </div>
          )}
        </div>
      )}
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4">
        {toast && <p className="pop rounded-full bg-ink px-6 py-3 text-sm text-bg shadow-2xl">{toast}</p>}
      </div>
    </>
  );
}
