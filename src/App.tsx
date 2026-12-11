import { useCallback, useEffect, useMemo, useState } from "react";
import { images, products, t, type Lang, type Product } from "./content";
import { CONTACT_EMAIL } from "./config";
import { fmt } from "./utils/format";
import Reveal from "./components/Reveal";
import Logo from "./components/Logo";
import CartDrawer from "./components/CartDrawer";
import ProductModal from "./components/ProductModal";
import Faq from "./components/Faq";

const eyebrow =
  "text-xs font-medium uppercase text-clay ltr:tracking-[0.25em] rtl:tracking-normal";

const loadCart = (): Record<string, number> => {
  try {
    return JSON.parse(localStorage.getItem("regenvelle-cart") || "{}");
  } catch {
    return {};
  }
};

export default function App() {
  const [lang, setLang] = useState<Lang>(() =>
    localStorage.getItem("regenvelle-lang") === "en" ? "en" : "ar"
  );
  const [cart, setCart] = useState<Record<string, number>>(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const [selected, setSelected] = useState<Product | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const c = t[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = c.dir;
    localStorage.setItem("regenvelle-lang", lang);
  }, [lang, c.dir]);

  useEffect(() => {
    localStorage.setItem("regenvelle-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = cartOpen || selected ? "hidden" : "";
  }, [cartOpen, selected]);

  const count = useMemo(() => Object.values(cart).reduce((a, b) => a + b, 0), [cart]);

  const add = useCallback((id: string) => {
    setCart((s) => ({ ...s, [id]: (s[id] || 0) + 1 }));
    setJustAdded(id);
    window.setTimeout(() => setJustAdded((cur) => (cur === id ? null : cur)), 1400);
  }, []);

  const change = useCallback((id: string, d: number) => {
    setCart((s) => {
      const q = (s[id] || 0) + d;
      const next = { ...s };
      if (q <= 0) delete next[id];
      else next[id] = q;
      return next;
    });
  }, []);

  const clear = useCallback(() => setCart({}), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const closeModal = useCallback(() => setSelected(null), []);

  const navLinks = [
    { href: "#shop", label: c.nav.shop },
    { href: "#story", label: c.nav.story },
    { href: "#ritual", label: c.nav.ritual },
    { href: "#science", label: c.nav.science },
    { href: "#reviews", label: c.nav.reviews },
    { href: "#faq", label: c.nav.faq },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Announcement */}
      <div className="bg-moss text-ivory/90 text-center text-xs py-2.5 px-4">{c.announce}</div>

      {/* Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled ? "bg-ivory/85 backdrop-blur-md border-b border-moss/10" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between gap-6">
          <a href="#top" aria-label="REGENVELLE" className="text-moss">
            <Logo />
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm text-ink/75">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-moss transition-colors relative group">
                {l.label}
                <span className="absolute -bottom-1.5 start-0 h-px w-0 bg-clay group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
              className="text-xs font-medium border border-moss/25 rounded-full px-4 py-2 text-moss hover:bg-moss hover:text-ivory transition-colors"
            >
              {c.langSwitch}
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 text-moss"
              aria-label={c.cart.title}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M5 8h14l-1 12H6L5 8Z" strokeLinejoin="round" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
              </svg>
              {count > 0 && (
                <span className="absolute -top-0.5 -end-0.5 bg-clay text-white text-[10px] min-w-[18px] h-[18px] rounded-full grid place-items-center">
                  {count}
                </span>
              )}
            </button>
            <button
              className="lg:hidden p-2 text-moss"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                ) : (
                  <path d="M4 8h16M4 16h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="lg:hidden bg-ivory border-t border-moss/10 px-5 py-4 flex flex-col">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-ink/80 border-b border-moss/5 last:border-0"
              >
                {l.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative max-w-7xl mx-auto px-5 md:px-8 pt-8 md:pt-14 pb-20 md:pb-28 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative z-10">
            <Reveal>
              <p className={`${eyebrow} mb-6`}>{c.hero.eyebrow}</p>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="font-display text-moss text-6xl sm:text-7xl xl:text-8xl leading-[1.15]">
                {c.hero.title1}
                <br />
                <span className="italic text-clay">{c.hero.title2}</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-8 max-w-md text-ink/70 leading-relaxed text-base md:text-lg">{c.hero.text}</p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#shop"
                  className="bg-moss text-ivory px-8 py-4 rounded-full text-sm font-medium hover:bg-moss-light transition-colors"
                >
                  {c.hero.cta}
                </a>
                <a
                  href="#ritual"
                  className="px-8 py-4 rounded-full text-sm font-medium border border-moss/30 text-moss hover:border-moss transition-colors"
                >
                  {c.hero.cta2}
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 relative">
            <Reveal delay={150}>
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="absolute -inset-4 rounded-t-full border border-clay/40 translate-x-4 translate-y-4" />
                <img
                  src={images.hero}
                  alt="REGENVELLE serum"
                  className="relative w-full aspect-[4/5] object-cover rounded-t-full rounded-b-3xl shadow-2xl shadow-moss/20"
                />
                <div className="floaty absolute bottom-8 -start-4 sm:-start-10 bg-ivory/95 backdrop-blur rounded-2xl px-5 py-4 shadow-xl flex items-center gap-4">
                  <span className="grid place-items-center w-11 h-11 rounded-full bg-moss text-ivory">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="m5 12 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-moss">{c.hero.badge}</span>
                    <span className="block text-xs text-ink/60">{c.hero.badgeSub}</span>
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Marquee */}
        <div dir="ltr" className="bg-moss text-ivory py-5 overflow-hidden">
          <div className="marquee-track flex">
            {[...c.marquee, ...c.marquee, ...c.marquee, ...c.marquee].map((m, i) => (
              <span key={i} className="flex items-center font-display text-2xl italic whitespace-nowrap">
                <span className="px-8">{m}</span>
                <span className="text-clay">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Story */}
        <section id="story" className="bg-sand/60 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-5 md:px-8 py-24 md:py-32 grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
            <Reveal>
              <div className="relative">
                <img
                  src={images.story}
                  alt="Botanical skincare"
                  className="w-full aspect-[4/4.4] object-cover rounded-3xl"
                />
                <img
                  src={images.portrait}
                  alt=""
                  className="hidden sm:block absolute -bottom-10 -end-8 w-40 md:w-48 aspect-[3/4] object-cover rounded-2xl border-8 border-sand shadow-xl"
                />
              </div>
            </Reveal>
            <div>
              <Reveal>
                <p className={`${eyebrow} mb-5`}>{c.story.eyebrow}</p>
                <h2 className="font-display text-moss text-4xl md:text-5xl leading-tight">{c.story.title}</h2>
                <p className="mt-6 text-ink/70 leading-relaxed text-lg">{c.story.text}</p>
              </Reveal>
              <Reveal delay={150}>
                <div className="mt-12 grid grid-cols-3 gap-4 border-t border-moss/15 pt-8">
                  {c.story.stats.map((s) => (
                    <div key={s.l}>
                      <div className="font-display text-5xl text-clay">{s.n}</div>
                      <div className="mt-2 text-sm text-ink/65 leading-snug">{s.l}</div>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-xs text-ink/45">{c.story.note}</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Shop */}
        <section id="shop" className="max-w-7xl mx-auto px-5 md:px-8 py-24 md:py-32 scroll-mt-20">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className={`${eyebrow} mb-5`}>{c.shop.eyebrow}</p>
            <h2 className="font-display text-moss text-4xl md:text-6xl">{c.shop.title}</h2>
            <p className="mt-5 text-ink/65 text-lg">{c.shop.sub}</p>
          </Reveal>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {products.map((p, i) => (
              <Reveal key={p.id} delay={i * 90}>
                <article className="group flex flex-col h-full">
                  <button
                    onClick={() => setSelected(p)}
                    className="relative overflow-hidden rounded-2xl bg-sand aspect-[4/5] block w-full text-start"
                    aria-label={`${c.shop.details}: ${p.name[lang]}`}
                  >
                    <img
                      src={p.image}
                      alt={p.name[lang]}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                    />
                    <span className="absolute top-4 start-4 bg-ivory/90 backdrop-blur text-moss text-[11px] font-medium px-3 py-1.5 rounded-full">
                      {p.tag[lang]}
                    </span>
                    <span className="absolute bottom-4 inset-x-4 bg-ivory/90 backdrop-blur text-moss text-xs font-medium text-center py-2.5 rounded-full opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      {c.shop.details}
                    </span>
                  </button>
                  <div className="pt-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl text-moss leading-tight">{p.name[lang]}</h3>
                      <span className="text-sm text-ink/60 whitespace-nowrap pt-1.5" dir="ltr">
                        {p.size}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-ink/65 leading-relaxed flex-1">{p.desc[lang]}</p>
                    <div className="mt-5 flex items-center justify-between gap-2">
                      <span className="text-lg font-medium text-moss whitespace-nowrap">
                        {fmt(p.price)} <span className="text-xs text-ink/55">{c.shop.currency}</span>
                      </span>
                      <button
                        onClick={() => add(p.id)}
                        className={`text-sm px-4 py-2.5 rounded-full border transition-all ${
                          justAdded === p.id
                            ? "bg-clay border-clay text-white"
                            : "border-moss text-moss hover:bg-moss hover:text-ivory"
                        }`}
                      >
                        {justAdded === p.id ? c.shop.added : c.shop.add}
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Ritual */}
        <section id="ritual" className="bg-moss text-ivory relative overflow-hidden scroll-mt-20">
          <div className="absolute -top-40 -end-40 w-[500px] h-[500px] rounded-full bg-clay/10 blur-3xl" />
          <div className="relative max-w-7xl mx-auto px-5 md:px-8 py-24 md:py-32">
            <Reveal className="max-w-3xl">
              <p className={`${eyebrow} mb-5`}>{c.ritual.eyebrow}</p>
              <h2 className="font-display text-4xl md:text-6xl leading-tight">{c.ritual.title}</h2>
            </Reveal>
            <div className="mt-16 grid md:grid-cols-3 gap-6">
              {c.ritual.steps.map((s, i) => (
                <Reveal key={s.t} delay={i * 120}>
                  <div className="h-full border border-ivory/15 rounded-3xl p-8 hover:bg-ivory/5 transition-colors">
                    <div className="font-display text-7xl text-clay/80 leading-none" dir="ltr">
                      0{i + 1}
                    </div>
                    <h3 className="mt-8 font-display text-3xl">{s.t}</h3>
                    <p className="mt-3 text-ivory/70 leading-relaxed">{s.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Science */}
        <section id="science" className="max-w-7xl mx-auto px-5 md:px-8 py-24 md:py-32 scroll-mt-20">
          <div className="grid lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-5">
              <p className={`${eyebrow} mb-5`}>{c.science.eyebrow}</p>
              <h2 className="font-display text-moss text-4xl md:text-5xl leading-tight">{c.science.title}</h2>
              <img
                src={images.banner}
                alt=""
                loading="lazy"
                className="mt-10 w-full aspect-[16/11] object-cover rounded-3xl"
              />
            </Reveal>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5 content-start">
              {c.science.items.map((it, i) => (
                <Reveal key={it.t} delay={i * 100}>
                  <div className="h-full bg-sand/60 rounded-3xl p-7">
                    <div className="w-10 h-10 rounded-full bg-moss text-ivory grid place-items-center font-display text-lg" dir="ltr">
                      {i + 1}
                    </div>
                    <h3 className="mt-6 font-display text-2xl text-moss">{it.t}</h3>
                    <p className="mt-2 text-sm text-ink/65 leading-relaxed">{it.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="bg-sand/60 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-5 md:px-8 py-24 md:py-28">
            <Reveal className="text-center">
              <p className={`${eyebrow}`}>{c.reviews.eyebrow}</p>
              <div className="mt-4 text-clay text-xl tracking-widest" aria-label="5 stars">★★★★★</div>
            </Reveal>
            <div className="mt-12 grid md:grid-cols-3 gap-6">
              {c.reviews.list.map((r, i) => (
                <Reveal key={r.n} delay={i * 110}>
                  <figure className="h-full bg-ivory rounded-3xl p-8 flex flex-col">
                    <span className="font-display text-6xl text-clay leading-none h-8" dir="ltr">“</span>
                    <blockquote className="font-display text-xl md:text-2xl text-moss leading-snug flex-1 mt-3">
                      {r.q}
                    </blockquote>
                    <figcaption className="mt-8 text-sm">
                      <span className="font-medium text-ink">{r.n}</span>
                      <span className="text-ink/50"> · {r.c}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="max-w-4xl mx-auto px-5 md:px-8 py-24 md:py-32 scroll-mt-20">
          <Reveal className="text-center mb-14">
            <p className={`${eyebrow} mb-5`}>{c.faq.eyebrow}</p>
            <h2 className="font-display text-moss text-4xl md:text-5xl">{c.faq.title}</h2>
          </Reveal>
          <Reveal>
            <Faq items={c.faq.items} />
          </Reveal>
        </section>

        {/* Newsletter */}
        <section className="max-w-7xl mx-auto px-5 md:px-8 pb-24">
          <Reveal>
            <div className="relative rounded-[2rem] overflow-hidden bg-moss text-ivory px-6 py-16 md:py-24 text-center">
              <img
                src={images.p2}
                alt=""
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-20"
              />
              <div className="relative max-w-xl mx-auto">
                <Logo light className="mb-6 text-ivory" />
                <h2 className="font-display text-4xl md:text-5xl leading-tight">{c.cta.title}</h2>
                <p className="mt-4 text-ivory/75">{c.cta.text}</p>
                {subscribed ? (
                  <p className="mt-10 text-clay font-medium">{c.cta.done}</p>
                ) : (
                  <form
                    className="mt-10 flex flex-col sm:flex-row gap-3"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (email.trim()) setSubscribed(true);
                    }}
                  >
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={c.cta.placeholder}
                      className="flex-1 bg-ivory/10 border border-ivory/25 rounded-full px-6 py-4 text-sm placeholder:text-ivory/50 focus:outline-none focus:border-clay"
                    />
                    <button className="bg-clay hover:bg-[#a97b5c] text-white rounded-full px-8 py-4 text-sm font-medium transition-colors">
                      {c.cta.btn}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-moss/10">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 grid md:grid-cols-5 gap-10">
          <div className="md:col-span-2">
            <Logo className="text-moss" />
            <p className="mt-5 text-ink/60 max-w-xs">{c.footer.tag}</p>
            <p className="mt-4 text-sm text-ink/60">
              {c.footer.contact}:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-moss underline underline-offset-2" dir="ltr">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
          {c.footer.cols.map((col) => (
            <div key={col.h}>
              <h4 className="text-sm font-semibold text-moss mb-4">{col.h}</h4>
              <ul className="space-y-3 text-sm text-ink/60">
                {col.l.map((x) => (
                  <li key={x}>
                    <a href="#top" className="hover:text-moss transition-colors">
                      {x}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-moss/10 py-6 text-center text-xs text-ink/50">
          © {new Date().getFullYear()} REGENVELLE. {c.footer.rights}
        </div>
      </footer>

      <ProductModal product={selected} lang={lang} onClose={closeModal} onAdd={add} />
      <CartDrawer open={cartOpen} onClose={closeCart} lang={lang} cart={cart} change={change} clear={clear} />
    </div>
  );
}
