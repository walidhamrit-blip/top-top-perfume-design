import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "", wipe = false }: { children: ReactNode; delay?: number; className?: string; wipe?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`${wipe ? "wipe" : "reveal"} ${seen ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

/** Image drifting slower than the page */
export function Parallax({ src, alt, className = "", position = "center" }: { src: string; alt: string; className?: string; position?: string }) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current; if (!el) return;
      const r = el.parentElement!.getBoundingClientRect();
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      el.style.transform = `translate3d(0,${p * -30}px,0) scale(1.14)`;
    };
    const on = () => { raf ||= requestAnimationFrame(update); };
    update();
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  return <img ref={ref} src={src} alt={alt} className={`absolute inset-0 h-full w-full object-cover ${className}`} style={{ objectPosition: position, transform: "scale(1.14)" }} />;
}

export function Title({ title, sub }: { title: string; sub: string }) {
  return (
    <Reveal className="mb-10 text-center">
      <Leaf className="mx-auto mb-2 h-7 w-7 text-rose" />
      <h2 className="font-display text-4xl font-semibold md:text-5xl">{title}</h2>
      <p className="mt-2 text-sm text-muted">{sub}</p>
    </Reveal>
  );
}

export const Leaf = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M12 2c3 3 3.500 6 1.500 9 2-1.500 4.500-2 7-1-1 4-4 5.500-7.500 5l1 2c-2 .200-4 1-5.500 3l-1-.800c1.200-1.700 2.800-2.800 4.500-3.400C8 15.500 4.500 13 4 8c3-.500 5.500 1 7 3.500C9.500 8 10 5 12 2Z" />
  </svg>
);

const paths = {
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3",
  heart: "M12 20s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.800A4.500 4.500 0 0 1 20 9c0 6.100-8 11-8 11Z",
  bag: "M5 8h14l-1 13H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2",
  eye: "M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  close: "M6 6l12 12M18 6 6 18",
  menu: "M4 7h16M4 12h16M4 17h10",
  sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-14v2m0 16v2M2 12h2m16 0h2M5 5l1.500 1.500m11 11L19 19M5 19l1.500-1.500m11-11L19 5",
  moon: "M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z",
  truck: "M3 6h11v10H3V6Zm11 4h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  back: "M4 8h11a5 5 0 0 1 0 10H9M8 4 4 8l4 4",
  headset: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4v-5Zm13 0h3v5h-3v-5Zm3 5c0 2-3 3-7 3",
  card: "M3 5h18v14H3V5Zm0 5h18M6 15h4",
  phone: "M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z",
  mail: "M3 5h18v14H3V5Zm0 1 9 7 9-7",
  chat: "M4 4h16v12H9l-5 4V4Z",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
};
export const Icon = ({ name, className = "h-5 w-5" }: { name: keyof typeof paths; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d={paths[name]} />
  </svg>
);
