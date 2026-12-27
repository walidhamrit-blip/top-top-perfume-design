import oil from "./assets/oil.webp";
import lipstick from "./assets/lipstick.webp";
import gloss from "./assets/gloss.webp";
import lashes from "./assets/lashes.webp";
import spray from "./assets/spray.webp";
import mirror from "./assets/mirror.webp";
import palette from "./assets/palette.webp";
import jar from "./assets/jar.webp";

export type L = { en: string; ar: string };
export type Product = { id: string; img: string; name: L; desc: L; price: number; old?: number; cat: "makeup" | "skincare" | "health"; isNew?: boolean };

export const products: Product[] = [
  { id: "oil", img: oil, price: 26.24, old: 29.16, cat: "skincare", isNew: true, name: { en: "Shimmer Body Oil", ar: "زيت الجسم المتلألئ" }, desc: { en: "A silky dry oil with a golden veil of light.", ar: "زيت جاف حريري يمنح بشرتك وهجاً ذهبياً." } },
  { id: "lipstick", img: lipstick, price: 43.8, cat: "makeup", isNew: true, name: { en: "Velvet Nude Lipstick", ar: "أحمر شفاه مخملي نيود" }, desc: { en: "Creamy, long-wearing colour with a satin finish.", ar: "لون كريمي ثابت بلمسة ساتانية." } },
  { id: "gloss", img: gloss, price: 13.79, old: 14.52, cat: "makeup", isNew: true, name: { en: "Rosé Glass Lip Gloss", ar: "ملمّع شفاه وردي" }, desc: { en: "Mirror-like shine without the stickiness.", ar: "لمعان كالمرآة دون أي لزوجة." } },
  { id: "lashes", img: lashes, price: 14.52, cat: "makeup", isNew: true, name: { en: "Silk Volume Lashes", ar: "رموش حريرية كثيفة" }, desc: { en: "Feather-light lashes for dramatic volume.", ar: "رموش خفيفة كالريش لكثافة لافتة." } },
  { id: "spray", img: spray, price: 10.98, cat: "skincare", isNew: true, name: { en: "Dewy Setting Mist", ar: "رذاذ تثبيت ندي" }, desc: { en: "Locks makeup in with a fresh dewy glow.", ar: "يثبّت المكياج مع إشراقة منعشة." } },
  { id: "mirror", img: mirror, price: 35.38, cat: "health", isNew: true, name: { en: "Rose Gold Hand Mirror", ar: "مرآة يد ذهبية وردية" }, desc: { en: "An elegant companion for your vanity.", ar: "رفيقة أنيقة لطاولة زينتك." } },
  { id: "palette", img: palette, price: 18.45, old: 23.06, cat: "makeup", isNew: true, name: { en: "Sculpt & Contour Palette", ar: "باليت التحديد والنحت" }, desc: { en: "Six blendable shades to sculpt and illuminate.", ar: "ستة ألوان سهلة الدمج للنحت والإضاءة." } },
  { id: "jar", img: jar, price: 38.9, cat: "skincare", name: { en: "Nourishing Face Cream", ar: "كريم الوجه المغذي" }, desc: { en: "Rich hydration that melts into the skin.", ar: "ترطيب غني يذوب في البشرة." } },
];
