import { useState } from "react";
import { useStore } from "../store";
import { Logo } from "./Header";
import { Icon } from "./ui";

export default function Footer() {
  const { t } = useStore();
  const [sent, setSent] = useState(false);
  const socials = [["Facebook", "f", "https://facebook.com"], ["X", "𝕏", "https://x.com"], ["YouTube", "▶", "https://youtube.com"], ["Instagram", "◎", "https://instagram.com"]];
  return (
    <footer id="contact">
      <div className="bg-[#120e0f] py-8 text-center text-xs text-white">
        <div className="mx-auto grid max-w-4xl gap-6 divide-white/15 sm:grid-cols-3 sm:divide-x rtl:sm:divide-x-reverse">
          <a href="tel:+1234567890" className="hover:text-rose"><Icon name="phone" className="mx-auto mb-2 h-6 w-6" /><span dir="ltr">(+123) 4567 890</span> · {t.hours2}</a>
          <a href="mailto:demo@example.com" className="hover:text-rose"><Icon name="mail" className="mx-auto mb-2 h-6 w-6" />demo@example.com</a>
          <p><Icon name="chat" className="mx-auto mb-2 h-6 w-6" />{t.chat}</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-5xl gap-12 px-4 py-14 text-center md:grid-cols-2">
        <div>
          <h3 className="font-display text-2xl font-semibold">{t.social}</h3>
          <div className="my-5 flex justify-center gap-3" dir="ltr">
            {socials.map(([n, g, url]) => <a key={n} href={url} target="_blank" rel="noreferrer" aria-label={n} className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition hover:-translate-y-1 hover:bg-rose hover:text-white">{g}</a>)}
          </div>
          <p className="text-xs text-muted">{t.socialS}</p>
        </div>
        <div>
          <h3 className="font-display text-2xl font-semibold">{t.news}</h3>
          {sent ? <p className="pop my-6 text-sm text-rose">{t.thanks}</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="my-5 flex rounded-full border border-line p-1">
              <input required type="email" aria-label={t.email} placeholder={t.email} className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none" />
              <button className="shine rounded-full bg-rose px-6 py-2 text-xs font-semibold uppercase text-white">{t.signup}</button>
            </form>
          )}
          <p className="text-xs text-muted">{t.newsS}</p>
        </div>
      </div>
      <div className="bg-[#120e0f] text-white/70">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 py-10 text-center md:flex-row md:text-start">
          <div><Logo light /><p className="mt-3 max-w-sm text-xs leading-6">{t.footer}</p></div>
          <nav className="flex flex-wrap justify-center gap-6 text-xs">
            {[["about", t.about], ["shop", t.shop], ["blog", t.blog], ["contact", t.contact]].map(([id, l]) => <a key={id} href={`#${id}`} className="hover:text-rose">{l}</a>)}
          </nav>
        </div>
        <p className="border-t border-white/10 py-4 text-center text-[11px]">© {new Date().getFullYear()} ARGIMA — {t.rights}</p>
      </div>
    </footer>
  );
}
