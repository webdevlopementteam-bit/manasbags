import Image from "next/image";
import Header from "./components/Header";
import Reveal from "./components/Reveal";
import EnquiryForm from "./components/EnquiryForm";
import EnquiryPopup from "./components/EnquiryPopup";
import Stage3D from "./components/Stage3D";
import Tilt from "./components/Tilt";
import Podium from "./components/Podium";
import Cube3D from "./components/Cube3D";
import { bags, gifts, turntable } from "./lib/products";
import Link from "next/link";
import { Icon, icons } from "./components/Icons";
import { TopBar, SiteFooter, FloatingWhatsApp } from "./components/SiteChrome";
import Faq, { JsonLd, faqSchema } from "./components/Faq";
import { cities, homeFaqs } from "./lib/cities";
import { SITE_URL } from "./lib/site";
import { ADDRESS_LINES, EMAIL, MAP_EMBED, MAP_LINK, PHONE_DISPLAY, PHONE_TEL, TEAM, whatsappLink } from "./lib/contact";


/* Product cut-out with a soft contact shadow */
function Product({ item, className = "", style, sizes = "(min-width: 1024px) 380px, 70vw" }) {
  return (
    <div className={`absolute ${className}`} style={style}>
      <div className="relative pb-2">
        <Image src={item.src} alt={item.alt} width={item.w} height={item.h} sizes={sizes} className="relative z-10 h-auto w-full" />
        <span className="contact-shadow" />
      </div>
    </div>
  );
}

