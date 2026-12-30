import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search, Menu, X, MapPin, Clock, ArrowRight, ArrowUpRight,
  ChevronDown, Newspaper, MessageCircle, Camera, TrendingUp, Check,
} from "lucide-react";
import heroImg from "./assets/52923c5fa90d9a61-image_search_0_mohammed_umaru_bago_niger_state_governor_nigeria_n070.jpg";
import gateImg from "./assets/46b978e383149751-image_search_0_minna_city_gate_niger_state_drone_view_dw2i.jpg";
import roadImg from "./assets/6cccdc7dd498c57a-image_search_1_asphalt_paving_machine_fresh_road_construction_close_up_5w1i.jpg";
import inecImg from "./assets/0b440c1f007cc52d-image_search_3_inec_nigeria_election_officials_training_je5y.jpg";
import sportsImg from "./assets/f341ad2cce752032-image_search_4_nigeria_football_stadium_match_fans_nolr.jpg";
import marketImg from "./assets/d4076b12c9d171b9-image_search_5_northern_nigeria_market_community_hausa_y7jn.jpg";
import pressImg from "./assets/73c8a9940766645d-image_search_6_nigeria_newspaper_printing_press_sorl.jpg";
import floodImg from "./assets/6e04857892e4096a-image_search_7_nigeria_flood_community_relief_75f5.jpg";

const NAV = [
  ["Home", "#home"], ["News", "#latest"], ["Niger", "#niger"], ["National", "#national"],
  ["Politics", "#politics"], ["Business", "#features"], ["Sports", "#sports"],
  ["Opinion", "#opinion"], ["Features", "#features"], ["Photo", "#photo"],
  ["Tauraruwa", "#tauraruwa"], ["More", "#footer"],
] as const;

type Story = { title: string; cat: string; href: string };

const TOP_STORIES: (Story & { img?: string; alt?: string })[] = [
  { title: "42 killed, 71 injured as overloaded truck crashes in Niger", cat: "Niger", href: "#latest" },
  { title: "INEC trains 667 supervisory officers in Niger ahead of 2027 elections", cat: "Politics", href: "#latest", img: inecImg, alt: "INEC officials at a training session in Nigeria" },
  { title: "Bago commits N500m to rebuild Agwara, orders schools reopened", cat: "Niger", href: "#niger" },
  { title: "Bago seeks clean sweep for APC in 2027, urges SSG Ambassadors to intensify grassroots mobilisation", cat: "Politics", href: "#politics" },
];

const STRIP = [
  { cat: "Sports", title: "Sporting Lagos stun Ranchers Bees 3-2 in Minna thriller", href: "#sports" },
  { cat: "News", title: "Police urge parents to keep children away from political thuggery ahead of 2027", href: "#latest" },
  { cat: "Niger", title: "Niger State cracks down on illegal mining, five arrested in Minna raid", href: "#niger" },
  { cat: "News", title: "130 abducted schoolchildren safely reunited in Minna", href: "#latest" },
];

const LATEST: (Story & { time: string; summary: string })[] = [
  { time: "25 minutes ago", cat: "Niger", href: "#niger", title: "Niger gov urges revocation of Minna-Suleja road contract over delays", summary: "The state government says slow progress on the busy route is hurting travellers and trade." },
  { time: "48 minutes ago", cat: "Sports", href: "#sports", title: "Niger Tornadoes shock defending champions Remo Stars with early strike in Minna", summary: "A first half goal was enough to settle a tense afternoon for the home supporters." },
  { time: "1 hour ago", cat: "News", href: "#latest", title: "Court remands Minna hotel owner", summary: "The case was adjourned after the court heard arguments from both sides in Minna." },
  { time: "2 hours ago", cat: "Niger", href: "#niger", title: "Niger Govt cracks down on youth restiveness in Minna", summary: "Officials say community leaders and security agencies will work together across the capital." },
  { time: "2:13 pm", cat: "News", href: "#latest", title: "Police hit Minna streets with customer service campaign", summary: "Officers met residents and traders as part of a push to rebuild public trust." },
  { time: "1:40 pm", cat: "National", href: "#national", title: "Government reaffirms commitment to sound urban planning and affordable housing", summary: "The pledge covers safer layouts, serviced plots and homes within reach of working families." },
  { time: "12:55 pm", cat: "Features", href: "#features", title: "State government moves to revitalise Newsline and Tauraruwa newspapers", summary: "The plan points to a stronger printing house and wider reach for both titles." },
  { time: "11:20 am", cat: "Niger", href: "#niger", title: "Relief reaches flood victims in Rijau communities", summary: "Families received support as officials assessed damage in the affected settlements." },
  { time: "10:05 am", cat: "Niger", href: "#niger", title: "Schools reopen in Agwara after government order", summary: "Pupils returned to class as rebuilding work continues in the community." },
  { time: "9:30 am", cat: "Politics", href: "#politics", title: "INEC begins training for 2027 election duties", summary: "Supervisory officers are being prepared early for the next general elections." },
];

const MOST_READ = [
  "42 killed, 71 injured as overloaded truck crashes in Niger",
  "Bago pledges Rijau-Kontagora road completion in 2027, N100m for flood victims",
  "130 abducted schoolchildren safely reunited in Minna",
  "Sporting Lagos stun Ranchers Bees 3-2 in Minna thriller",
  "Niger State cracks down on illegal mining, five arrested in Minna raid",
];

const ALL_HEADLINES: Story[] = [
  { title: "Bago pledges Rijau-Kontagora road completion in 2027, N100m for flood victims", cat: "Niger", href: "#home" },
  ...TOP_STORIES, ...STRIP, ...LATEST,
  { title: "Rijau-Kontagora road, what completion in 2027 means for commerce", cat: "Niger Focus", href: "#niger" },
  { title: "Inside the markets that feed Minna", cat: "Features", href: "#features" },
  { title: "The printing house behind Newsline and Tauraruwa", cat: "Features", href: "#features" },
  { title: "Rebuilding Agwara, one school at a time", cat: "Features", href: "#features" },
  { title: "The road Niger must finish", cat: "Opinion", href: "#opinion" },
  { title: "Security begins at home", cat: "Opinion", href: "#opinion" },
  { title: "Why local newspapers still matter", cat: "Opinion", href: "#opinion" },
  { title: "Markets, prices and the family table", cat: "Opinion", href: "#opinion" },
];

