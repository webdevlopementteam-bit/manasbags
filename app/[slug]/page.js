import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../components/Header";
import Reveal from "../components/Reveal";
import Podium from "../components/Podium";
import EnquiryPopup from "../components/EnquiryPopup";
import Faq, { JsonLd, faqSchema } from "../components/Faq";
import { Icon, icons } from "../components/Icons";
import { TopBar, SiteFooter, FloatingWhatsApp } from "../components/SiteChrome";
import { cities, getCity, parseLinks, stripLinks } from "../lib/cities";
import { bags, gifts } from "../lib/products";
import { ADDRESS_LINES, EMAIL, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "../lib/contact";
import { SITE_URL } from "../lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = getCity(slug);
  if (!c) return {};
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: `/${c.slug}/` },
    openGraph: {
      title: c.metaTitle,
      description: c.metaDescription,
      url: `/${c.slug}/`,
      type: "website",
      siteName: "Manas Bags",
      locale: "en_IN",
      images: [visuals[c.key].main.src],
    },
  };
}

/* Which cut-outs sit on each city's hero podium, matched to what that page talks about most. */
const visuals = {
  noida: { main: bags.laptop1, side: gifts[2] },
  delhi: { main: bags.backpack2, side: bags.travel4 },
  gurgaon: { main: gifts[1], side: bags.laptop2 },
  faridabad: { main: bags.backpack1, side: bags.gym1 },
  ghaziabad: { main: bags.travel1, side: bags.backpack2 },
  "greater-noida": { main: bags.backpack2, side: gifts[3] },
  manesar: { main: bags.backpack1, side: bags.laptop1 },
  chandigarh: { main: bags.travel3, side: gifts[0] },
  bangalore: { main: bags.backpack2, side: bags.gym2 },
  ahmedabad: { main: gifts[0], side: bags.travel4 },
};

function Rich({ text }) {
  return parseLinks(text).map((part, i) =>
    typeof part === "string" ? (
      part
    ) : (
      <Link
        key={i}
        href={part.href}
        className="font-semibold text-brand underline decoration-amber decoration-2 underline-offset-4 transition hover:decoration-brand"
      >
        {part.text}
      </Link>
    )
  );
}