function EnquireButton({ label }) {
  return (
    <a
      href={whatsappLink(`Hello Manas Bags, I'd like to see your ${label} range for a bulk order.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Enquire about ${label} on WhatsApp`}
      className="group/btn inline-flex items-center gap-2 text-sm font-bold text-ink"
    >
      Enquire
      <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink transition group-hover/btn:border-brand group-hover/btn:bg-brand group-hover/btn:text-white">
        <Icon d={icons.arrow} className="h-4 w-4" />
      </span>
    </a>
  );
}

function Tags({ list }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {list.map((t) => (
        <li key={t} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

function SectionHead({ eyebrow, title, accent, text, center }) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
        {title} <span className="text-brand">{accent}</span>
      </h2>
      {text && <p className="mt-5 leading-relaxed text-muted">{text}</p>}
    </Reveal>
  );
}

const cardShadow = "transition-shadow hover:shadow-[0_40px_80px_-40px_rgba(0,0,0,0.35)]";
const marquee = ["Laptop Bags", "Travel Bags", "Backpacks", "Gym Bags", "Corporate Gifts", "Custom Branding"];
const shelf = Object.values(bags);

const pillars = [
  { icon: "bolt", title: "Ready Stock", text: "Popular designs held in inventory, so your order moves fast.", points: ["Popular designs in stock", "Faster turnaround"] },
  { icon: "box", title: "Bulk & Wholesale", text: "Fair pricing for retailers, distributors and corporate volumes.", points: ["Retail & distributor pricing", "Large corporate orders"] },
  { icon: "tag", title: "Custom Branding", text: "Your logo printed, embossed or patched on every piece.", points: ["Print · emboss · patch", "Mock-up before production"] },
  { icon: "handshake", title: "Partner for Business", text: "One point of contact from enquiry to dispatch — and after.", points: ["One point of contact", "Support after delivery"] },
];

const audiences = [
  { icon: "briefcase", title: "Corporates & HR", text: "Onboarding kits, laptop bags and festive gifts for teams." },
  { icon: "store", title: "Retailers & Distributors", text: "Wholesale stock of fast-moving styles for your shelves." },
  { icon: "calendar", title: "Events & Conferences", text: "Branded delegate kits, bags and giveaways in bulk." },
  { icon: "cap", title: "Schools & Institutions", text: "Durable backpacks and kits for students and staff." },
  { icon: "rocket", title: "Startups & Agencies", text: "Merch and welcome kits that carry your brand." },
  { icon: "megaphone", title: "Promotional Campaigns", text: "Logo-printed bags that keep your brand in sight." },
];

const steps = [
  { icon: "chat", title: "Share your need", text: "Tell us the product, quantity, budget and timeline.", chip: "Call · WhatsApp · Email" },
  { icon: "tag", title: "Pick & personalise", text: "Choose designs and colours, then approve your branding mock-up.", chip: "Logo mock-up" },
  { icon: "check", title: "Production & QC", text: "Your order is made and checked piece by piece before packing.", chip: "Quality checked" },
  { icon: "truck", title: "Delivered", text: "Securely packed and dispatched, ready to hand out.", chip: "Safe packing" },
];

/* Route geometry (SVG viewBox 1200 x 260). Stops sit at the centre of each quarter. */
const ROUTE = "M0,215 C70,215 95,175 150,175 S350,85 450,85 S650,175 750,175 S950,85 1050,85 S1150,45 1200,45";
const stops = [
  { x: 150, y: 175 },
  { x: 450, y: 85 },
  { x: 750, y: 175 },
  { x: 1050, y: 85 },
];

function HexBadge({ red, size = "h-16 w-16", children }) {
  return (
    <span className={`relative block shrink-0 transition-transform duration-300 ${size}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full translate-x-[3px] translate-y-[6px]">
        <polygon points="50,3 91,26.5 91,73.5 50,97 9,73.5 9,26.5" fill={red ? "#8f1820" : "#c4861f"} />
      </svg>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <polygon points="50,3 91,26.5 91,73.5 50,97 9,73.5 9,26.5" fill={red ? "#b3202a" : "#e3a33b"} stroke="#fff" strokeWidth="4" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-white">{children}</span>
    </span>
  );
}

function HexStop({ n, red }) {
  return (
    <span className="block transition-transform duration-300 hover:-translate-y-1">
      <HexBadge red={red}>
        <span className="font-display text-xl font-bold">0{n}</span>
      </HexBadge>
    </span>
  );
}

function PillarCard({ p, i, align = "left" }) {
  const red = i % 2 === 1;
  return (
    <div className={`extrude ${red ? "extrude-red" : ""} group h-full rounded-3xl border-2 border-ink bg-white p-7`}>
      <div className={`flex items-center gap-4 ${align === "right" ? "lg:flex-row-reverse lg:text-right" : ""}`}>
        <span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-6">
          <HexBadge red={red} size="h-14 w-14">
            <Icon d={icons[p.icon]} className="h-6 w-6" />
          </HexBadge>
        </span>
        <div>
          <p className={`text-[0.65rem] font-bold uppercase tracking-[0.22em] ${red ? "text-brand" : "text-amber-deep"}`}>Reason 0{i + 1}</p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-ink">{p.title}</h3>
        </div>
      </div>
      <p className={`mt-5 text-sm leading-relaxed text-muted ${align === "right" ? "lg:text-right" : ""}`}>{p.text}</p>
      <ul className={`mt-5 flex flex-wrap gap-2 ${align === "right" ? "lg:justify-end" : ""}`}>
        {p.points.map((pt) => (
          <li key={pt} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink/80">
            <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 ${red ? "text-brand" : "text-amber-deep"}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12l5 5 9-11" />
            </svg>
            {pt}
          </li>
        ))}
      </ul>
    </div>
  );
}

function StepCard({ s, i }) {
  const red = i % 2 === 1;
  return (
    <div className={`extrude ${red ? "extrude-red" : ""} rounded-2xl border-2 border-ink bg-white p-6`}>
      <div className="flex items-center justify-between">
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 ${red ? "border-brand text-brand" : "border-amber text-amber-deep"}`}>
          <Icon d={icons[s.icon]} className="h-5 w-5" />
        </span>
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-muted">Step 0{i + 1}</span>
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold text-ink">{s.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
      <span className="mt-4 inline-block rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink/80">{s.chip}</span>
    </div>
  );
}

const fan = [
  { g: gifts[0], z: "z-10", t: "[transform:translate(-50%,-50%)_translateX(-58%)_rotateY(32deg)_rotateZ(-5deg)] group-hover:[transform:translate(-50%,-50%)_translateX(-76%)_rotateY(22deg)_rotateZ(-7deg)]" },
  { g: gifts[3], z: "z-10", t: "[transform:translate(-50%,-50%)_translateX(58%)_rotateY(-32deg)_rotateZ(5deg)] group-hover:[transform:translate(-50%,-50%)_translateX(76%)_rotateY(-22deg)_rotateZ(7deg)]" },
  { g: gifts[1], z: "z-[15]", t: "[transform:translate(-50%,-50%)_translateY(-24%)_translateZ(20px)] group-hover:[transform:translate(-50%,-50%)_translateY(-34%)_translateZ(30px)]" },
  { g: gifts[2], z: "z-20", t: "[transform:translate(-50%,-50%)_translateY(26%)_translateZ(60px)_rotateX(8deg)] group-hover:[transform:translate(-50%,-50%)_translateY(34%)_translateZ(90px)_rotateX(4deg)]" },
];

/* ---------- page ---------- */
const homeSchema = [
  faqSchema(homeFaqs),
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Manas Bags",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon.svg`,
    telephone: PHONE_TEL,
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "70A, First Floor, Main Rama Road, Opp. Kirti Nagar Metro Station",
      addressLocality: "New Delhi",
      postalCode: "110015",
      addressCountry: "IN",
    },
    areaServed: cities.map((c) => ({ "@type": "City", name: c.city })),
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <TopBar />
      <Header />

      <main id="top" className="flex-1 overflow-x-clip">
        {/* ================= HERO ================= */}
        <section className="relative">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-12 pt-8 sm:px-8 lg:grid-cols-12 lg:pb-16 lg:pt-14">
            <div className="relative z-10 lg:col-span-5">
              {/* status pill */}
              <Reveal>
                <p className="inline-flex items-center gap-3 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-5 text-sm font-medium text-ink shadow-[0_8px_24px_-14px_rgba(0,0,0,0.35)]">
                  <span className="rounded-full bg-brand px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-white">
                    Wholesale
                  </span>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
                  </span>
                  Ready stock available
                </p>
              </Reveal>

              {/* headline with an inline product chip */}
              <Reveal delay={100}>
                <h1 className="mt-8 font-display text-[2.55rem] font-bold leading-[1.05] tracking-[-0.03em] text-ink sm:text-[3.6rem] lg:text-[3.3rem] xl:text-[3.75rem]">
                  Bulk Bags and
                  <br />
                  Corporate Gifts,
                  <br />
                  Built for Every{" "}
                  <span className="relative top-[-0.06em] inline-flex h-[0.82em] w-[1.5em] items-center justify-center overflow-hidden rounded-full border-2 border-amber bg-white align-middle">
                    <Image src={bags.laptop1.src} alt="" width={bags.laptop1.w} height={bags.laptop1.h} sizes="90px" className="h-[78%] w-auto" />
                  </span>
                  <br />
                  <span className="relative inline-block text-brand">
                    Journey
                    <span className="absolute -bottom-[0.16em] left-[0.35em] right-0 h-[0.09em] rounded-full bg-amber" aria-hidden="true" />
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={200}>
                <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
                  Laptop bags, travel bags, backpacks, gym bags and corporate gifts — supplied in bulk,
                  <span className="font-semibold text-ink"> branded with your logo.</span>
                </p>
              </Reveal>

              <Reveal delay={300} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                <a href="#contact" className="btn-3d inline-flex items-center gap-3 rounded-2xl bg-brand px-8 py-4 text-base font-bold text-white">
                  Get a Bulk Quote <Icon d={icons.arrow} className="h-5 w-5" />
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

            <Reveal delay={150} className="relative lg:col-span-7">
              {/* giant outlined word behind the stage */}
              <p
                className="text-outline-amber pointer-events-none absolute inset-x-0 top-[2%] text-center font-sans text-[26vw] font-extrabold leading-none tracking-tighter opacity-70 lg:text-[15rem]"
                aria-hidden="true"
              >
                BAGS
              </p>
              <Stage3D items={turntable} />
            </Reveal>
          </div>
        </section>

        {/* ================= MARQUEE ================= */}
        <div className="overflow-hidden border-y border-line py-7" aria-hidden="true">
          <div className="flex w-max animate-marquee">
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i} className="flex items-center">
                <span className={`px-8 text-4xl font-extrabold uppercase tracking-tight sm:text-5xl ${i % 2 ? "text-outline" : "text-ink"}`}>
                  {m}
                </span>
                <svg viewBox="0 0 10 11" className="h-5 w-5">
                  <polygon points="5,0 10,2.75 10,8.25 5,11 0,8.25 0,2.75" fill={i % 2 ? "#E3A33B" : "#B3202A"} />
                </svg>
              </span>
            ))}
          </div>
        </div>

        {/* ================= COLLECTIONS ================= */}
        <section id="collections" className="scroll-mt-24 py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHead eyebrow="Our Collections" title="Made for the way" accent="you move." />
              <Reveal delay={100}>
                <p className="max-w-sm leading-relaxed text-muted">
                  Four core ranges, dozens of styles. Every design is available in bulk and can carry your brand.
                </p>
              </Reveal>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-12">
              {/* Laptop — large */}
              <Reveal className="lg:col-span-7 lg:row-span-2">
                <Tilt className="h-full">
                  <article className={`relative flex h-full min-h-[560px] flex-col overflow-hidden rounded-[2rem] border border-line bg-white p-8 sm:p-10 ${cardShadow}`}>
                    <span className="text-outline-amber absolute right-6 top-2 text-[9rem] font-extrabold leading-none">01</span>
                    <div className="relative">
                      <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand">Office & Commute</p>
                      <h3 className="mt-3 font-display text-4xl font-semibold">Laptop Bags</h3>
                      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                        Structured briefcases in textured leatherette and felt — built for the boardroom.
                      </p>
                    </div>
                    <div className="relative my-auto h-[300px] preserve-3d sm:h-[400px]">
                      <Podium className="absolute inset-x-0 bottom-4 !h-20" />
                      <Product item={bags.laptop2} className="bottom-16 left-0 w-[50%] [transform:translateZ(30px)]" />
                      <Product item={bags.laptop1} className="bottom-9 right-0 w-[58%] [transform:translateZ(80px)]" />
                    </div>
                    <div className="relative mt-4 flex flex-wrap items-end justify-between gap-4">
                      <Tags list={["Leatherette", "Padded sleeve", "Office ready"]} />
                      <EnquireButton label="Laptop Bags" />
                    </div>
                  </article>
                </Tilt>
              </Reveal>

              {/* Travel */}
              <Reveal delay={120} className="lg:col-span-5">
                <Tilt className="h-full">
                  <article className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-white p-8 ${cardShadow}`}>
                    <span className="text-outline-amber absolute right-5 top-1 text-[6.5rem] font-extrabold leading-none">02</span>
                    <div className="relative">
                      <h3 className="font-display text-3xl font-semibold">Travel Bags</h3>
                      <p className="mt-2 max-w-[15rem] text-sm leading-relaxed text-muted">Roomy duffels with sturdy handles for every trip.</p>
                    </div>
                    <div className="relative mt-2 h-60 preserve-3d">
                      <Podium className="absolute inset-x-[8%] bottom-1 !h-10" accent="brand" />
                      <Product item={bags.travel1} className="bottom-8 left-[4%] w-[50%] [transform:translateZ(25px)]" sizes="300px" />
                      <Product item={bags.travel4} className="bottom-5 right-[4%] w-[54%] [transform:translateZ(70px)]" sizes="300px" />
                    </div>
                    <div className="relative mt-5 flex items-center justify-between gap-3">
                      <Tags list={["Duffels", "Ready stock"]} />
                      <EnquireButton label="Travel Bags" />
                    </div>
                  </article>
                </Tilt>
              </Reveal>

              {/* Backpacks */}
              <Reveal delay={200} className="lg:col-span-5">
                <Tilt className="h-full">
                  <article className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-white p-8 ${cardShadow}`}>
                    <span className="text-outline-amber absolute right-5 top-1 text-[6.5rem] font-extrabold leading-none">03</span>
                    <div className="relative">
                      <h3 className="font-display text-3xl font-semibold">Backpacks</h3>
                      <p className="mt-2 max-w-[15rem] text-sm leading-relaxed text-muted">Multi-pocket daypacks for school, office and travel.</p>
                    </div>
                    <div className="relative mt-2 h-64 preserve-3d">
                      <Podium className="absolute inset-x-[14%] bottom-1 !h-10" accent="brand" />
                      <Product item={bags.backpack1} className="bottom-7 left-[20%] w-[29%] [transform:translateZ(25px)]" sizes="200px" />
                      <Product item={bags.backpack2} className="bottom-4 right-[20%] w-[32%] [transform:translateZ(70px)]" sizes="200px" />
                    </div>
                    <div className="relative mt-5 flex items-center justify-between gap-3">
                      <Tags list={["Laptop friendly", "Mesh pockets"]} />
                      <EnquireButton label="Backpacks" />
                    </div>
                  </article>
                </Tilt>
              </Reveal>

              {/* Gym — wide, stepped podiums */}
              <Reveal className="lg:col-span-12">
                <Tilt max={5}>
                  <article className={`relative grid overflow-hidden rounded-[2rem] border border-line bg-white p-8 sm:p-10 lg:grid-cols-12 lg:items-center ${cardShadow}`}>
                    <span className="text-outline-amber absolute right-8 top-2 text-[9rem] font-extrabold leading-none">04</span>
                    <div className="relative lg:col-span-4">
                      <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand">Train · Travel · Repeat</p>
                      <h3 className="mt-3 font-display text-4xl font-semibold">Gym Bags</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        Lightweight, spacious duffels with a separate ventilated shoe compartment.
                      </p>
                      <div className="mt-6"><Tags list={["Shoe compartment", "Lightweight", "Spacious"]} /></div>
                      <div className="mt-6"><EnquireButton label="Gym Bags" /></div>
                    </div>
                    <div className="relative mt-10 h-56 preserve-3d sm:h-72 lg:col-span-8 lg:mt-0">
                      {[
                        { it: bags.gym2, left: "0%", h: "!h-12", lift: "bottom-10", z: 40 },
                        { it: bags.gym1, left: "34%", h: "!h-24", lift: "bottom-[5.5rem]", z: 80 },
                        { it: bags.gym3, left: "68%", h: "!h-16", lift: "bottom-14", z: 40 },
                      ].map(({ it, left, h, lift, z }) => (
                        <div key={it.src} className="absolute bottom-0 h-full w-[32%] preserve-3d" style={{ left }}>
                          <Podium className={`absolute inset-x-[2%] bottom-0 ${h}`} />
                          <Product item={it} className={`${lift} inset-x-[4%]`} style={{ transform: `translateZ(${z}px)` }} sizes="300px" />
                        </div>
                      ))}
                    </div>
                  </article>
                </Tilt>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================= SHOWROOM SHELF ================= */}
        <section className="border-y border-line py-14 lg:py-16">
          <div className="mx-auto flex max-w-7xl items-end justify-between gap-6 px-5 sm:px-8">
            <SectionHead eyebrow="Ready Stock" title="The" accent="showroom." />
            <p className="hidden max-w-xs text-sm text-muted sm:block">Scroll through what&apos;s on our shelves right now →</p>
          </div>
          <ul className="mx-auto mt-12 flex max-w-7xl snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-8 [scrollbar-width:none] sm:px-8">
            {shelf.map((b) => (
              <li key={b.src} className="group w-60 shrink-0 snap-start">
                <div className="relative flex h-64 items-end justify-center [perspective:800px]">
                  <Podium className="absolute inset-x-4 bottom-0 !h-10" />
                  <div className="relative mb-7 h-44 w-[82%] transition-transform duration-500 group-hover:[transform:rotateY(-14deg)_translateY(-16px)]">
                    <Image src={b.src} alt={b.alt} fill sizes="200px" className="object-contain object-bottom" />
                  </div>
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-brand">{b.category}</p>
                <p className="mt-1 font-display text-xl font-semibold text-ink">{b.name}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ================= CORPORATE ================= */}
        <section id="corporate" className="scroll-mt-24 py-14 lg:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12">
            {/* 3D fanned gift cards */}
            <Reveal className="lg:col-span-7">
              <div className="group relative h-[400px] [perspective:1400px] sm:h-[540px]">
                {fan.map(({ g, t, z }) => (
                  <figure
                    key={g.src}
                    className={`absolute left-1/2 top-1/2 w-[46%] rounded-2xl border border-line bg-white p-3 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.35)] transition-transform duration-700 ease-out ${z} ${t}`}
                  >
                    <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(min-width:1024px) 320px, 45vw" className="mx-auto h-auto max-h-56 w-auto" />
                    <figcaption className="mt-2 px-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-muted">{g.name}</figcaption>
                  </figure>
                ))}
              </div>
            </Reveal>

            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-brand px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brand">
                <Icon d={icons.gift} className="h-4 w-4" /> Bulk orders only
              </span>
              <div className="mt-6">
                <SectionHead
                  eyebrow="Corporate Gifting"
                  title="Gifts that carry"
                  accent="your name."
                  text="Boxed gift sets for onboarding, client appreciation, festive season, projects and events — every piece branded with your logo."
                />
              </div>
              <Reveal delay={100} as="ul" className="mt-10 grid grid-cols-2 gap-4">
                {[
                  ["book", "Diaries & Planners"],
                  ["bottle", "Drinkware Sets"],
                  ["gift", "Gift Sets"],
                  ["star", "Custom Branding"],
                ].map(([ic, label]) => (
                  <li key={label} className="extrude flex items-center gap-3 rounded-2xl border-2 border-ink bg-white p-4">
                    <span className="text-brand"><Icon d={icons[ic]} /></span>
                    <span className="text-sm font-bold">{label}</span>
                  </li>
                ))}
              </Reveal>
              <Reveal delay={200} className="mt-12">
                <a
                  href={whatsappLink("Hello Manas Bags, I'd like a catalogue and quote for corporate gift sets.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d inline-flex items-center gap-3 rounded-full bg-brand px-8 py-4 text-sm font-bold text-white"
                >
                  Get the Gifting Catalogue <Icon d={icons.arrow} className="h-4 w-4" />
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================= WHY: hub around the logo cube ================= */}
        <section id="why" className="scroll-mt-24 border-t border-line py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHead
              eyebrow="Why Manas Bags"
              title="Quality you can feel."
              accent="Service you trust."
              text="Four reasons businesses keep coming back to us — built into every order, big or small."
              center
            />

            <div className="relative mt-16 grid items-center gap-8 lg:mt-20 lg:grid-cols-[1fr_minmax(0,0.9fr)_1fr] lg:gap-10">
              {/* connector lines to the hub (desktop) */}
              <svg viewBox="0 0 1200 600" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" aria-hidden="true">
                {[
                  ["M380,150 C470,150 500,300 600,300", "#e3a33b"],
                  ["M380,450 C470,450 500,300 600,300", "#b3202a"],
                  ["M820,150 C730,150 700,300 600,300", "#b3202a"],
                  ["M820,450 C730,450 700,300 600,300", "#e3a33b"],
                ].map(([d, c]) => (
                  <path key={d} d={d} fill="none" stroke={c} strokeWidth="2" strokeDasharray="7 7" vectorEffect="non-scaling-stroke" className="route-flow" />
                ))}
              </svg>

              {/* left pillars */}
              <div className="relative grid gap-8 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-10">
                {[0, 1].map((i) => (
                  <Reveal key={i} delay={i * 120}>
                    <PillarCard p={pillars[i]} i={i} align="right" />
                  </Reveal>
                ))}
              </div>

              {/* hub */}
              <Reveal className="relative -order-1 flex flex-col items-center lg:order-2">
                <div className="relative flex h-80 w-full max-w-sm items-center justify-center">
                  {/* orbit rings */}
                  <div className="absolute inset-x-0 bottom-10 h-28 [perspective:700px]">
                    <div className="absolute inset-0 rounded-full border-2 border-amber [transform:rotateX(72deg)]" />
                    <div className="absolute inset-[12%] animate-spin-slow rounded-full border-2 border-dashed border-brand/60 [transform:rotateX(72deg)]" />
                    <div className="absolute inset-[28%] rounded-full border border-line [transform:rotateX(72deg)]" />
                  </div>
                  {/* floating cube */}
                  <div className="relative -mt-10 animate-float">
                    <Cube3D size={160} />
                  </div>
                  {/* floating labels */}
                  <span className="absolute left-0 top-6 rounded-full border-2 border-ink bg-white px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink shadow-[3px_3px_0_#e3a33b]">
                    Quality
                  </span>
                  <span className="absolute right-0 top-16 rounded-full bg-brand px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-white shadow-[3px_3px_0_#8f1820]">
                    Trust
                  </span>
                  <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border-2 border-amber bg-white px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-amber-deep">
                    Value
                  </span>
                </div>
                <p className="mt-4 text-center font-display text-2xl font-bold tracking-tight text-ink">
                  MANAS <span className="text-brand">BAGS</span>
                </p>
                <p className="mt-1 text-center text-sm font-medium text-muted">Built like our logo — solid on every side.</p>
              </Reveal>

              {/* right pillars */}
              <div className="relative grid gap-8 sm:grid-cols-2 lg:order-3 lg:grid-cols-1 lg:gap-10">
                {[2, 3].map((i) => (
                  <Reveal key={i} delay={i * 120}>
                    <PillarCard p={pillars[i]} i={i} />
                  </Reveal>
                ))}
              </div>
            </div>

            {/* audiences */}
            <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-12">
              <Reveal className="lg:col-span-4">
                <p className="eyebrow">Made For</p>
                <h3 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                  Every kind of business, <span className="text-brand">one supplier.</span>
                </h3>
                <p className="mt-4 leading-relaxed text-muted">
                  From a single team&apos;s welcome kit to stock for a whole store — we supply and brand at any scale.
                </p>
                <a href="#contact" className="btn-3d mt-8 inline-flex items-center gap-3 rounded-2xl bg-brand px-7 py-3.5 text-sm font-bold text-white">
                  Tell us about your business <Icon d={icons.arrow} className="h-4 w-4" />
                </a>
              </Reveal>

              <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
                {audiences.map((a, i) => {
                  const red = i % 2 === 1;
                  return (
                    <Reveal as="li" key={a.title} delay={(i % 3) * 100}>
                      <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-ink hover:shadow-[0_24px_40px_-24px_rgba(0,0,0,0.35)]">
                        <span className="absolute right-4 top-3 font-display text-5xl font-bold text-line transition-colors group-hover:text-amber/40" aria-hidden="true">
                          0{i + 1}
                        </span>
                        <span className="relative block transition-transform duration-300 group-hover:-rotate-6">
                          <HexBadge red={red} size="h-14 w-14">
                            <Icon d={icons[a.icon]} className="h-6 w-6" />
                          </HexBadge>
                        </span>
                        <h4 className="relative mt-6 font-display text-lg font-semibold text-ink">{a.title}</h4>
                        <p className="relative mt-2 text-sm leading-relaxed text-muted">{a.text}</p>
                        <span
                          className={`absolute bottom-0 left-0 h-1 w-0 transition-all duration-500 group-hover:w-full ${red ? "bg-brand" : "bg-amber"}`}
                          aria-hidden="true"
                        />
                      </div>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* ================= PROCESS: journey route ================= */}
        <section id="process" className="scroll-mt-24 border-t border-line py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHead eyebrow="How It Works" title="From enquiry to" accent="doorstep." />
              <Reveal delay={100}>
                <p className="max-w-sm leading-relaxed text-muted">
                  Ordering in bulk shouldn&apos;t be complicated. Four simple stops, one point of contact — all the way.
                </p>
              </Reveal>
            </div>

            {/* ---------- Desktop: winding route ---------- */}
            <Reveal className="mt-16 hidden lg:block">
              {/* cards above the road (steps 2 & 4) */}
              <div className="grid grid-cols-4 gap-6">
                {steps.map((s, i) => (
                  <div key={s.title} className="flex flex-col justify-end">
                    {i % 2 === 1 && (
                      <>
                        <StepCard s={s} i={i} />
                      </>
                    )}
                  </div>
                ))}
              </div>

              {/* the road */}
              <div className="relative my-4 aspect-[1200/260] w-full">
                <svg viewBox="0 0 1200 260" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
                  {/* road bed */}
                  <path d={ROUTE} fill="none" stroke="#f1f1f1" strokeWidth="26" strokeLinecap="round" />
                  <path d={ROUTE} fill="none" stroke="#e3a33b" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" transform="translate(0,14)" />
                  {/* flowing centre line */}
                  <path id="route" d={ROUTE} fill="none" stroke="#b3202a" strokeWidth="3" strokeLinecap="round" className="route-flow" />
                  {/* travelling bag */}
                  <g className="route-traveller">
                    <ellipse cx="0" cy="4" rx="30" ry="6" fill="#000" opacity="0.18" />
                    <image href={bags.travel4.src} x="-44" y="-62" width="88" height="66" />
                    <animateMotion dur="11s" repeatCount="indefinite" rotate="0">
                      <mpath href="#route" />
                    </animateMotion>
                  </g>
                </svg>

                {/* start + end pins */}
                <span className="absolute left-0 top-[82.7%] -translate-y-1/2 rounded-full border-2 border-ink bg-white px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ink">
                  Enquiry
                </span>
                <span className="absolute right-0 top-[17.3%] flex -translate-y-1/2 items-center gap-2 rounded-full bg-brand py-1.5 pl-2 pr-3.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white shadow-[0_4px_0_#8f1820]">
                  <Icon d={icons.home} className="h-4 w-4" /> Doorstep
                </span>

                {/* connectors: card ↔ stop */}
                {stops.map((p, i) => {
                  const left = `${(p.x / 1200) * 100}%`;
                  const y = `${(p.y / 260) * 100}%`;
                  return i % 2 === 1 ? (
                    <span key={i} className="absolute -top-4 w-0 border-l-2 border-dashed border-brand/60" style={{ left, height: `calc(${y} + 1rem)` }} aria-hidden="true" />
                  ) : (
                    <span key={i} className="absolute -bottom-4 w-0 border-l-2 border-dashed border-amber" style={{ left, top: y }} aria-hidden="true" />
                  );
                })}

                {/* hexagon stops */}
                {stops.map((p, i) => (
                  <span key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${(p.x / 1200) * 100}%`, top: `${(p.y / 260) * 100}%` }}>
                    <HexStop n={i + 1} red={i % 2 === 1} />
                  </span>
                ))}
              </div>

              {/* cards below the road (steps 1 & 3) */}
              <div className="grid grid-cols-4 gap-6">
                {steps.map((s, i) => (
                  <div key={s.title}>
                    {i % 2 === 0 && (
                      <>
                        <StepCard s={s} i={i} />
                      </>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>

            {/* ---------- Mobile / tablet: vertical route ---------- */}
            <ol className="relative mt-14 space-y-8 lg:hidden">
              <span className="absolute bottom-8 left-8 top-8 w-0 border-l-[3px] border-dashed border-brand/60" aria-hidden="true" />
              {steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 100} className="relative flex gap-5">
                  <span className="relative z-10 shrink-0">
                    <HexStop n={i + 1} red={i % 2 === 1} />
                  </span>
                  <div className="flex-1 pt-1">
                    <StepCard s={s} i={i} />
                  </div>
                </Reveal>
              ))}
            </ol>

            {/* CTA strip */}
            <Reveal className="mt-12 lg:mt-14">
              <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border-2 border-dashed border-amber p-7 sm:flex-row sm:items-center sm:p-9">
                <div className="flex items-center gap-5">
                  <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand text-white shadow-[0_5px_0_#8f1820] sm:flex">
                    <Icon d={icons.chat} />
                  </span>
                  <div>
                    <p className="font-display text-2xl font-semibold text-ink">Ready to start step one?</p>
                    <p className="mt-1 text-sm text-muted">Share your requirement — we&apos;ll take it from there.</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4">
                  <a href="#contact" className="btn-3d inline-flex items-center gap-3 rounded-2xl bg-brand px-7 py-3.5 text-sm font-bold text-white">
                    Get a Bulk Quote <Icon d={icons.arrow} className="h-4 w-4" />
                  </a>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-3d btn-3d-light inline-flex items-center gap-3 rounded-2xl border-2 border-ink bg-white px-7 py-[12px] text-sm font-bold text-ink"
                  >
                    WhatsApp us
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================= FOUNDER ================= */}
        <section className="border-t border-line py-14 lg:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20">
            <Reveal className="relative mx-auto w-full max-w-sm lg:col-span-5">
              <svg viewBox="0 0 100 100" className="absolute left-1/2 top-[6%] w-[110%] -translate-x-1/2" aria-hidden="true">
                <polygon points="50,3 91,26.5 91,73.5 50,97 9,73.5 9,26.5" fill="none" stroke="#E3A33B" strokeWidth="1.2" />
                <polygon points="50,12 83,31 83,69 50,88 17,69 17,31" fill="none" stroke="#B3202A" strokeWidth="0.5" strokeDasharray="2 2" />
              </svg>
              <div className="relative z-10 mx-auto w-[58%]">
                <Image src="/images/founder.png" alt="The founder of Manas Bags" width={445} height={1260} sizes="(min-width:1024px) 240px, 55vw" className="h-auto w-full" />
              </div>
              <Podium className="relative mx-auto -mt-9 w-[78%] !h-16" />
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow">From the Founder</p>
                <span className="mt-8 flex gap-1.5" aria-hidden="true"><span className="h-1.5 w-12 bg-brand" /><span className="h-1.5 w-4 bg-amber" /></span>
                <blockquote className="mt-8 font-display text-3xl font-medium leading-snug text-ink sm:text-4xl">
                  A good bag goes everywhere you go. When a business trusts us with its name, we make sure every
                  stitch, zip and logo <span className="text-brand">lives up to it.</span>
                </blockquote>
              </Reveal>
              <Reveal delay={100} className="mt-10 flex items-center gap-4">
                <span className="h-0.5 w-12 bg-brand" />
                <div>
                  <p className="font-bold text-ink">Founder</p>
                  <p className="text-sm text-muted">Manas Bags</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================= CITIES WE SUPPLY ================= */}
        <section id="cities" className="scroll-mt-24 border-t border-line py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <SectionHead eyebrow="Delivery Network" title="Cities We" accent="Supply" />
              </div>
              <Reveal delay={100} className="lg:col-span-5">
                <p className="leading-relaxed text-muted">
                  Manas Bags supplies and delivers bulk orders of{" "}
                  <span className="font-semibold text-ink">100 pieces or more</span>. Choose your city:
                </p>
              </Reveal>
            </div>

            <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {cities.map((c, i) => (
                <Reveal as="li" key={c.slug} delay={(i % 5) * 60}>
                  <Link
                    href={`/${c.slug}/`}
                    className={`extrude ${i % 2 ? "extrude-red" : ""} group flex h-full flex-col rounded-2xl border-2 border-ink bg-white p-5`}
                  >
                    <span className="flex items-center justify-between">
                      <HexBadge red={i % 2 === 1} size="h-11 w-11">
                        <span className="font-display text-xs font-bold">{String(i + 1).padStart(2, "0")}</span>
                      </HexBadge>
                      <Icon d={icons.arrow} className="h-5 w-5 text-brand transition group-hover:translate-x-1" />
                    </span>
                    <span className="mt-5 block font-display text-xl font-bold text-ink">{c.city}</span>
                    <span className="mt-1 block text-xs leading-snug text-muted">{c.h1}</span>
                  </Link>
                </Reveal>
              ))}
            </ul>

            <Reveal className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted">
              <span className="flex items-center gap-2"><Icon d={icons.pin} className="h-4 w-4 text-brand" /> Head office: Kirti Nagar, New Delhi</span>
              <span className="flex items-center gap-2"><Icon d={icons.truck} className="h-4 w-4 text-brand" /> Supplied &amp; delivered to your address</span>
              <span className="flex items-center gap-2"><Icon d={icons.box} className="h-4 w-4 text-brand" /> Minimum 100 pieces</span>
            </Reveal>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section id="faq" className="scroll-mt-24 border-t border-line py-14 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHead eyebrow="FAQ" title="Questions," accent="answered." />
                <Reveal delay={100}>
                  <p className="mt-5 leading-relaxed text-muted">Still unsure? Talk to our team directly.</p>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-3d mt-7 inline-flex items-center gap-3 rounded-2xl bg-brand px-7 py-4 font-bold text-white">
                    <Icon d={icons.chat} className="h-5 w-5" /> WhatsApp {PHONE_DISPLAY}
                  </a>
                </Reveal>
              </div>
            </div>
            <Reveal delay={100} className="lg:col-span-8">
              <Faq items={homeFaqs} />
            </Reveal>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section id="contact" className="scroll-mt-24 pb-14 lg:pb-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="extrude extrude-red grid overflow-hidden rounded-[2rem] border-2 border-ink bg-white hover:!transform-none lg:grid-cols-12">
                <div className="border-b-2 border-ink p-8 sm:p-12 lg:col-span-5 lg:border-b-0 lg:border-r-2">
                  <p className="eyebrow">Get in touch</p>
                  <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">
                    Let&apos;s build your <span className="text-brand">next order.</span>
                  </h2>
                  <p className="mt-5 leading-relaxed text-muted">
                    Tell us what you need and we&apos;ll come back with designs, pricing and timelines.
                  </p>
                  {/* head office */}
                  <div className="mt-10 rounded-2xl border-2 border-ink p-5">
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-[0_4px_0_#8f1820]">
                        <Icon d={icons.pin} className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-brand">Head Office</p>
                        <address className="mt-1.5 not-italic leading-relaxed text-ink">
                          <span className="block font-semibold">Manas Bags</span>
                          {ADDRESS_LINES.map((l) => (
                            <span key={l} className="block text-sm text-muted">{l}</span>
                          ))}
                        </address>
                        <a
                          href={MAP_LINK}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand hover:underline"
                        >
                          Get directions <Icon d={icons.arrow} className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* team */}
                  <p className="mt-8 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted">Talk to our team</p>
                  <ul className="mt-3 space-y-3">
                    {TEAM.map((t) => (
                      <li key={t.name} className="flex items-center gap-3 rounded-2xl border border-line p-3 pl-4 transition hover:border-ink">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-amber text-amber-deep">
                          <Icon d={icons.user} className="h-5 w-5" />
                        </span>
                        <a href={`tel:${t.tel}`} className="min-w-0 flex-1">
                          <span className="block font-semibold text-ink">{t.name}</span>
                          <span className="block text-sm text-muted">{t.display}</span>
                        </a>
                        <a
                          href={`tel:${t.tel}`}
                          aria-label={`Call ${t.name}`}
                          className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink text-ink transition hover:border-brand hover:bg-brand hover:text-white"
                        >
                          <Icon d={icons.phone} className="h-4 w-4" />
                        </a>
                        <a
                          href={whatsappLink("Hello Manas Bags, I'd like to enquire about bulk orders.", t.wa)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp ${t.name}`}
                          className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink text-ink transition hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
                        >
                          <Icon d={icons.chat} className="h-4 w-4" />
                        </a>
                      </li>
                    ))}
                  </ul>

                  <a href={`mailto:${EMAIL}`} className="group mt-6 flex items-center gap-3 text-sm font-semibold text-ink hover:text-brand">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-amber text-amber-deep transition group-hover:border-brand group-hover:text-brand">
                      <Icon d={icons.mail} className="h-5 w-5" />
                    </span>
                    <span className="break-all">{EMAIL}</span>
                  </a>
                </div>
                <div className="p-8 sm:p-12 lg:col-span-7">
                  <h3 className="font-display text-3xl font-semibold">Request a quote</h3>
                  <p className="mt-2 text-sm text-muted">Fill this in and our team will call you back with designs and pricing.</p>
                  <div className="mt-10">
                    <EnquiryForm source="Home · contact section" />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* map */}
            <Reveal className="mt-10">
              <div className="relative overflow-hidden rounded-[2rem] border-2 border-ink">
                <iframe
                  src={MAP_EMBED}
                  title="Manas Bags head office location on Google Maps"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-[360px] w-full border-0 sm:h-[420px]"
                />
                <div className="pointer-events-none absolute inset-x-4 bottom-4 sm:inset-x-auto sm:left-6 sm:bottom-6">
                  <div className="pointer-events-auto flex max-w-sm items-start gap-4 rounded-2xl border-2 border-ink bg-white p-5 shadow-[6px_6px_0_#e3a33b]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                      <Icon d={icons.pin} className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display font-semibold text-ink">Visit our head office</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{ADDRESS_LINES.join(", ")}</p>
                      <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-brand hover:underline">
                        Open in Google Maps <Icon d={icons.arrow} className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
      <EnquiryPopup source="Home · popup" />
    </>
  );
}