function Logo({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  return (
    <a href="#home" className="flex items-center gap-3 shrink-0" aria-label="Newsline home">
      <svg width={compact ? 44 : 54} height={compact ? 44 : 54} viewBox="0 0 64 64" role="img" aria-label="Newsline watchdog mark" className="shrink-0">
        <circle cx="32" cy="32" r="29" fill="none" stroke="#C9A227" strokeWidth="3" />
        <g fill="none" stroke={dark ? "#FFFFFF" : "#2B1454"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 18 L27 27 L25 40" />
          <path d="M27 27 L38 24 L47 31 L46 37 L37 37 L34 46 L27 46" />
          <path d="M25 40 L27 46" />
        </g>
        <circle cx="36" cy="30" r="2.2" fill="#C9A227" />
        <circle cx="46" cy="33.5" r="2" fill={dark ? "#FFFFFF" : "#2B1454"} />
      </svg>
      <span className="leading-none">
        <span className={`font-display block font-black tracking-[0.08em] ${compact ? "text-[22px]" : "text-[26px] sm:text-[32px]"} ${dark ? "text-white" : "text-[var(--purple)]"}`}>
          NEWS<span className="text-[var(--gold)]">LINE</span>
        </span>
        <span className={`mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em] ${dark ? "text-white/70" : "text-[var(--muted)]"}`}>
          The Vigilant Watchdog
        </span>
      </span>
    </a>
  );
}

function SectionHead({ title, href, dark = false }: { title: string; href?: string; dark?: boolean }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <h2 className={`font-display text-[22px] font-extrabold uppercase tracking-wide sm:text-[26px] ${dark ? "text-white" : "text-[var(--purple)]"}`}>
        <span className="mr-3 inline-block h-6 w-1.5 translate-y-1 bg-[var(--gold)]" aria-hidden="true" />
        {title}
      </h2>
      {href && (
        <a href={href} className={`hidden min-h-[44px] items-center gap-1 text-sm font-semibold sm:inline-flex ${dark ? "text-[var(--gold)]" : "text-[var(--purple)]"}`}>
          View all <ArrowRight size={16} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function Chip({ children, red = false }: { children: string; red?: boolean }) {
  return (
    <span className={`font-display inline-flex items-center px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white ${red ? "bg-[var(--red)]" : "bg-[var(--purple)]"}`}>
      {children}
    </span>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(6);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [epaperOpen, setEpaperOpen] = useState(false);
  const [tauraruwaMore, setTauraruwaMore] = useState(false);
  const [contact, setContact] = useState("");
  const [joinState, setJoinState] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [tickerIndex, setTickerIndex] = useState(0);
  const [tickerPaused, setTickerPaused] = useState(false);
  const idemRef = useRef<string>("");

  useEffect(() => {
    if (tickerPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTickerIndex((i) => (i + 1) % 3), 5000);
    return () => window.clearInterval(id);
  }, [tickerPaused]);

  useEffect(() => {
    // Warm the shared records connection so saved signups are reachable.
    fetch("actions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "records.list", args: { collection: "whatsapp_signups", limit: 1 } }),
    }).catch(() => undefined);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMenuOpen(false); setSearchOpen(false); setPhotoOpen(false); setEpaperOpen(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const seen = new Set<string>();
    return ALL_HEADLINES.filter((h) => {
      if (seen.has(h.title)) return false;
      seen.add(h.title);
      return !q || h.title.toLowerCase().includes(q) || h.cat.toLowerCase().includes(q);
    }).slice(0, 8);
  }, [query]);

  const openSearch = (q = "") => { setQuery(q); setSearchOpen(true); setMenuOpen(false); };

  async function joinWhatsApp(e: React.FormEvent) {
    e.preventDefault();
    const value = contact.trim();
    if (!value || joinState === "saving") return;
    if (!idemRef.current) idemRef.current = `wa-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    setJoinState("saving");
    try {
      const res = await fetch("actions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          action: "records.create",
          args: { collection: "whatsapp_signups", value: { contact: value, source: "homepage" }, idempotency_key: idemRef.current },
        }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok || !body || body.error) throw new Error("save failed");
      setJoinState("done");
    } catch {
      setJoinState("error");
    }
  }

  const wrap = "mx-auto w-full max-w-[1280px] px-4 sm:px-6";

  return (
    <div
      data-safe-area-inset-root
      className="min-h-screen overflow-x-clip bg-white text-[var(--ink)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      {/* 1. Top bar */}
      <div className="bg-[var(--purple-black)] text-white">
        <div className={`${wrap} flex min-h-[38px] flex-wrap items-center gap-x-5 gap-y-1 py-1 text-[12px]`}>
          <span className="font-medium">Wednesday, December 30, 2026</span>
          <span className="inline-flex items-center gap-1 text-white/85"><MapPin size={13} aria-hidden="true" /> Minna 34°C</span>
          <span className="hidden rounded-full border border-white/25 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-white/70 md:inline-block">
            Homepage prototype
          </span>
          <span className="ml-auto hidden items-center gap-4 font-display text-[11px] font-bold tracking-widest text-white/80 sm:flex" aria-label="Social channels">
            <a href="#footer" className="hover:text-[var(--gold)]">FACEBOOK</a>
            <a href="#footer" className="hover:text-[var(--gold)]">X</a>
            <a href="#footer" className="hover:text-[var(--gold)]">INSTAGRAM</a>
            <a href="#footer" className="hover:text-[var(--gold)]">YOUTUBE</a>
          </span>
          <a href="#epaper" className="font-display ml-auto inline-flex min-h-[32px] items-center gap-1.5 bg-[var(--gold)] px-3 text-[11px] font-bold uppercase tracking-widest text-[var(--purple-black)] sm:ml-0">
            <Newspaper size={14} aria-hidden="true" /> E-Paper
          </a>
        </div>
      </div>

      {/* 2. Masthead */}
      <header className="border-b border-[var(--line)] bg-white">
        <div className={`${wrap} flex items-center justify-between gap-6 py-4 sm:py-5`}>
          <Logo />
          <div className="hidden flex-col items-center justify-center border border-dashed border-[#CFC8E2] bg-[var(--soft)] text-center lg:flex" style={{ width: 728, height: 90 }} aria-label="Advertisement slot">
            <span className="font-display text-[15px] font-bold uppercase tracking-[0.2em] text-[var(--purple)]">Advertise With Us</span>
            <span className="mt-1 text-[11px] tracking-widest text-[var(--muted)]">728 x 90</span>
          </div>
          <div className="flex items-center gap-1 lg:hidden">
            <button type="button" onClick={() => openSearch()} aria-label="Search headlines" className="flex h-11 w-11 items-center justify-center text-[var(--purple)]">
              <Search size={22} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu" className="flex h-11 w-11 items-center justify-center text-[var(--purple)]">
              <Menu size={24} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* 3. Sticky menu */}
      <nav
        data-safe-area-sticky-top
        className="sticky z-40 bg-[var(--purple)] text-white shadow-[0_6px_18px_rgba(23,11,46,0.18)]"
        style={{ top: "var(--safe-area-inset-top)" }}
        aria-label="Main sections"
      >
        <div className={`${wrap} flex items-center`}>
          <button type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu" className="mr-1 flex h-11 w-11 shrink-0 items-center justify-center lg:hidden">
            <Menu size={22} aria-hidden="true" />
          </button>
          <ul className="no-scrollbar flex flex-1 items-center gap-1 overflow-x-auto">
            {NAV.map(([label, href], i) => (
              <li key={label} className="shrink-0">
                <a
                  href={href}
                  className={`font-display flex min-h-[48px] items-center px-3 text-[13px] font-bold uppercase tracking-wide transition-colors hover:bg-white/10 hover:text-[var(--gold)] xl:px-3.5 ${
                    i === 0 ? "bg-[var(--purple-black)] text-[var(--gold)]" : label === "Tauraruwa" ? "text-[var(--gold)]" : "text-white"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => openSearch()} aria-label="Search headlines" className="flex h-11 w-11 shrink-0 items-center justify-center hover:text-[var(--gold)]">
            <Search size={20} aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* 4. Breaking ticker */}
      <div className="border-b border-[var(--line)] bg-white" aria-label="Breaking news">
        <div className={`${wrap} flex items-stretch gap-0`}>
          <span className="font-display flex shrink-0 items-center gap-2 bg-[var(--red)] px-3 py-2 text-[12px] font-black uppercase tracking-[0.16em] text-white">
            <span className="h-2 w-2 animate-pulse rounded-full bg-white" aria-hidden="true" /> Breaking
          </span>
          <div
            className="relative flex min-w-0 flex-1 items-center gap-3 px-4 py-1"
            onMouseEnter={() => setTickerPaused(true)}
            onMouseLeave={() => setTickerPaused(false)}
            onFocus={() => setTickerPaused(true)}
            onBlur={() => setTickerPaused(false)}
          >
            {[
              ["INEC trains 667 supervisory officers in Niger ahead of 2027 elections", "#latest"],
              ["42 killed, 71 injured as overloaded truck crashes in Niger", "#latest"],
              ["Bago commits N500m to rebuild Agwara, orders schools reopened", "#niger"],
            ].map(([title, href], i) =>
              i === tickerIndex ? (
                <a key={title} href={href} className="ticker-item headline-link min-w-0 flex-1 py-1.5 text-[13.5px] font-medium leading-snug">
                  {title}
                </a>
              ) : null
            )}
            <span className="flex shrink-0 items-center gap-1" role="group" aria-label="Breaking headlines">
              {[0, 1, 2].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setTickerIndex(i)}
                  aria-label={`Show breaking headline ${i + 1}`}
                  aria-pressed={tickerIndex === i}
                  className="flex h-11 w-6 items-center justify-center"
                >
                  <span className={`h-2 w-2 rounded-full ${tickerIndex === i ? "bg-[var(--red)]" : "bg-[#D8D3E6]"}`} aria-hidden="true" />
                </button>
              ))}
            </span>
          </div>
        </div>
      </div>

      <main id="home">
        {/* 5. Hero */}
        <section className={`${wrap} pt-6 sm:pt-8`} aria-label="Top story">
          <div className="grid gap-8 lg:grid-cols-12">
            <article className="fade-up lg:col-span-7">
              <a href="#niger" className="img-zoom block overflow-hidden rounded-[10px]">
                <img src={heroImg} alt="Governor Mohammed Umaru Bago of Niger State" className="aspect-[16/9] w-full object-cover" />
              </a>
              <div className="mt-4">
                <Chip>Niger</Chip>
                <h1 className="font-display mt-3 text-[clamp(28px,4.4vw,44px)] font-extrabold leading-[1.08] tracking-tight">
                  <a href="#niger" className="headline-link">Bago pledges Rijau-Kontagora road completion in 2027, N100m for flood victims</a>
                </h1>
                <p className="mt-3 max-w-[62ch] text-[16px] leading-relaxed text-[#3C3C44]">
                  Governor Mohammed Umaru Bago assured Rijau residents that contractors will return to site soon, with security promised for workers and relief announced for flood victims.
                </p>
                <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[var(--muted)]">
                  <span className="font-semibold text-[var(--purple)]">Newsline Reporters</span>
                  <span aria-hidden="true">·</span><span>December 30, 2026</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1"><Clock size={13} aria-hidden="true" /> 3 min read</span>
                </p>
              </div>
            </article>

            <aside className="fade-up fade-up-1 lg:col-span-5" aria-label="Top stories">
              <h2 className="font-display border-b-2 border-[var(--purple)] pb-2 text-[15px] font-extrabold uppercase tracking-[0.16em] text-[var(--purple)]">
                Top Stories
              </h2>
              <ol className="divide-y divide-[var(--line)]">
                {TOP_STORIES.map((s, i) => (
                  <li key={s.title}>
                    <a href={s.href} className="group flex items-start gap-4 py-4">
                      {s.img ? (
                        <span className="img-zoom block h-[68px] w-[96px] shrink-0 overflow-hidden rounded-[10px]">
                          <img src={s.img} alt={s.alt ?? ""} className="h-full w-full object-cover" />
                        </span>
                      ) : (
                        <span className="font-display w-[96px] shrink-0 text-[34px] font-black leading-none text-[#E3DDF2] transition-colors group-hover:text-[var(--gold)]" aria-hidden="true">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      )}
                      <span>
                        <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--gold)]">{s.cat}</span>
                        <span className="headline-link mt-1 block text-[16.5px] font-semibold leading-snug">{s.title}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </aside>
          </div>

          <div className="fade-up fade-up-2 mt-8 grid gap-4 border-t border-[var(--line)] pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {STRIP.map((s) => (
              <a key={s.title} href={s.href} className="card-hover block rounded-[10px] border border-[var(--line)] bg-white p-4">
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--purple)]">{s.cat}</span>
                <span className="headline-link mt-2 block text-[15.5px] font-semibold leading-snug">{s.title}</span>
              </a>
            ))}
          </div>
        </section>

        {/* 6. Latest news */}
        <section id="latest" className={`${wrap} scroll-mt-20 pt-12`} aria-label="Latest news">
          <SectionHead title="Latest News" href="#latest" />
          <div className="grid min-w-0 gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {LATEST.slice(0, visible).map((s) => (
                  <li key={s.title} className="fade-up">
                    <a href={s.href} className="group grid min-w-0 grid-cols-[minmax(0,1fr)] gap-1 py-4 sm:grid-cols-[128px_minmax(0,1fr)] sm:gap-5">
                      <span className="flex items-center gap-2 text-[12.5px] font-medium text-[var(--muted)] sm:flex-col sm:items-start sm:gap-1 sm:pt-1">
                        <span className="inline-flex items-center gap-1"><Clock size={13} aria-hidden="true" /> {s.time}</span>
                        <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--purple)]">{s.cat}</span>
                      </span>
                      <span className="min-w-0">
                        <span className="headline-link block text-[18px] font-semibold leading-snug">{s.title}</span>
                        <span className="mt-1 block text-[14px] leading-snug text-[var(--muted)]">{s.summary}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setVisible(visible >= LATEST.length ? 6 : Math.min(LATEST.length, visible + 4))}
                className="font-display mt-5 inline-flex min-h-[48px] items-center gap-2 border-2 border-[var(--purple)] px-6 text-[13px] font-bold uppercase tracking-widest text-[var(--purple)] transition-colors hover:bg-[var(--purple)] hover:text-white"
                aria-expanded={visible >= LATEST.length}
              >
                {visible >= LATEST.length ? "Show fewer" : "Load more"}
                <ChevronDown size={16} aria-hidden="true" className={visible >= LATEST.length ? "rotate-180 transition-transform" : "transition-transform"} />
              </button>
            </div>

            <aside className="min-w-0 lg:col-span-4" aria-label="Most read and trending">
              <h3 className="font-display flex items-center gap-2 text-[15px] font-extrabold uppercase tracking-[0.16em] text-[var(--purple)]">
                <TrendingUp size={17} aria-hidden="true" className="text-[var(--gold)]" /> Most Read
              </h3>
              <ol className="mt-2 divide-y divide-[var(--line)]">
                {MOST_READ.map((t, i) => (
                  <li key={t}>
                    <a href="#latest" className="flex items-start gap-3 py-3">
                      <span className="font-display text-[26px] font-black leading-none text-[var(--gold)]" aria-hidden="true">{i + 1}</span>
                      <span className="headline-link text-[15px] font-semibold leading-snug">{t}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <div className="mx-auto mt-6 flex h-[250px] w-full max-w-[300px] flex-col items-center justify-center border border-dashed border-[#CFC8E2] bg-[var(--soft)] text-center" aria-label="Advertisement slot">
                <span className="font-display text-[14px] font-bold uppercase tracking-[0.2em] text-[var(--purple)]">Advertise With Us</span>
                <span className="mt-1 text-[11px] tracking-widest text-[var(--muted)]">300 x 250</span>
              </div>
              <h3 className="font-display mt-7 text-[15px] font-extrabold uppercase tracking-[0.16em] text-[var(--purple)]">Trending in Niger</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Minna", "Bago", "INEC 2027", "Agwara", "Niger Tornadoes", "Rijau"].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => openSearch(tag.replace(" 2027", ""))}
                    className="min-h-[40px] rounded-full border border-[var(--line)] bg-white px-4 text-[13px] font-semibold text-[var(--purple)] transition-colors hover:border-[var(--purple)] hover:bg-[var(--lav)]"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* 7. Niger Focus */}
        <section id="niger" className="mt-14 scroll-mt-16 bg-[var(--soft)] py-12" aria-label="Niger focus">
          <div className={wrap}>
            <SectionHead title="Niger Focus" href="#niger" />
            <div className="grid gap-8 lg:grid-cols-12">
              <article className="lg:col-span-7">
                <a href="#niger" className="img-zoom block overflow-hidden rounded-[10px]">
                  <img src={roadImg} alt="Asphalt paving machine laying a fresh road surface" className="aspect-[16/9] w-full object-cover" />
                </a>
                <h3 className="font-display mt-4 text-[clamp(22px,3vw,30px)] font-extrabold leading-tight">
                  <a href="#niger" className="headline-link">Rijau-Kontagora road, what completion in 2027 means for commerce</a>
                </h3>
                <p className="font-serif-accent mt-2 max-w-[62ch] text-[16.5px] leading-relaxed text-[#3C3C44]">
                  For traders, farmers and transporters, a finished road promises shorter journeys, lower costs and a stronger link between Rijau and Kontagora.
                </p>
              </article>
              <ul className="divide-y divide-[#E2E0E8] lg:col-span-5">
                <li>
                  <a href="#niger" className="group flex items-start gap-4 py-4">
                    <span className="img-zoom block h-[72px] w-[104px] shrink-0 overflow-hidden rounded-[10px]">
                      <img src={floodImg} alt="Community members receiving flood relief support" className="h-full w-full object-cover" />
                    </span>
                    <span>
                      <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--purple)]">Relief</span>
                      <span className="headline-link mt-1 block text-[16.5px] font-semibold leading-snug">Relief reaches flood victims in Rijau communities</span>
                    </span>
                  </a>
                </li>
                {[
                  ["Agwara", "Bago commits N500m to rebuild Agwara, orders schools reopened"],
                  ["Minna", "Niger State cracks down on illegal mining, five arrested in Minna raid"],
                  ["Roads", "Niger gov urges revocation of Minna-Suleja road contract over delays"],
                ].map(([cat, title]) => (
                  <li key={title}>
                    <a href="#niger" className="block py-4">
                      <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--purple)]">{cat}</span>
                      <span className="headline-link mt-1 block text-[16.5px] font-semibold leading-snug">{title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 8. National and Politics */}
        <section className={`${wrap} grid gap-10 py-12 md:grid-cols-2`} aria-label="National and politics">
          <div id="national" className="scroll-mt-20">
            <SectionHead title="National" href="#national" />
            <h3 className="font-display text-[24px] font-extrabold leading-tight">
              <a href="#national" className="headline-link">Government reaffirms commitment to sound urban planning and affordable housing</a>
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">
              Officials say orderly layouts and serviced land remain central to safer, more affordable cities.
            </p>
            <ul className="mt-4 divide-y divide-[var(--line)] border-t border-[var(--line)]">
              {[
                "INEC begins training for 2027 election duties",
                "130 abducted schoolchildren safely reunited in Minna",
                "Police urge parents to keep children away from political thuggery ahead of 2027",
              ].map((t) => (
                <li key={t}><a href="#national" className="headline-link flex min-h-[48px] items-center justify-between gap-3 py-2 text-[15.5px] font-semibold">{t}<ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-[var(--gold)]" /></a></li>
              ))}
            </ul>
          </div>
          <div id="politics" className="scroll-mt-20">
            <SectionHead title="Politics" href="#politics" />
            <h3 className="font-display text-[24px] font-extrabold leading-tight">
              <a href="#politics" className="headline-link">Bago seeks clean sweep for APC in 2027, urges SSG Ambassadors to intensify grassroots mobilisation</a>
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">
              The governor charged supporters to take the message to every ward and polling unit in the state.
            </p>
            <ul className="mt-4 divide-y divide-[var(--line)] border-t border-[var(--line)]">
              {[
                "INEC trains 667 supervisory officers in Niger ahead of 2027 elections",
                "Niger Govt cracks down on youth restiveness in Minna",
                "State government moves to revitalise Newsline and Tauraruwa newspapers",
              ].map((t) => (
                <li key={t}><a href="#politics" className="headline-link flex min-h-[48px] items-center justify-between gap-3 py-2 text-[15.5px] font-semibold">{t}<ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-[var(--gold)]" /></a></li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. Photo of the Day */}
        <section id="photo" className="scroll-mt-16" aria-label="Photo of the day">
          <div className="relative">
            <img src={gateImg} alt="Aerial view of the Minna city gate in Niger State" className="h-[420px] w-full object-cover sm:h-[520px]" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--purple-black)] via-[var(--purple-black)]/70 to-transparent pt-24">
              <div className={`${wrap} flex flex-wrap items-end justify-between gap-4 pb-7 text-white`}>
                <div>
                  <span className="font-display inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
                    <Camera size={15} aria-hidden="true" /> Photo of the Day
                  </span>
                  <p className="font-display mt-2 max-w-[34ch] text-[clamp(20px,3vw,30px)] font-extrabold leading-tight">
                    Morning traffic at the Minna city gate, Niger State.
                  </p>
                  <p className="mt-1 text-[13px] text-white/75">Photo: Newsline</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPhotoOpen(true)}
                  className="font-display inline-flex min-h-[48px] items-center gap-2 bg-white px-5 text-[13px] font-bold uppercase tracking-widest text-[var(--purple)] transition-colors hover:bg-[var(--gold)] hover:text-[var(--purple-black)]"
                >
                  View Photo Page <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Opinion */}
        <section id="opinion" className={`${wrap} scroll-mt-20 py-12`} aria-label="Opinion and columnists">
          <SectionHead title="Opinion and Columnists" href="#opinion" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["EB", "The road Niger must finish", "Editorial Board", "A finished Rijau-Kontagora road would say more than any promise."],
              ["GC", "Security begins at home", "Guest Columnist", "Safer streets start with watchful neighbourhoods and trusted policing."],
              ["NC", "Why local newspapers still matter", "Newsline Columnist", "A state that reads itself closely governs itself better."],
              ["TD", "Markets, prices and the family table", "Tauraruwa Desk", "What the price of grain in Minna tells us about the month ahead."],
            ].map(([initials, title, author, summary]) => (
              <a key={title} href="#opinion" className="card-hover block rounded-[10px] bg-[var(--lav)] p-5">
                <span className="font-display flex h-12 w-12 items-center justify-center rounded-full bg-[var(--purple)] text-[15px] font-black tracking-wide text-white" aria-hidden="true">{initials}</span>
                <span className="font-display headline-link mt-4 block text-[19px] font-extrabold leading-tight">{title}</span>
                <span className="font-serif-accent mt-2 block text-[15px] italic leading-relaxed text-[#4A4458]">{summary}</span>
                <span className="mt-4 block text-[12.5px] font-semibold uppercase tracking-widest text-[var(--purple)]">{author}</span>
              </a>
            ))}
          </div>
        </section>

        {/* 11. Sports */}
        <section id="sports" className="dark scroll-mt-16 bg-[var(--purple-black)] py-12 text-white" aria-label="Sports">
          <div className={wrap}>
            <SectionHead title="Sports" href="#sports" dark />
            <div className="grid gap-8 lg:grid-cols-12">
              <article className="lg:col-span-7">
                <a href="#sports" className="img-zoom block overflow-hidden rounded-[10px]">
                  <img src={sportsImg} alt="Football fans cheering at a stadium match in Nigeria" className="aspect-[16/9] w-full object-cover" />
                </a>
                <div className="mt-4 flex items-center gap-3">
                  <Chip red>Live Report</Chip>
                  <span className="text-[13px] text-white/65">Minna</span>
                </div>
                <h3 className="font-display mt-3 text-[clamp(24px,3.4vw,36px)] font-extrabold leading-tight">
                  <a href="#sports" className="headline-link">Sporting Lagos stun Ranchers Bees 3-2 in Minna thriller</a>
                </h3>
                <p className="mt-2 max-w-[60ch] text-[15.5px] leading-relaxed text-white/75">
                  Five goals, a late winner and a home crowd left stunned as the visitors held on in a breathless finish.
                </p>
              </article>
              <div className="lg:col-span-5">
                <div className="rounded-[10px] border border-white/15 bg-white/5 p-5" aria-label="Latest results">
                  <h3 className="font-display text-[13px] font-extrabold uppercase tracking-[0.18em] text-[var(--gold)]">Results</h3>
                  <ul className="mt-3 divide-y divide-white/10">
                    <li className="flex items-center justify-between gap-3 py-3 text-[15px]">
                      <span>Ranchers Bees <span className="text-white/50">v</span> Sporting Lagos</span>
                      <span className="font-display font-black">2-3</span>
                    </li>
                    <li className="flex items-center justify-between gap-3 py-3 text-[15px]">
                      <span>Niger Tornadoes <span className="text-white/50">v</span> Remo Stars</span>
                      <span className="font-display font-black">1-0</span>
                    </li>
                  </ul>
                </div>
                <ul className="mt-2 divide-y divide-white/10">
                  {[
                    "Niger Tornadoes shock defending champions Remo Stars with early strike in Minna",
                    "Ranchers Bees count the cost of a late collapse at home",
                    "Minna fans turn out in numbers for a five goal thriller",
                  ].map((t) => (
                    <li key={t}>
                      <a href="#sports" className="headline-link flex min-h-[52px] items-center justify-between gap-3 py-3 text-[16px] font-semibold leading-snug">
                        {t}<ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-[var(--gold)]" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 12. Features */}
        <section id="features" className={`${wrap} scroll-mt-20 py-12`} aria-label="Features and long reads">
          <SectionHead title="Features and Long Reads" href="#features" />
          <div className="grid gap-4 md:grid-cols-3">
            <a href="#features" className="card-hover group block overflow-hidden rounded-[10px] border border-[var(--line)] bg-white">
              <span className="img-zoom block overflow-hidden">
                <img src={marketImg} alt="Traders and shoppers at a market in northern Nigeria" className="aspect-[16/10] w-full object-cover" />
              </span>
              <span className="block p-5">
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--purple)]">Features</span>
                <span className="font-display headline-link mt-2 block text-[21px] font-extrabold leading-tight">Inside the markets that feed Minna</span>
                <span className="font-serif-accent mt-2 block text-[15px] leading-relaxed text-[#4A4458]">Before dawn, the capital is already being fed. We followed the traders who make it happen.</span>
                <span className="mt-3 inline-flex items-center gap-1 text-[13px] text-[var(--muted)]"><Clock size={13} aria-hidden="true" /> 8 min read</span>
              </span>
            </a>
            {[
              ["The printing house behind Newsline and Tauraruwa", "Ink, paper and deadline pressure: a night inside the press hall that serves two newspapers.", "6 min read"],
              ["Rebuilding Agwara, one school at a time", "Classrooms reopen first. Then, slowly, everything else follows for families returning home.", "7 min read"],
            ].map(([title, summary, read]) => (
              <a key={title} href="#features" className="card-hover flex flex-col rounded-[10px] border border-[var(--line)] bg-white p-5">
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--purple)]">Long Read</span>
                <span className="font-display headline-link mt-2 block text-[23px] font-extrabold leading-tight">{title}</span>
                <span className="font-serif-accent mt-3 block text-[16px] leading-relaxed text-[#4A4458]">{summary}</span>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-[13px] text-[var(--muted)]"><Clock size={13} aria-hidden="true" /> {read}</span>
              </a>
            ))}
          </div>
        </section>

        {/* 13. Tauraruwa */}
        <section id="tauraruwa" className="scroll-mt-16 border-t-4 border-[var(--gold)] bg-[var(--soft)] py-10" aria-label="Tauraruwa Hausa news">
          <div className={wrap}>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-[28px] font-black uppercase tracking-wide text-[var(--purple)]">Tauraruwa</h2>
                <p className="font-serif-accent text-[16px] italic text-[#4A4458]">Labarai da rahotanni cikin Hausa.</p>
              </div>
              <button
                type="button"
                onClick={() => setTauraruwaMore(!tauraruwaMore)}
                aria-expanded={tauraruwaMore}
                className="font-display inline-flex min-h-[48px] items-center gap-2 bg-[var(--purple)] px-5 text-[13px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-[var(--purple-black)]"
              >
                {tauraruwaMore ? "Rufe" : "Karanta Tauraruwa"} <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
            <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
              {[
                "Gwamna Bago ya yi alkawarin kammala hanyar Rijau zuwa Kontagora a shekarar 2027",
                "An raba tallafi ga wadanda ambaliyar ruwa ta shafa a yankin Rijau",
                "Makarantu sun sake budewa a Agwara bayan umarnin gwamnati",
                "INEC ta fara horar da jami'an zabe a jihar Nijar",
                ...(tauraruwaMore
                  ? [
                      "Niger Tornadoes ta doke Remo Stars a wasan da aka yi a Minna",
                      "Gwamnati ta ce za ta farfado da jaridun Newsline da Tauraruwa",
                    ]
                  : []),
              ].map((t) => (
                <li key={t} className="border-b border-[#E2E0E8]">
                  <a href="#tauraruwa" className="headline-link flex min-h-[52px] items-center justify-between gap-3 py-3 text-[16px] font-semibold leading-snug">
                    {t}<ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-[var(--gold)]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 14. E-Paper and WhatsApp */}
        <section id="epaper" className={`${wrap} grid scroll-mt-20 gap-4 py-12 md:grid-cols-2`} aria-label="E-Paper and WhatsApp updates">
          <div className="relative overflow-hidden rounded-[10px]">
            <img src={pressImg} alt="Newspaper printing press in operation" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--purple-black)]/90 via-[var(--purple-black)]/65 to-transparent" aria-hidden="true" />
            <div className="relative flex min-h-[260px] flex-col justify-end p-6 text-white">
              <h2 className="font-display text-[28px] font-extrabold leading-tight">Today's E-Paper</h2>
              <p className="mt-1 text-[14px] text-white/80">Wednesday, December 30, 2026 edition.</p>
              <button
                type="button"
                onClick={() => setEpaperOpen(true)}
                className="font-display mt-4 inline-flex min-h-[48px] w-fit items-center gap-2 bg-[var(--gold)] px-5 text-[13px] font-bold uppercase tracking-widest text-[var(--purple-black)] transition-transform hover:-translate-y-0.5"
              >
                <Newspaper size={16} aria-hidden="true" /> Read E-Paper
              </button>
            </div>
          </div>
          <div className="flex flex-col justify-center rounded-[10px] bg-[var(--purple)] p-6 text-white">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10" aria-hidden="true">
              <MessageCircle size={22} className="text-[var(--gold)]" />
            </span>
            <h2 className="font-display mt-4 text-[26px] font-extrabold leading-tight">Get Niger news first on WhatsApp</h2>
            <p className="mt-1 text-[14.5px] leading-relaxed text-white/80">
              Breaking headlines and the morning briefing, straight to your phone.
            </p>
            {joinState === "done" ? (
              <p className="mt-5 inline-flex items-center gap-2 rounded-[10px] bg-white/10 px-4 py-3 text-[15px] font-semibold" role="status">
                <Check size={18} aria-hidden="true" className="text-[var(--gold)]" />
                Thank you. You are on the list for Niger news updates.
              </p>
            ) : (
              <form onSubmit={joinWhatsApp} className="mt-5 flex flex-col gap-2 sm:flex-row">
                <label className="sr-only" htmlFor="wa-contact">Phone number or email</label>
                <input
                  id="wa-contact"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => { setContact(e.target.value); setJoinState("idle"); idemRef.current = ""; }}
                  placeholder="Phone number or email"
                  className="min-h-[48px] flex-1 rounded-[6px] border border-white/25 bg-white px-4 text-[15px] text-[var(--ink)] placeholder:text-[var(--muted)]"
                />
                <button
                  type="submit"
                  disabled={joinState === "saving"}
                  className="font-display min-h-[48px] bg-[var(--gold)] px-6 text-[13px] font-bold uppercase tracking-widest text-[var(--purple-black)] disabled:opacity-60"
                >
                  {joinState === "saving" ? "Joining" : "Join"}
                </button>
              </form>
            )}
            {joinState === "error" && (
              <p className="mt-3 text-[14px] font-medium text-[#FFD9D9]" role="alert">
                We could not save your details just now. Please try again.
              </p>
            )}
          </div>
        </section>
      </main>

      {/* 15. Footer */}
      <footer id="footer" className="scroll-mt-16 bg-[var(--purple-black)] text-white">
        <div className={`${wrap} grid gap-10 py-12 md:grid-cols-12`}>
          <div className="md:col-span-5">
            <Logo dark />
            <p className="mt-4 max-w-[42ch] text-[14.5px] leading-relaxed text-white/70">
              The Newsline Newspaper, reporting Niger State from Minna with a watchful eye on power, people and place.
            </p>
            <address className="mt-5 space-y-1.5 text-[14px] not-italic text-white/80">
              <p><a href="mailto:contact@newsline.org.ng" className="hover:text-[var(--gold)]">contact@newsline.org.ng</a></p>
              <p><a href="mailto:newslinenewspaper@yahoo.com" className="hover:text-[var(--gold)]">newslinenewspaper@yahoo.com</a></p>
              <p><a href="tel:+2347034934127" className="hover:text-[var(--gold)]">+2347034934127</a></p>
              <p><a href="https://www.newsline.org.ng" target="_blank" rel="noopener" className="hover:text-[var(--gold)]">www.newsline.org.ng</a></p>
            </address>
          </div>
          <nav className="md:col-span-3" aria-label="Footer sections">
            <h3 className="font-display text-[13px] font-extrabold uppercase tracking-[0.18em] text-[var(--gold)]">Sections</h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 md:grid-cols-1">
              {NAV.slice(0, 10).map(([label, href]) => (
                <li key={label}><a href={href} className="flex min-h-[40px] items-center text-[14.5px] text-white/80 hover:text-white">{label}</a></li>
              ))}
            </ul>
          </nav>
          <nav className="md:col-span-4" aria-label="Company">
            <h3 className="font-display text-[13px] font-extrabold uppercase tracking-[0.18em] text-[var(--gold)]">Company</h3>
            <ul className="mt-3">
              {["About", "Advertise", "Ethics and Corrections", "Contact"].map((label) => (
                <li key={label}><a href="#footer" className="flex min-h-[40px] items-center text-[14.5px] text-white/80 hover:text-white">{label}</a></li>
              ))}
            </ul>
            <p className="font-display mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
              Facebook · X · Instagram · YouTube
            </p>
          </nav>
        </div>
        <div className="border-t border-white/10">
          <div className={`${wrap} flex flex-wrap items-center gap-x-6 gap-y-2 py-4 text-[13px] text-white/60`}>
            <span>© 2026 The Newsline Newspaper, Minna, Niger State.</span>
            <span className="ml-auto flex gap-5">
              <a href="#footer" className="hover:text-white">Privacy</a>
              <a href="#footer" className="hover:text-white">Terms</a>
              <a href="#footer" className="hover:text-white">Ethics</a>
            </span>
          </div>
        </div>
      </footer>

      {/* Mobile slide in menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--purple-black)]/60 pt-[max(0rem,var(--safe-area-inset-top))]" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="slide-in flex min-h-full w-[86%] max-w-[340px] flex-col bg-[var(--purple)] text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
              <Logo dark compact />
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center hover:text-[var(--gold)]">
                <X size={24} aria-hidden="true" />
              </button>
            </div>
            <ul className="flex-1 overflow-y-auto px-3 py-3">
              {NAV.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={`font-display flex min-h-[52px] items-center justify-between rounded-[8px] px-3 text-[16px] font-bold uppercase tracking-wide hover:bg-white/10 ${label === "Tauraruwa" ? "text-[var(--gold)]" : "text-white"}`}
                  >
                    {label}<ArrowRight size={16} aria-hidden="true" className="text-white/40" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="border-t border-white/15 p-5">
              <button
                type="button"
                onClick={() => openSearch()}
                className="font-display flex min-h-[48px] w-full items-center justify-center gap-2 bg-[var(--gold)] text-[13px] font-bold uppercase tracking-widest text-[var(--purple-black)]"
              >
                <Search size={16} aria-hidden="true" /> Search headlines
              </button>
              <p className="mt-3 text-center text-[12px] text-white/60">Wednesday, December 30, 2026 · Minna 34°C</p>
            </div>
          </div>
          <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="absolute inset-y-0 right-0 w-[14%]" />
        </div>
      )}

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--purple-black)]/70 px-4 pb-8 pt-[max(1rem,var(--safe-area-inset-top))]" role="dialog" aria-modal="true" aria-label="Search headlines">
          <div className="flex min-h-full items-start justify-center sm:items-center">
            <div className="pop-in w-full max-w-[680px] rounded-[12px] bg-white p-5 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-[20px] font-extrabold uppercase tracking-wide text-[var(--purple)]">Search Newsline</h2>
                <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search" className="flex h-11 w-11 items-center justify-center text-[var(--purple)]">
                  <X size={24} aria-hidden="true" />
                </button>
              </div>
              <label className="sr-only" htmlFor="site-search">Search headlines on this page</label>
              <div className="mt-3 flex items-center gap-2 border-2 border-[var(--purple)] px-3">
                <Search size={20} aria-hidden="true" className="shrink-0 text-[var(--purple)]" />
                <input
                  id="site-search"
                  autoFocus
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try Bago, Minna, INEC, Tornadoes"
                  className="min-h-[52px] w-full text-[16px] outline-none placeholder:text-[var(--muted)]"
                />
              </div>
              <p className="mt-3 text-[13px] text-[var(--muted)]" role="status">
                {results.length === 0 ? "No headlines match your search." : `${results.length} matching headline${results.length === 1 ? "" : "s"}`}
              </p>
              <ul className="mt-2 divide-y divide-[var(--line)]">
                {results.map((r) => (
                  <li key={r.title}>
                    <a href={r.href} onClick={() => setSearchOpen(false)} className="block py-3">
                      <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--purple)]">{r.cat}</span>
                      <span className="headline-link block text-[16px] font-semibold leading-snug">{r.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Photo lightbox */}
      {photoOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--purple-black)]/95 px-4 pb-8 pt-[max(1rem,var(--safe-area-inset-top))]" role="dialog" aria-modal="true" aria-label="Photo of the day">
          <div className="flex min-h-full flex-col items-center justify-center">
            <div className="pop-in w-full max-w-[1080px]">
              <div className="mb-3 flex items-center justify-between text-white">
                <span className="font-display text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--gold)]">Photo of the Day</span>
                <button type="button" onClick={() => setPhotoOpen(false)} aria-label="Close photo" className="flex h-11 w-11 items-center justify-center hover:text-[var(--gold)]">
                  <X size={26} aria-hidden="true" />
                </button>
              </div>
              <img
                src={gateImg}
                alt="Aerial view of the Minna city gate in Niger State"
                className="max-h-[calc(100dvh-var(--safe-area-inset-top)-10rem)] w-full rounded-[10px] object-cover"
              />
              <p className="mt-3 text-[15px] text-white">Morning traffic at the Minna city gate, Niger State.</p>
              <p className="text-[13px] text-white/65">Photo: Newsline · December 30, 2026</p>
            </div>
          </div>
        </div>
      )}

      {/* E-Paper overlay */}
      {epaperOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--purple-black)]/70 px-4 pb-8 pt-[max(1rem,var(--safe-area-inset-top))]" role="dialog" aria-modal="true" aria-label="Today's E-Paper">
          <div className="flex min-h-full items-center justify-center">
            <div className="pop-in w-full max-w-[560px] bg-white p-6 shadow-2xl sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b-4 border-double border-[var(--purple)] pb-4">
                <Logo compact />
                <button type="button" onClick={() => setEpaperOpen(false)} aria-label="Close E-Paper" className="flex h-11 w-11 shrink-0 items-center justify-center text-[var(--purple)]">
                  <X size={24} aria-hidden="true" />
                </button>
              </div>
              <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Wednesday, December 30, 2026 · Minna</p>
              <img src={heroImg} alt="Governor Mohammed Umaru Bago of Niger State" className="mt-4 aspect-[16/9] w-full rounded-[6px] object-cover" />
              <h2 className="font-display mt-4 text-[26px] font-extrabold leading-tight">
                Bago pledges Rijau-Kontagora road completion in 2027, N100m for flood victims
              </h2>
              <ul className="mt-4 space-y-2 border-t border-[var(--line)] pt-4 text-[15px] font-medium">
                <li>42 killed, 71 injured as overloaded truck crashes in Niger</li>
                <li>INEC trains 667 supervisory officers ahead of 2027 elections</li>
                <li>Sporting Lagos stun Ranchers Bees 3-2 in Minna thriller</li>
              </ul>
              <p className="mt-5 text-[13px] text-[var(--muted)]">Front page preview from the homepage prototype.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
