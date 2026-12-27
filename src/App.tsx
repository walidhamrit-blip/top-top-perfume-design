import { useState } from "react";
import type { Product } from "./data";
import { StoreProvider } from "./store";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { NewArrivals, OurProducts, Promo } from "./components/Shop";
import { Blog, Categories, Features, Marquee, NaturalBanner, Testimonials } from "./components/Sections";
import Footer from "./components/Footer";
import Overlays from "./components/Overlays";

export default function App() {
  const [tab, setTab] = useState<Product["cat"]>("makeup");
  return (
    <StoreProvider>
      <div aria-hidden dir="ltr" className="curtain fixed inset-0 z-[80] flex items-center justify-center bg-[#120e0f]">
        <div className="text-center text-white">
          <p className="intro font-display text-5xl font-semibold md:text-7xl">ARGIMA</p>
          <p className="mt-3 text-[10px] uppercase tracking-[.5em] text-[#d7b47c]">Maison de beauté</p>
        </div>
      </div>
      <div aria-hidden className="grain" />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <NewArrivals />
        <Promo />
        <OurProducts tab={tab} setTab={setTab} />
        <Features />
        <Categories pick={setTab} />
        <Testimonials />
        <NaturalBanner />
        <Blog />
      </main>
      <Footer />
      <Overlays />
    </StoreProvider>
  );
}
