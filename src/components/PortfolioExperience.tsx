"use client";

import { useEffect, useState } from "react";
import { SITE_CONTENT, type Locale, type WorkCase } from "@/content/portfolio";
import { assetUrl } from "@/lib/assetUrl";
import { CaseDrawer } from "./CaseDrawer";
import { HeroSplineScene } from "./HeroSplineScene";
import { ScrollProjectStack } from "./ScrollProjectStack";

const CONTACT_EMAIL = "umutpulat46@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/kenan-umut-pulat-984869361";
const GITHUB_URL = "https://github.com/umutpulat46-ui";
const LOCALES: Locale[] = ["en", "de", "es", "tr"];

type SectionId = "work" | "process" | "background" | "contact";

function isValidLocale(val: string | null): val is Locale {
  return val === "en" || val === "de" || val === "es" || val === "tr";
}

function ArrowUpRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 11.5L11.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.5 4.5H11.5V10.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DownloadIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 2.5V10.5M8 10.5L5 7.5M8 10.5L11 7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M3 13H13" strokeLinecap="round" />
    </svg>
  );
}

export function PortfolioExperience() {
  const [locale, setLocale] = useState<Locale>("en");
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCase, setActiveCase] = useState<WorkCase | null>(null);
  const [drawerScreenIdx, setDrawerScreenIdx] = useState(0);
  const [activeSection, setActiveSection] = useState<SectionId | "">("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("lang");
    if (isValidLocale(q)) {
      setLocale(q);
      return;
    }
    const saved = window.localStorage.getItem("kup_lang");
    if (isValidLocale(saved)) {
      setLocale(saved);
    }
  }, []);

  useEffect(() => {
    const current = SITE_CONTENT[locale];
    document.documentElement.lang = locale;
    document.title = current.meta.title;
  }, [locale]);

  useEffect(() => {
    const ids: SectionId[] = ["work", "process", "background", "contact"];

    const onScroll = () => {
      if (window.scrollY < 220) {
        setActiveSection("");
        return;
      }

      const probe = window.scrollY + window.innerHeight * 0.34;
      let current: SectionId | "" = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const switchLocale = (next: Locale) => {
    setLocale(next);
    if (activeCase) {
      const updated = SITE_CONTENT[next].work.cases.find(
        (c) => c.id === activeCase.id
      );
      if (updated) setActiveCase(updated);
    }
    try {
      window.localStorage.setItem("kup_lang", next);
      const url = new URL(window.location.href);
      url.searchParams.set("lang", next);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore storage errors
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const t = SITE_CONTENT[locale];

  const navItems: Array<{ id: SectionId; label: string }> = [
    { id: "work", label: t.nav.work },
    { id: "process", label: t.nav.process },
    { id: "background", label: t.nav.experience },
    { id: "contact", label: t.nav.contact },
  ];

  const directMailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    t.contact.intents[0]?.subject ?? "Inquiry — Kenan Umut Pulat"
  )}`;

  return (
    <div id="top" className="min-h-screen bg-[#F7F6F2] text-[#161615]">
      {/* Sticky editorial navigation bar */}
      <header className="no-print sticky top-0 z-40 border-b border-[#E2DFD7] bg-[#F7F6F2]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            className="text-[15px] font-semibold tracking-[-0.02em] text-[#161615]"
          >
            Kenan Umut Pulat
          </a>

          <nav
            aria-label="Navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`text-[13.5px] transition-colors ${
                    isActive
                      ? "font-semibold text-[#161615]"
                      : "text-[#52504C] hover:text-[#161615]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={assetUrl(t.cvHref)}
              download
              className="hidden items-center gap-1.5 rounded-md border border-[#DFDCD4] bg-white px-3 py-1.5 text-[12.5px] font-medium text-[#52504C] transition-colors hover:border-[#161615] hover:text-[#161615] sm:inline-flex"
            >
              <DownloadIcon className="h-3.5 w-3.5" />
              <span>{t.nav.cvButton}</span>
            </a>

            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-md border border-[#DFDCD4] bg-white p-0.5 text-xs"
            >
              {LOCALES.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => switchLocale(loc)}
                  aria-pressed={locale === loc}
                  className={`rounded-sm px-2 py-1 font-mono text-[11px] font-medium uppercase transition-colors ${
                    locale === loc
                      ? "bg-[#161615] text-[#F7F6F2]"
                      : "text-[#6E6C66] hover:text-[#161615]"
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>

            <a
              href="#contact"
              className="hidden rounded-md bg-[#161615] px-3.5 py-1.5 text-[13px] font-medium text-[#F7F6F2] transition-colors hover:bg-[#2E2D2A] sm:inline-flex"
            >
              {t.nav.talkCta}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DFDCD4] bg-white text-[#161615] lg:hidden"
            >
              <svg
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-4 w-4"
              >
                {menuOpen ? (
                  <path d="M4 4L14 14M14 4L4 14" strokeLinecap="round" />
                ) : (
                  <path d="M3 5.5H15M3 9H15M3 12.5H15" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-[#E2DFD7] bg-[#F7F6F2] px-5 py-4 lg:hidden">
            <nav className="flex flex-col gap-3 text-[15px] font-medium text-[#161615]">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="py-1 text-[#52504C] hover:text-[#161615]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={assetUrl(t.cvHref)}
                download
                onClick={() => setMenuOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-md border border-[#CFCBC0] bg-white py-2 text-sm font-medium text-[#161615]"
              >
                <DownloadIcon className="h-4 w-4" />
                <span>{t.hero.cvDownloadCta}</span>
              </a>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* HERO */}
        <section className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-8 sm:pt-16 lg:pb-16 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#827F78]">
                  {t.hero.locationLine}
                </p>
                <a
                  href={t.hero.activeBuild.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#DFDCD4] bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#161615] transition-colors hover:border-[#161615]"
                >
                  <span className="text-[#827F78]">{t.hero.activeBuild.label}:</span>
                  <span className="font-medium">{t.hero.activeBuild.name} ↗</span>
                </a>
              </div>

              <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#161615] sm:text-5xl lg:text-[3.2rem]">
                {t.hero.headline}{" "}
                <span className="font-serif font-normal italic tracking-[-0.015em] text-[#52504C]">
                  {t.hero.headlineAccent}
                </span>
              </h1>

              <p className="mt-6 max-w-[58ch] text-[16px] leading-[1.72] text-[#52504C] sm:text-[16.5px]">
                {t.hero.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#161615] px-5 py-3 text-[14px] font-medium text-[#F7F6F2] transition-colors hover:bg-[#2E2D2A]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-md border border-[#CFCBC0] bg-white px-5 py-3 text-[14px] font-medium text-[#161615] transition-colors hover:border-[#161615]"
                >
                  <span>{t.hero.secondaryCta}</span>
                </a>
                <a
                  href={assetUrl(t.cvHref)}
                  download
                  className="editorial-link ml-1 inline-flex items-center gap-1.5 px-2 py-2 text-[13.5px] font-medium text-[#52504C] hover:text-[#161615]"
                >
                  <DownloadIcon className="h-4 w-4" />
                  <span>{t.hero.cvDownloadCta}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroSplineScene locale={locale} />
            </div>
          </div>

          {/* Hairline-bordered metrics ledger */}
          <div className="mt-14 grid grid-cols-1 gap-6 border-y border-[#E2DFD7] py-6 sm:grid-cols-3">
            {t.hero.stats.map((st, idx) => (
              <div
                key={st.label}
                className="sm:border-l sm:border-[#E2DFD7] sm:pl-6 sm:first:border-l-0 sm:first:pl-0"
              >
                <p className="font-mono text-[11px] text-[#827F78]">
                  0{idx + 1}
                </p>
                <p className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-[#161615]">
                  {st.number}
                </p>
                <p className="mt-1 text-[13.5px] leading-snug text-[#52504C]">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* WORK */}
        <section
          id="work"
          className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 sm:px-8 lg:py-20"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#827F78]">
                {t.work.kicker}
              </p>
              <h2 className="mt-2 text-2xl font-semibold leading-[1.15] tracking-[-0.025em] text-[#161615] sm:text-3xl">
                {t.work.heading}
              </h2>
            </div>
            <p className="max-w-md text-[14.5px] leading-relaxed text-[#52504C]">
              {t.work.sub}
            </p>
          </div>

          <ScrollProjectStack
            cases={t.work.cases}
            inspectCta={t.work.inspectCta}
            screensCountLabel={t.work.screensCountLabel}
            onOpenCase={(item, screenIdx = 0) => {
              setDrawerScreenIdx(screenIdx);
              setActiveCase(item);
            }}
          />

          {/* Open-Source Highlight */}
          <div className="mt-12 rounded-md border border-[#E2DFD7] bg-white p-6 sm:p-8">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="rounded-sm border border-[#DFDCD4] bg-[#F7F6F2] px-2.5 py-0.5 font-mono font-medium text-[#161615]">
                    {t.work.openSource.badge}
                  </span>
                  <span className="font-mono text-[#827F78]">
                    {t.work.openSource.repoName}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#161615]">
                  {t.work.openSource.title}
                </h3>

                <p className="mt-2.5 max-w-2xl text-[14.5px] leading-[1.7] text-[#52504C]">
                  {t.work.openSource.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {t.work.openSource.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border border-[#E2DFD7] bg-[#F7F6F2] px-2.5 py-1 font-mono text-[11px] text-[#52504C]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex lg:col-span-4 lg:justify-end">
                <a
                  href={t.work.openSource.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#CFCBC0] bg-[#F7F6F2] px-4 py-2.5 text-[13px] font-medium text-[#161615] transition-colors hover:border-[#161615] hover:bg-[#161615] hover:text-[#F7F6F2]"
                >
                  <span>{t.work.openSource.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* WORKING SETUP */}
        <section
          id="process"
          className="scroll-mt-20 border-y border-[#E2DFD7] bg-[#EFECE6]/60 py-16 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="mx-auto w-full max-w-[340px] lg:col-span-4 lg:max-w-none">
                <div className="rounded-md border border-[#DDD9CE] bg-white p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetUrl("/kenan-portrait-v2.jpg")}
                    alt="Kenan Umut Pulat"
                    width={900}
                    height={1200}
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded-sm object-cover object-[center_20%]"
                  />
                </div>
                <div className="mt-3 px-0.5">
                  <p className="text-[14px] font-semibold text-[#161615]">
                    Kenan Umut Pulat
                  </p>
                  <p className="text-[13px] text-[#52504C]">
                    {t.hero.portraitRole} · {t.hero.portraitLocation}
                  </p>
                  <p className="mt-1 text-[12.5px] leading-snug text-[#6E6C66]">
                    {t.process.portraitCaption}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#827F78]">
                  {t.process.kicker}
                </p>
                <h2 className="mt-2.5 text-2xl font-semibold leading-[1.2] tracking-[-0.025em] text-[#161615] sm:text-3xl">
                  {t.process.heading}
                </h2>
                <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.7] text-[#52504C]">
                  {t.process.sub}
                </p>

                <div className="mt-10 divide-y divide-[#DFDCD3] border-y border-[#DFDCD3]">
                  {t.process.points.map((pt) => (
                    <div
                      key={pt.num}
                      className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                    >
                      <span className="font-mono text-xs font-medium text-[#827F78] sm:col-span-1 sm:pt-1">
                        {pt.num}
                      </span>
                      <div className="sm:col-span-11">
                        <h3 className="text-[1.05rem] font-semibold text-[#161615]">
                          {pt.title}
                        </h3>
                        <p className="mt-1.5 text-[14.5px] leading-[1.68] text-[#52504C]">
                          {pt.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BACKGROUND & CAPABILITIES */}
        <section
          id="background"
          className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 lg:py-24"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[#161615] sm:text-[1.85rem]">
                {t.background.experienceHeading}
              </h2>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#52504C]">
                {t.background.experienceSub}
              </p>

              <div className="mt-8 divide-y divide-[#E2DFD7] border-t border-[#E2DFD7]">
                {t.background.entries.map((entry) => (
                  <div key={entry.company} className="py-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold text-[#161615]">
                        {entry.role}
                      </h3>
                      <span className="font-mono text-xs text-[#827F78]">
                        {entry.period}
                      </span>
                    </div>

                    <p className="mt-1 text-[14px] font-medium text-[#52504C]">
                      {entry.company}{" "}
                      <span className="font-normal text-[#827F78]">
                        · {entry.meta}
                      </span>
                    </p>

                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#52504C]">
                      {entry.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {entry.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[#161615]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#827F78]"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="py-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#827F78]">
                      {t.background.educationLabel}
                    </span>
                    <span className="font-mono text-xs text-[#52504C]">
                      {t.background.education.status}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-[#161615]">
                    {t.background.education.degree}
                  </h3>
                  <p className="mt-1 text-[14.5px] font-medium text-[#52504C]">
                    {t.background.education.school}
                  </p>
                  <p className="text-[13.5px] text-[#6E6C66]">
                    {t.background.education.department}
                  </p>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#52504C]">
                    {t.background.education.details}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-md border border-[#E2DFD7] bg-white p-6 sm:p-7 lg:sticky lg:top-24">
                <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#161615]">
                  {t.background.craftHeading}
                </h2>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#52504C]">
                  {t.background.craftSub}
                </p>

                <div className="mt-5 divide-y divide-[#E2DFD7]">
                  {t.background.tracks.map((track) => (
                    <div key={track.title} className="py-4 first:pt-2 last:pb-1">
                      <h3 className="text-[15px] font-semibold text-[#161615]">
                        {track.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#52504C]">
                        {track.description}
                      </p>
                      <p className="mt-2 font-mono text-[11.5px] leading-relaxed text-[#6E6C66]">
                        {track.tools}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="scroll-mt-20 border-t border-[#E2DFD7] bg-[#EFECE6]/45 py-16 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#827F78]">
                {t.contact.kicker}
              </p>
              <h2 className="mt-2 text-3xl font-semibold leading-[1.14] tracking-[-0.025em] text-[#161615] sm:text-4xl">
                {t.contact.heading}
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#52504C]">
                {t.contact.timezoneNote}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={directMailHref}
                  className="break-all text-xl font-medium text-[#161615] underline decoration-[#CFCBC0] underline-offset-4 transition-colors hover:decoration-[#161615] sm:text-2xl"
                >
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="no-print rounded-md border border-[#CFCBC0] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#161615] transition-colors hover:border-[#161615]"
                >
                  {copied ? `✓ ${t.contact.copiedEmail}` : t.contact.copyEmail}
                </button>
              </div>

              <div className="no-print mt-8 flex flex-wrap items-center gap-6 text-[14.5px] font-medium text-[#161615]">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#6E6C66]" />
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#6E6C66]" />
                </a>
                <a
                  href={assetUrl(t.cvHref)}
                  download
                  className="editorial-link text-[#52504C] hover:text-[#161615]"
                >
                  <DownloadIcon className="h-3.5 w-3.5" />
                  <span>{t.contact.downloadCv}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <CaseDrawer
        activeCase={activeCase}
        initialScreenIndex={drawerScreenIdx}
        allCases={t.work.cases}
        prevLabel={t.work.drawerPrev}
        nextLabel={t.work.drawerNext}
        closeLabel={t.work.drawerClose}
        discussCta={t.work.drawerDiscussCta}
        galleryTitle={t.work.drawerGalleryTitle}
        onSelectCase={(next) => {
          setDrawerScreenIdx(0);
          setActiveCase(next);
        }}
        onClose={() => setActiveCase(null)}
      />

      <footer className="no-print border-t border-[#E2DFD7] bg-[#F7F6F2]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 py-6 text-[13px] text-[#52504C] sm:flex-row sm:items-center sm:px-8">
          <p>{t.footer.rights}</p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 font-mono text-xs">
              {LOCALES.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => switchLocale(loc)}
                  className={`uppercase transition-colors ${
                    locale === loc
                      ? "font-semibold text-[#161615] underline underline-offset-4"
                      : "text-[#827F78] hover:text-[#161615]"
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
            <a
              href="#top"
              className="font-mono text-xs font-medium text-[#161615] hover:underline"
            >
              {t.footer.top} ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