const anchor = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default async function CityPage({ params }) {
  const { slug } = await params;
  const c = getCity(slug);
  if (!c) notFound();

  const v = visuals[c.key];
  const wa = whatsappLink(`Hello Manas Bags, I'd like a bulk quote for delivery in ${c.city}.`);
  const others = cities.filter((o) => o.slug !== c.slug);
  const url = `${SITE_URL}/${c.slug}/`;

  const schema = [
    faqSchema(c.faqs),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: c.h1, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: c.h1,
      description: stripLinks(c.metaDescription),
      url,
      areaServed: { "@type": "City", name: c.city },
      provider: {
        "@type": "Organization",
        name: "Manas Bags",
        telephone: PHONE_TEL,
        email: EMAIL,
        address: {
          "@type": "PostalAddress",
          streetAddress: "70A, First Floor, Main Rama Road, Opp. Kirti Nagar Metro Station",
          addressLocality: "New Delhi",
          postalCode: "110015",
          addressCountry: "IN",
        },
      },
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <TopBar />
      <Header />

      <main className="flex-1 overflow-x-clip">
        {/* ================= HERO ================= */}
        <section className="relative">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-12 pt-8 sm:px-8 lg:grid-cols-12 lg:pb-16 lg:pt-12">
            <div className="relative z-10 lg:col-span-7">
              <nav aria-label="Breadcrumb" className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                <ol className="flex flex-wrap items-center gap-2">
                  <li><Link href="/" className="hover:text-brand">Home</Link></li>
                  <li aria-hidden="true" className="text-amber">/</li>
                  <li><Link href="/#cities" className="hover:text-brand">Cities</Link></li>
                  <li aria-hidden="true" className="text-amber">/</li>
                  <li className="text-ink" aria-current="page">{c.city}</li>
                </ol>
              </nav>

              <Reveal>
                <p className="mt-7 inline-flex items-center gap-3 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-5 text-sm font-medium text-ink shadow-[0_8px_24px_-14px_rgba(0,0,0,0.35)]">
                  <span className="flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-white">
                    <Icon d={icons.pin} className="h-3.5 w-3.5" /> {c.city}
                  </span>
                  Supplied &amp; delivered
                </p>
              </Reveal>

              <Reveal delay={100}>
                <h1 className="mt-6 font-display text-[2.5rem] font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[3.6rem]">
                  {c.h1}
                </h1>
                <span className="mt-5 block h-1.5 w-24 rounded-full bg-amber" aria-hidden="true" />
              </Reveal>

              <Reveal delay={200}>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                  <Rich text={c.intro} />
                </p>
              </Reveal>

              <Reveal delay={300} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-3d inline-flex items-center gap-3 rounded-2xl bg-brand px-8 py-4 text-base font-bold text-white">
                  Get a Quote on WhatsApp <Icon d={icons.arrow} className="h-5 w-5" />
                </a>
                <a href={`tel:${PHONE_TEL}`} className="group inline-flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink text-ink transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <Icon d={icons.phone} className="h-5 w-5" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted">Call us</span>
                    <span className="block font-display text-lg font-semibold text-ink">{PHONE_DISPLAY}</span>
                  </span>
                </a>
              </Reveal>
            </div>

            {/* 3D product stage */}
            <Reveal delay={150} className="relative lg:col-span-5">
              <div className="relative mx-auto aspect-square w-full max-w-[460px]">
                <p
                  className="text-outline-amber pointer-events-none absolute inset-x-0 top-[6%] text-center font-sans text-[22vw] font-extrabold uppercase leading-none tracking-tighter opacity-60 sm:text-[9rem]"
                  aria-hidden="true"
                >
                  BULK
                </p>
                <div className="absolute inset-x-[10%] bottom-[10%] h-24">
                  <Podium className="absolute inset-0 !h-24" />
                </div>
                <div className="absolute bottom-[26%] right-[2%] w-[38%] animate-float [animation-delay:-2s]">
                  <Image src={v.side.src} alt={v.side.alt} width={v.side.w} height={v.side.h} sizes="200px" className="mx-auto h-auto max-h-[180px] w-auto max-w-full object-contain opacity-95" />
                </div>
                <div className="absolute bottom-[22%] left-[12%] w-[58%] animate-float">
                  <Image src={v.main.src} alt={v.main.alt} width={v.main.w} height={v.main.h} sizes="(min-width: 1024px) 300px, 60vw" preload className="mx-auto h-auto max-h-[290px] w-auto max-w-full object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.18)]" />
                </div>
                {/* fact cards */}
                <div className="extrude absolute left-0 top-[34%] rounded-2xl border-2 border-ink bg-white px-4 py-3">
                  <p className="font-display text-2xl font-bold leading-none text-brand">100+</p>
                  <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink">Min. pieces</p>
                </div>
                <div className="extrude extrude-red absolute right-0 top-[6%] rounded-2xl border-2 border-ink bg-white px-4 py-3">
                  <p className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                    <Icon d={icons.truck} className="h-5 w-5 text-brand" /> Delivered to {c.city}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* quick facts strip */}
          <div className="border-y border-line">
            <ul className="mx-auto grid max-w-7xl grid-cols-2 divide-line px-5 sm:px-8 lg:grid-cols-4 lg:divide-x">
              {[
                { icon: "box", t: "Minimum 100 pieces", s: "Bulk & wholesale orders" },
                { icon: "tag", t: "Your logo on it", s: "Print, emboss or patch" },
                { icon: "check", t: "Mock-up first", s: "Approve before production" },
                { icon: "truck", t: `Delivered in ${c.city}`, s: "Packed safely, checked piece by piece" },
              ].map((f) => (
                <li key={f.t} className="flex items-center gap-4 py-5 lg:px-6 lg:first:pl-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber/15 text-amber-deep">
                    <Icon d={icons[f.icon]} className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-display text-sm font-bold text-ink">{f.t}</span>
                    <span className="block text-xs text-muted">{f.s}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= CONTENT ================= */}
        <section className="py-14 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow">On this page</p>
                <ol className="mt-5 space-y-1 border-l-2 border-line">
                  {c.sections.map((s, i) => (
                    <li key={s.h2}>
                      <a href={`#${anchor(s.h2)}`} className="-ml-0.5 flex gap-3 border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted transition hover:border-brand hover:text-ink">
                        <span className="font-display font-bold text-amber-deep">{String(i + 1).padStart(2, "0")}</span>
                        {s.h2}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="#faq" className="-ml-0.5 flex gap-3 border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted transition hover:border-brand hover:text-ink">
                      <span className="font-display font-bold text-amber-deep">?</span>
                      {c.faqTitle}
                    </a>
                  </li>
                </ol>

                <div className="extrude extrude-ink mt-10 hidden rounded-3xl border-2 border-ink bg-white p-6 lg:block">
                  <p className="font-display text-lg font-bold text-ink">Need a price for {c.city}?</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">Share the product, quantity and date. We reply with designs and pricing.</p>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand hover:underline">
                    WhatsApp {PHONE_DISPLAY} <Icon d={icons.arrow} className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </aside>

            <article className="lg:col-span-8">
              {c.sections.map((s, i) => (
                <Reveal key={s.h2} as="div" className={i ? "mt-12 border-t border-line pt-12" : ""}>
                  <h2 id={anchor(s.h2)} className="flex scroll-mt-28 items-start gap-4 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand font-display text-sm font-bold text-white shadow-[3px_3px_0_var(--color-amber)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.h2}
                  </h2>
                  <div className="mt-5 space-y-4 text-[1.05rem] leading-[1.8] text-ink/80 sm:pl-[3.25rem]">
                    {s.paras.map((p, j) => (
                      <p key={j}>
                        <Rich text={p} />
                      </p>
                    ))}
                  </div>
                </Reveal>
              ))}
            </article>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section id="faq" className="scroll-mt-24 border-t border-line py-14 lg:py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">{c.faqTitle}</h2>
            <div className="mt-10">
              <Faq items={c.faqs} />
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="pb-14 lg:pb-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="extrude extrude-red relative overflow-hidden rounded-[2rem] border-2 border-ink bg-white p-8 sm:p-12">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="eyebrow">Get a quote</p>
                  <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">{c.ctaTitle}</h2>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{c.ctaText}</p>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row lg:col-span-5 lg:justify-end">
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-3d inline-flex items-center justify-center gap-3 rounded-2xl bg-brand px-7 py-4 font-bold text-white">
                    <Icon d={icons.chat} className="h-5 w-5" /> WhatsApp us
                  </a>
                  <a href={`tel:${PHONE_TEL}`} className="btn-3d btn-3d-light inline-flex items-center justify-center gap-3 rounded-2xl border-2 border-ink bg-white px-7 py-4 font-bold text-ink">
                    <Icon d={icons.phone} className="h-5 w-5" /> {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
              <p className="mt-8 flex items-start gap-2 border-t border-line pt-6 text-sm text-muted">
                <Icon d={icons.pin} className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                Head office: {ADDRESS_LINES.join(", ")}
              </p>
            </div>
          </div>
        </section>

        {/* ================= OTHER CITIES ================= */}
        <section className="border-t border-line py-14 lg:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="eyebrow">Other cities we supply</p>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/${o.slug}/`} className="group flex items-center justify-between gap-2 rounded-2xl border border-line bg-white px-4 py-4 transition hover:border-brand hover:shadow-[4px_4px_0_var(--color-amber)]">
                    <span>
                      <span className="block text-[0.6rem] font-bold uppercase tracking-[0.16em] text-muted">Bag supplier in</span>
                      <span className="block font-display font-semibold text-ink">{o.city}</span>
                    </span>
                    <Icon d={icons.arrow} className="h-4 w-4 shrink-0 text-brand transition group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
      <EnquiryPopup source={`${c.city} page · popup`} />
    </>
  );
}
