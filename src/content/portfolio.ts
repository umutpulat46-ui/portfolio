export type Locale = "en" | "de" | "es" | "tr";

export interface ProjectScreen {
  src: string;
  caption: string;
}

export interface WorkCase {
  id: "rpmscore" | "ravion" | "foodactor" | "kfg" | "sunbeam";
  num: string;
  client: string;
  year: string;
  title: string;
  metricBadge: string;
  liveUrl?: string;
  liveLabel?: string;
  description: string;
  detail: string;
  stackLine: string;
  screens: ProjectScreen[];
  problemTitle: string;
  problemBody: string;
  stepsTitle: string;
  architectureSteps: string[];
  outcomes: Array<{
    value: string;
    label: string;
  }>;
}

export interface OpenSourceHighlight {
  badge: string;
  title: string;
  repoName: string;
  repoUrl: string;
  ctaLabel: string;
  description: string;
  stack: string[];
}

export interface ExperienceEntry {
  role: string;
  company: string;
  meta: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface CraftTrack {
  title: string;
  description: string;
  tools: string;
}

export interface TrustPoint {
  num: string;
  title: string;
  body: string;
}

export interface ContactIntent {
  id: string;
  label: string;
  subject: string;
  bodyPrompt: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  cvHref: string;
  nav: {
    work: string;
    process: string;
    experience: string;
    contact: string;
    cvButton: string;
    talkCta: string;
  };
  hero: {
    locationLine: string;
    activeBuild: {
      label: string;
      name: string;
      url: string;
    };
    headline: string;
    headlineAccent: string;
    bio: string;
    primaryCta: string;
    secondaryCta: string;
    cvDownloadCta: string;
    portraitRole: string;
    portraitLocation: string;
    stats: Array<{
      number: string;
      label: string;
    }>;
  };
  work: {
    kicker: string;
    heading: string;
    sub: string;
    inspectCta: string;
    screensCountLabel: string;
    drawerPrev: string;
    drawerNext: string;
    drawerClose: string;
    drawerDiscussCta: string;
    drawerGalleryTitle: string;
    cases: WorkCase[];
    openSource: OpenSourceHighlight;
  };
  process: {
    kicker: string;
    heading: string;
    sub: string;
    portraitCaption: string;
    points: TrustPoint[];
  };
  background: {
    experienceHeading: string;
    experienceSub: string;
    entries: ExperienceEntry[];
    educationLabel: string;
    education: {
      degree: string;
      school: string;
      department: string;
      status: string;
      details: string;
    };
    craftHeading: string;
    craftSub: string;
    tracks: CraftTrack[];
  };
  contact: {
    kicker: string;
    heading: string;
    sub: string;
    intentTitle: string;
    intents: ContactIntent[];
    sendEmail: string;
    copyEmail: string;
    copiedEmail: string;
    downloadCv: string;
    timezoneNote: string;
  };
  footer: {
    rights: string;
    top: string;
  };
}

export const SITE_CONTENT: Record<Locale, SiteContent> = {
  en: {
    meta: {
      title: "Kenan Umut Pulat — Web Designer & Website Manager",
      description:
        "Next.js web platforms, 600+ page programmatic SEO architectures, interactive 3D interfaces, and active development of rpmscore.com. Based in Antalya, Türkiye.",
    },
    cvHref: "/Kenan-Umut-Pulat-CV-EN.pdf",
    nav: {
      work: "Work",
      process: "Working Setup",
      experience: "Background",
      contact: "Contact",
      cvButton: "CV (PDF)",
      talkCta: "Get in touch",
    },
    hero: {
      locationLine: "Web Designer & Website Manager · Antalya, Türkiye (UTC+3)",
      activeBuild: {
        label: "Active build",
        name: "rpmscore.com",
        url: "https://rpmscore.com",
      },
      headline: "Web platforms, programmatic SEO systems,",
      headlineAccent: "and interactive 3D interfaces.",
      bio: "Currently building rpmscore.com while delivering Next.js web applications, 600+ page programmatic SEO architectures, and Three.js interfaces. I work comfortably both independently end-to-end and embedded inside product or agency teams across European and US time zones.",
      primaryCta: "Get in touch",
      secondaryCta: "Explore projects",
      cvDownloadCta: "Download CV (PDF)",
      portraitRole: "Web Designer & Website Manager",
      portraitLocation: "Antalya, TR",
      stats: [
        { number: "rpmscore.com", label: "Active U.S. automotive platform in development" },
        { number: "600+", label: "Programmatic SEO pages shipped" },
        { number: "100+", label: "Industry templates & B2B landing pages" },
      ],
    },
    work: {
      kicker: "Selected Production Work",
      heading: "Web applications, SEO platforms, and B2B builds.",
      sub: "Live products, US B2B platforms, and open-source software. Browse screens directly on each row or open the technical breakdown.",
      inspectCta: "View breakdown",
      screensCountLabel: "screens",
      drawerPrev: "Prev Project",
      drawerNext: "Next Project",
      drawerClose: "Close",
      drawerDiscussCta: "Discuss a project",
      drawerGalleryTitle: "Project Captures (Click any screen to enlarge)",
      cases: [
        {
          id: "rpmscore",
          num: "01",
          client: "RPM Score · Active Development",
          year: "2026",
          title: "RPM Score (rpmscore.com) — U.S. Automotive Research & Comparison Platform",
          metricBadge: "Active Build · Live",
          liveUrl: "https://rpmscore.com",
          liveLabel: "Visit rpmscore.com",
          description:
            "A U.S. automotive research, 100-point ownership scoring, and comparison platform covering 12 vehicle dossiers across sedans, SUVs, trucks, EVs, and sports cars.",
          detail:
            "Currently under active development with Next.js 15 App Router, TypeScript, Vercel Blob CMS, 11 static comparison pages, a 3-car comparison tool, 8 buyer guides, and a live U.S. DOT NHTSA safety recall lookup API.",
          stackLine: "Next.js 15 · TypeScript · Vercel Blob · NHTSA Recall API · JSON-LD SEO",
          screens: [
            {
              src: "/projects/rpmscore-1.jpg",
              caption: "Homepage showroom stage, segment filters, and U.S. vehicle explorer",
            },
            {
              src: "/projects/rpmscore-2.jpg",
              caption: "3-car side-by-side comparison engine with category winners (/compare)",
            },
            {
              src: "/projects/rpmscore-3.jpg",
              caption: "Vehicle dossier with trim breakdowns, ownership scores, and safety recalls",
            },
          ],
          problemTitle: "Scope & Architecture",
          problemBody:
            "Built to organize U.S. vehicle specs, trims, ownership scoring, safety recalls, and side-by-side comparisons into a fast, crawlable Next.js architecture with structured JSON-LD data.",
          stepsTitle: "What Was Built",
          architectureSteps: [
            "Structured 12 U.S. vehicle dossiers (/vehicles/[slug]) with trim breakdowns, 100-point ownership scores, and Car + FAQPage + BreadcrumbList JSON-LD.",
            "Built a 3-car side-by-side comparison engine (/compare and 11 static matchup routes) with difference highlighting, monthly budget matcher, and saved garage.",
            "Integrated live U.S. DOT NHTSA safety recall lookup (/api/nhtsa/recalls), universal search, and 8 programmatic 2026 U.S. buyer guides.",
            "Implemented a Vercel Blob backed CMS layer, referral attribution gateway, and compliance disclosures deployed live on rpmscore.com.",
          ],
          outcomes: [
            { value: "rpmscore.com", label: "Active live platform" },
            { value: "12 Dossiers", label: "11 static comparisons & 8 guides" },
            { value: "NHTSA API", label: "Live U.S. DOT recall lookup" },
          ],
        },
        {
          id: "ravion",
          num: "02",
          client: "Ravion Digital Media LLC · US",
          year: "2026",
          title: "Ravion Digital Media — Agency Platform & 100+ Template Store",
          metricBadge: "Agency & Store",
          description:
            "Web platform, fixed-price package funnel, and searchable Web Template Store built over six months for my own US digital media agency.",
          detail:
            "Delivered 100+ responsive templates spanning healthcare, clinical nutrition, commercial real estate, and solar, paired with cart checkout and direct WhatsApp lead routing.",
          stackLine: "Next.js · Tailwind CSS · 100+ Templates · Store Cart · Nginx VPS",
          screens: [
            {
              src: "/projects/ravion-hero.jpg",
              caption: "Agency landing page and service overview",
            },
            {
              src: "/projects/ravion-2.jpg",
              caption: "Searchable Web Template Store with industry filtering",
            },
            {
              src: "/projects/ravion-3.jpg",
              caption: "Commercial real estate, AgriSolar, and land investment templates",
            },
            {
              src: "/projects/ravion-4.jpg",
              caption: "Clinical dietitian, sports nutrition, and healthcare practice templates",
            },
          ],
          problemTitle: "Project Scope",
          problemBody:
            "The agency needed a single platform supporting both fixed-price custom build inquiries and a self-serve template catalog covering dozens of local service industries.",
          stepsTitle: "What Was Built",
          architectureSteps: [
            "Built the main agency website with service tiers, transparent package comparison, and direct WhatsApp onboarding.",
            "Developed the searchable Web Template Store with industry filtering and slide-out cart checkout.",
            "Produced 100+ responsive templates across healthcare/dietitian clinics, real estate, hospitality, and solar.",
            "Backed the platform with 600+ Hub & Spoke programmatic SEO pages and Linux VPS / Nginx deployment.",
          ],
          outcomes: [
            { value: "100+", label: "Shipped industry templates" },
            { value: "600+", label: "Programmatic SEO pages" },
            { value: "6 Months", label: "Full platform delivery" },
          ],
        },
        {
          id: "foodactor",
          num: "03",
          client: "Foodactor · Live Web Product",
          year: "2026",
          title: "Foodactor — Global & Mediterranean Recipe Platform",
          metricBadge: "Next.js 16 & Supabase",
          liveUrl: "https://foodactor-com.vercel.app",
          liveLabel: "Open Live Site",
          description:
            "Full-stack recipe web application bringing together Turkish, French, Spanish, and Mediterranean recipes with instant ingredient search and category filtering.",
          detail:
            "Built with Next.js 16, React 19, TypeScript, and Supabase, backed by automated Node.js translation and recipe-audit pipelines deployed on Vercel.",
          stackLine: "Next.js 16 · TypeScript · Supabase · Tailwind CSS v4 · Vercel",
          screens: [
            {
              src: "/projects/foodactor-1.jpg",
              caption: "Homepage — Ingredient search bar and editorial grid",
            },
            {
              src: "/projects/foodactor-2.jpg",
              caption: "Category filter tabs and Mediterranean collection",
            },
            {
              src: "/projects/foodactor-3.jpg",
              caption: "Recipe cards with prep time, difficulty, and dietary tags",
            },
          ],
          problemTitle: "Project Scope",
          problemBody:
            "Designed as a fast, structured culinary index where users filter directly by ingredient, prep duration, difficulty, and saved collections.",
          stepsTitle: "What Was Built",
          architectureSteps: [
            "Built the frontend and query layer with Next.js 16 App Router, TypeScript, and Supabase.",
            "Designed high-contrast editorial recipe cards with instant category and ingredient filtering.",
            "Created automated Node.js translation and content-audit scripts to keep multilingual recipe data consistent.",
            "Deployed on Vercel with Content-Security-Policy (CSP) headers and PWA manifest support.",
          ],
          outcomes: [
            { value: "Live App", label: "foodactor-com.vercel.app" },
            { value: "Supabase", label: "Structured recipe database" },
            { value: "Next.js 16", label: "TypeScript & Tailwind v4" },
          ],
        },
        {
          id: "kfg",
          num: "04",
          client: "Kinetic Fuel Group · US",
          year: "2026",
          title: "Kinetic Fuel Group — Enterprise Bulk Diesel & Fleet Logistics",
          metricBadge: "Enterprise B2B",
          description:
            "Corporate B2B web platform for a wholesale diesel brokerage and tanker logistics operator serving commercial fleets in the US Midwest.",
          detail:
            "Structured around four sections—Home, Strategic Brokerage, Fleet Logistics, and Legal & Compliance—with index-based pricing breakdowns and contract RFQ forms.",
          stackLine: "Enterprise B2B UI · Multi-Page Architecture · Contract RFQ Funnel",
          screens: [
            {
              src: "/projects/kfg-1.jpg",
              caption: "Hero — Bulk diesel procurement and contract pricing CTA",
            },
            {
              src: "/projects/kfg-2.jpg",
              caption: "Wholesale acquisition terms and volatility protection overview",
            },
            {
              src: "/projects/kfg-3.jpg",
              caption: "Strategic brokerage and index-based terminal pricing",
            },
            {
              src: "/projects/kfg-4.jpg",
              caption: "Operational fleet audit section and corporate navigation footer",
            },
          ],
          problemTitle: "Project Scope",
          problemBody:
            "Fleet operators evaluating bulk fuel suppliers look for transparent wholesale terms, terminal pricing logic, compliance documentation, and a direct contract request workflow.",
          stepsTitle: "What Was Built",
          architectureSteps: [
            "Built a dark industrial visual hierarchy tailored for commercial logistics procurement.",
            "Structured four core sections: Home, Strategic Brokerage, Fleet Logistics, and Legal & Compliance.",
            "Organized complex procurement topics (terminal pricing, volatility insulation, invoice audits) into clear blocks.",
            "Connected key entry points directly to contract pricing inquiries.",
          ],
          outcomes: [
            { value: "US Midwest", label: "Commercial fleet focus" },
            { value: "4 Sections", label: "Brokerage, logistics & legal" },
            { value: "Direct RFQ", label: "Contract pricing flow" },
          ],
        },
        {
          id: "sunbeam",
          num: "05",
          client: "US Clean Energy Client · WI & VA",
          year: "2026",
          title: "Precision Solar Architecture — Web & 275+ Page SEO Platform",
          metricBadge: "Clean Energy & SEO",
          description:
            "Web architecture and programmatic SEO foundation built for a solar infrastructure platform serving residential estates and commercial facilities in Wisconsin and Virginia.",
          detail:
            "Combined architectural layouts and a 3-phase engineering breakdown with 275+ Hub & Spoke SEO pages and a zip-code triggered AI qualification flow.",
          stackLine: "Responsive Frontend · 275+ Programmatic SEO Pages · AI Lead Routing",
          screens: [
            {
              src: "/projects/sunbeam-1.jpg",
              caption: "Hero — Precision solar offset architecture",
            },
            {
              src: "/projects/sunbeam-2.jpg",
              caption: "Methodology — Aerial array mapping and utility data modeling",
            },
            {
              src: "/projects/sunbeam-3.jpg",
              caption: "Segmented entry paths for residential estates and commercial sites",
            },
            {
              src: "/projects/sunbeam-4.jpg",
              caption: "3-phase engineering process: extraction, architecture, deployment",
            },
          ],
          problemTitle: "Project Scope",
          problemBody:
            "The client needed both a refined frontend separating residential and commercial inquiries and a scalable regional SEO structure feeding qualified leads to an AI assistant.",
          stepsTitle: "What Was Built",
          architectureSteps: [
            "Designed responsive pages separating residential property assessments from commercial facility consultations.",
            "Structured the 3-phase methodology presentation covering utility kW/h data extraction, satellite mapping, and deployment.",
            "Engineered 275+ dynamic programmatic SEO pages on a Hub & Spoke architecture.",
            "Implemented a zip-code triggered lead intake flow connected to an AI conversational assistant.",
          ],
          outcomes: [
            { value: "275+ Pages", label: "Programmatic SEO rollout" },
            { value: "2 Segments", label: "Residential & commercial" },
            { value: "AI Routing", label: "Zip-code intake flow" },
          ],
        },
      ],
      openSource: {
        badge: "Open Source · GitHub",
        title: "Maritime Safety Tracker — Vessel GPS & SOS Mobile App",
        repoName: "umutpulat46-ui/maritime-safety-tracker",
        repoUrl: "https://github.com/umutpulat46-ui/maritime-safety-tracker",
        ctaLabel: "View on GitHub",
        description:
          "Flutter mobile application for small vessels combining continuous background GPS logging (workmanager + geolocator), battery telemetry, offline-first SQLite storage (sqflite), and an instant manual SOS trigger.",
        stack: ["Flutter", "Dart", "Geolocator GPS", "Workmanager", "SQLite (sqflite)"],
      },
    },
    process: {
      kicker: "Working Setup",
      heading: "Independent ownership and smooth team collaboration.",
      sub: "I have worked both solo—taking products from interface design through production deployment—and embedded inside remote teams alongside founders, designers, and backend engineers.",
      portraitCaption: "Working across European and US Eastern hours from Antalya.",
      points: [
        {
          num: "01",
          title: "Solo delivery or integrated team workflows",
          body: "Comfortable owning an entire web or SEO build independently, or plugging into an existing team's Git workflow, shared task board, and asynchronous review cycles.",
        },
        {
          num: "02",
          title: "Active full-stack & 3D frontend work",
          body: "Currently developing rpmscore.com alongside interactive Three.js / WebGL scenes, Next.js App Router platforms, and Supabase-backed web tools.",
        },
        {
          num: "03",
          title: "Programmatic SEO & server deployment",
          body: "Beyond frontend screens, I handle large-scale Hub & Spoke page generation (275–600+ pages), Vercel deploys, Linux VPS / Nginx configuration, and CRM/WhatsApp lead hooks.",
        },
      ],
    },
    background: {
      experienceHeading: "Experience & Education",
      experienceSub:
        "Active product engineering, US B2B agency delivery, independent builds, and formal web study.",
      entries: [
        {
          role: "Founder & Developer",
          company: "RPM Score (rpmscore.com)",
          meta: "Active Development · U.S. Market",
          period: "2026 – Present",
          summary:
            "Building and maintaining a 12-vehicle U.S. automotive research, 3-car comparison, and NHTSA recall lookup platform on Next.js 15 and Vercel.",
          highlights: [
            "12 U.S. vehicle dossiers, 11 comparison matchups, and 8 programmatic 2026 buyer guides",
            "Live U.S. DOT NHTSA safety recall integration and Vercel Blob CMS management",
            "Structured JSON-LD schema (Car, FAQPage, BreadcrumbList) and compliance architecture",
          ],
        },
        {
          role: "Founder & Web Systems Designer",
          company: "Ravion Digital Media LLC",
          meta: "Own U.S. agency · Closed",
          period: "May – Oct 2026",
          summary:
            "Built the agency's template storefront, delivered B2B client platforms in fuel logistics and solar infrastructure, and scaled 600+ SEO pages.",
          highlights: [
            "600+ dynamic and static pages deployed on a hybrid Hub & Spoke SEO architecture",
            "100+ responsive industry templates and landing pages with interactive UI components",
            "Daily AI-assisted frontend production, VPS/Nginx server blocks, and B2B SOW scoping",
          ],
        },
        {
          role: "Independent Web & Product Developer",
          company: "Freelance & Open-Source Builds",
          meta: "Web & Mobile",
          period: "2025 – Present",
          summary:
            "End-to-end builds for hospitality, local businesses, and independent apps including Foodactor and Maritime Safety Tracker.",
          highlights: [
            "Full-stack recipe web app built with Next.js 16, TypeScript, and Supabase (Foodactor)",
            "Responsive web platforms with WhatsApp API & CRM booking flows for clinics and hospitality",
            "Open-source Flutter & SQLite vessel GPS tracking app on GitHub",
          ],
        },
      ],
      educationLabel: "Education",
      education: {
        degree: "Associate Degree in Web Design and Coding",
        school: "Burdur Mehmet Akif Ersoy University",
        department: "Bucak Emin Gülmez Technical Sciences Vocational School",
        status: "2nd Year · Enrolled",
        details:
          "Focus areas: User Experience (UX) Design, Web Architecture, Applied Programming.",
      },
      craftHeading: "Capabilities & Stack",
      craftSub: "Core areas covered in production projects.",
      tracks: [
        {
          title: "Frontend, 3D & Web Apps",
          description: "Responsive interfaces, interactive 3D WebGL components, and full-stack Next.js builds.",
          tools: "Next.js · TypeScript · React · Three.js / WebGL · Tailwind CSS · Supabase · Figma",
        },
        {
          title: "Programmatic SEO & Content",
          description: "Structured page templates, JSON-LD schema, and internal linking systems at 250–600+ page scale.",
          tools: "Programmatic SEO · Hub & Spoke Architecture · JSON-LD · B2B Funnels",
        },
        {
          title: "AI-Assisted Operations",
          description: "High-speed prototyping, multilingual content pipelines, and repeatable delivery workflows.",
          tools: "Antigravity IDE · Cursor · Automated Node Scripts · B2B Scoping",
        },
        {
          title: "Hosting & Integrations",
          description: "Production server configuration, domain routing, and automated lead delivery.",
          tools: "Vercel · Linux VPS · Nginx · Git/GitHub · WhatsApp API & CRM",
        },
      ],
    },
    contact: {
      kicker: "Contact",
      heading: "Available for remote roles, team collaborations, and web projects.",
      sub: "Reach out directly by email, connect on LinkedIn, or download my PDF resume.",
      intentTitle: "Select a topic",
      intents: [
        {
          id: "role",
          label: "Remote Role / Team Collaboration",
          subject: "Remote Role / Collaboration — Kenan Umut Pulat",
          bodyPrompt: "Hi Umut, we'd like to discuss a remote role or ongoing collaboration.",
        },
        {
          id: "project",
          label: "Website / B2B Platform",
          subject: "Website / Platform Inquiry — Kenan Umut Pulat",
          bodyPrompt: "Hi Umut, we're planning a web project and would like to discuss scope.",
        },
      ],
      sendEmail: "Send email",
      copyEmail: "Copy address",
      copiedEmail: "Copied",
      downloadCv: "Download CV (PDF)",
      timezoneNote: "Based in Antalya, Türkiye (UTC+3) · Available across European and US Eastern hours.",
    },
    footer: {
      rights: "Kenan Umut Pulat — Antalya, Türkiye",
      top: "Back to top",
    },
  },

  de: {
    meta: {
      title: "Kenan Umut Pulat — Web Designer & Website Manager",
      description:
        "Next.js-Webplattformen, Programmatic-SEO-Architekturen mit über 600 Seiten, interaktive 3D-Interfaces und aktive Entwicklung von rpmscore.com. Standort Antalya, Türkei.",
    },
    cvHref: "/Kenan-Umut-Pulat-CV-EN.pdf",
    nav: {
      work: "Projekte",
      process: "Arbeitsweise",
      experience: "Werdegang",
      contact: "Kontakt",
      cvButton: "CV (PDF)",
      talkCta: "Kontakt",
    },
    hero: {
      locationLine: "Web Designer & Website Manager · Antalya, Türkei (UTC+3)",
      activeBuild: {
        label: "Aktives Projekt",
        name: "rpmscore.com",
        url: "https://rpmscore.com",
      },
      headline: "Web-Plattformen, Programmatic SEO",
      headlineAccent: "und interaktive 3D-Interfaces.",
      bio: "Aktuell entwickle ich rpmscore.com und setze Next.js-Webanwendungen, skalierbare Programmatic-SEO-Systeme (600+ Seiten) sowie Three.js-Interfaces um. Ich arbeite sowohl eigenständig End-to-End als auch direkt integriert in Produkt- und Agenturteams.",
      primaryCta: "Kontakt aufnehmen",
      secondaryCta: "Projekte ansehen",
      cvDownloadCta: "Lebenslauf (PDF)",
      portraitRole: "Web Designer & Website Manager",
      portraitLocation: "Antalya, TR",
      stats: [
        { number: "rpmscore.com", label: "Aktive US-Automobilplattform in Entwicklung" },
        { number: "600+", label: "Veröffentlichte Programmatic-SEO-Seiten" },
        { number: "100+", label: "Branchen-Templates & B2B-Landingpages" },
      ],
    },
    work: {
      kicker: "Ausgewählte Projekte",
      heading: "Webanwendungen, SEO-Plattformen und B2B-Systeme.",
      sub: "Laufende Eigenprodukte, US-B2B-Plattformen und Open-Source-Software. Screenshots direkt durchblättern oder Details öffnen.",
      inspectCta: "Details ansehen",
      screensCountLabel: "Screens",
      drawerPrev: "Vorheriges",
      drawerNext: "Nächstes",
      drawerClose: "Schließen",
      drawerDiscussCta: "Projekt anfragen",
      drawerGalleryTitle: "Projekt-Screenshots (Klick zum Vergrößern)",
      cases: [
        {
          id: "rpmscore",
          num: "01",
          client: "RPM Score · Aktive Entwicklung",
          year: "2026",
          title: "RPM Score (rpmscore.com) — US-Automobil- & Vergleichsplattform",
          metricBadge: "Aktiv · Live",
          liveUrl: "https://rpmscore.com",
          liveLabel: "rpmscore.com öffnen",
          description:
            "Eine US-Plattform für Fahrzeuganalysen, 100-Punkte-Bewertungen und Direktvergleiche mit 12 Fahrzeug-Dossiers über Limousinen, SUVs, Pickups, E-Autos und Sportwagen.",
          detail:
            "Wird aktuell aktiv mit Next.js 15 App Router, TypeScript, Vercel Blob CMS, 11 statischen Vergleichsseiten, einem 3-Fahrzeug-Vergleich, 8 Kaufratgebern und Live-Abfrage der US-DOT-NHTSA-Rückrufdatenbank weiterentwickelt.",
          stackLine: "Next.js 15 · TypeScript · Vercel Blob · NHTSA API · JSON-LD SEO",
          screens: [
            {
              src: "/projects/rpmscore-1.jpg",
              caption: "Startseite — Showroom, Segmentfilter und US-Fahrzeugindex",
            },
            {
              src: "/projects/rpmscore-2.jpg",
              caption: "3-Fahrzeug-Vergleichsrechner mit Kategoriesiegern (/compare)",
            },
            {
              src: "/projects/rpmscore-3.jpg",
              caption: "Fahrzeug-Dossier mit Ausstattungslinien, Scores und Rückrufhistorie",
            },
          ],
          problemTitle: "Projektumfang & Architektur",
          problemBody:
            "Strukturierte Aufbereitung von US-Fahrzeugdaten, Ausstattungsvarianten, Sicherheitsrückrufen und Direktvergleichen in einer schnellen, SEO-optimierten Next.js-Architektur mit JSON-LD.",
          stepsTitle: "Umgesetzte Module",
          architectureSteps: [
            "12 strukturierte Fahrzeug-Dossiers (/vehicles/[slug]) inkl. Car-, FAQPage- und BreadcrumbList-JSON-LD aufgebaut.",
            "3-Fahrzeug-Vergleichs-Engine (/compare und 11 statische Vergleichsrouten) mit Differenzfilter und Budget-Matcher entwickelt.",
            "Live-Anbindung der US-Verkehrsbehörde NHTSA (/api/nhtsa/recalls), globale Suche und 8 datengetriebene Kaufratgeber integriert.",
            "CMS-Verwaltung über Vercel Blob sowie rechtliche Compliance-Seiten live auf rpmscore.com ausgerollt.",
          ],
          outcomes: [
            { value: "rpmscore.com", label: "Aktives Live-Produkt" },
            { value: "12 Dossiers", label: "11 Vergleiche & 8 Ratgeber" },
            { value: "NHTSA API", label: "Live-Rückrufabfrage" },
          ],
        },
        {
          id: "ravion",
          num: "02",
          client: "Ravion Digital Media LLC · USA",
          year: "2026",
          title: "Ravion Digital Media — Agentur-Plattform & 100+ Template-Shop",
          metricBadge: "Agentur & Shop",
          description:
            "Hauptplattform, Festpreis-Paketstruktur und durchsuchbarer Template-Shop, in sechs Monaten für meine eigene US-Digitalagentur umgesetzt.",
          detail:
            "Über 100 responsive Templates für Gesundheitswesen, Ernährungsberatung, Gewerbeimmobilien und Solar – kombiniert mit Warenkorb-Checkout und WhatsApp-Lead-Routing.",
          stackLine: "Next.js · Tailwind CSS · 100+ Templates · Shop-Checkout · Nginx VPS",
          screens: [
            {
              src: "/projects/ravion-hero.jpg",
              caption: "Startseite und Leistungsübersicht der Agentur",
            },
            {
              src: "/projects/ravion-2.jpg",
              caption: "Durchsuchbarer Template-Shop mit Branchenfiltern",
            },
            {
              src: "/projects/ravion-3.jpg",
              caption: "Templates für Gewerbeimmobilien, AgriSolar und Grundstücke",
            },
            {
              src: "/projects/ravion-4.jpg",
              caption: "Templates für Kliniken, Ernährungsberatung und Gesundheit",
            },
          ],
          problemTitle: "Projektumfang",
          problemBody:
            "Die Agentur benötigte eine Plattform, die sowohl individuelle Festpreispakete als auch einen skalierbaren Self-Serve-Katalog für dutzende Branchen vereint.",
          stepsTitle: "Umgesetzte Module",
          architectureSteps: [
            "Hauptseite der Agentur mit Leistungspaketen, Preisvergleich und direktem WhatsApp-Onboarding aufgebaut.",
            "Durchsuchbaren Template-Shop mit Branchenfiltern und Slide-out-Warenkorb entwickelt.",
            "Über 100 responsive Templates für Praxen, Immobilien, Gastronomie und Solaranbieter erstellt.",
            "Plattform durch über 600 Programmatic-SEO-Seiten (Hub & Spoke) und Linux-VPS-/Nginx-Setup ergänzt.",
          ],
          outcomes: [
            { value: "100+", label: "Branchen-Templates" },
            { value: "600+", label: "Programmatic-SEO-Seiten" },
            { value: "6 Monate", label: "Gesamtumsetzung" },
          ],
        },
        {
          id: "foodactor",
          num: "03",
          client: "Foodactor · Eigenes Webprodukt",
          year: "2026",
          title: "Foodactor — Internationale & Mediterrane Rezeptplattform",
          metricBadge: "Next.js 16 & Supabase",
          liveUrl: "https://foodactor-com.vercel.app",
          liveLabel: "Live-App öffnen",
          description:
            "Full-Stack-Rezeptplattform für die türkische, französische, spanische und mediterrane Küche mit direkter Zutatensuche und Kategoriefiltern.",
          detail:
            "Entwickelt mit Next.js 16, React 19, TypeScript und Supabase – inklusive automatisierter Node.js-Skripte für mehrsprachige Übersetzung und Datenprüfung auf Vercel.",
          stackLine: "Next.js 16 · TypeScript · Supabase · Tailwind CSS v4 · Vercel",
          screens: [
            {
              src: "/projects/foodactor-1.jpg",
              caption: "Startseite — Zutatensuche und klares Editorial-Grid",
            },
            {
              src: "/projects/foodactor-2.jpg",
              caption: "Kategoriefilter und mediterrane Auswahl",
            },
            {
              src: "/projects/foodactor-3.jpg",
              caption: "Rezeptkarten mit Zubereitungszeit und Schwierigkeitsgrad",
            },
          ],
          problemTitle: "Projektumfang",
          problemBody:
            "Konzipiert als schnelle, übersichtliche Rezeptdatenbank mit Filterung nach Zutaten, Zubereitungszeit, Schwierigkeitsgrad und Merkliste.",
          stepsTitle: "Umgesetzte Module",
          architectureSteps: [
            "Frontend und Datenabfrage mit Next.js 16 App Router, TypeScript und Supabase umgesetzt.",
            "Kontraststarke Rezeptkarten mit direkter Kategorie- und Zutatenfilterung gestaltet.",
            "Automatisierte Node.js-Pipelines zur Strukturierung und Prüfung mehrsprachiger Inhalte entwickelt.",
            "Live auf Vercel inkl. strenger CSP-Header und PWA-Unterstützung veröffentlicht.",
          ],
          outcomes: [
            { value: "Live-App", label: "foodactor-com.vercel.app" },
            { value: "Supabase", label: "Strukturierte Rezept-DB" },
            { value: "Next.js 16", label: "TypeScript & Tailwind v4" },
          ],
        },
        {
          id: "kfg",
          num: "04",
          client: "Kinetic Fuel Group · USA",
          year: "2026",
          title: "Kinetic Fuel Group — B2B-Dieselgroßhandel & Flottenlogistik",
          metricBadge: "Enterprise B2B",
          description:
            "Unternehmensplattform für einen B2B-Dieselvermittler und Tanker-Logistiker für gewerbliche LKW-Flotten im Mittleren Westen der USA.",
          detail:
            "Vier klare Kernbereiche – Startseite, Strategic Brokerage, Fleet Logistics und Legal & Compliance – mit Index-Preismodellen und direkter Vertragsanfrage (RFQ).",
          stackLine: "Enterprise B2B UI · Mehrseitige Architektur · Vertragsanfrage-Flow",
          screens: [
            {
              src: "/projects/kfg-1.jpg",
              caption: "Hero — Großhandels-Dieselbeschaffung und Vertragsanfrage",
            },
            {
              src: "/projects/kfg-2.jpg",
              caption: "Einkaufsprinzipien und Schutz vor Preisvolatilität",
            },
            {
              src: "/projects/kfg-3.jpg",
              caption: "Strategic Brokerage und indexbasierte Terminalpreise",
            },
            {
              src: "/projects/kfg-4.jpg",
              caption: "Flotten-Audit-Sektion und strukturierter Footer",
            },
          ],
          problemTitle: "Projektumfang",
          problemBody:
            "Flottenentscheider im B2B-Kraftstoffhandel erwarten klare Beschaffungsbedingungen, transparente Preislogik, Compliance-Hinweise und direkte Kontaktwege.",
          stepsTitle: "Umgesetzte Module",
          architectureSteps: [
            "Kontrastreiches, industrielles UI-System für Entscheider im Logistikbereich gestaltet.",
            "Vier Bereiche strukturiert: Home, Strategic Brokerage, Fleet Logistics und Legal.",
            "Komplexe Themen wie Terminal-Indexpreise und Rechnungsprüfung übersichtlich aufbereitet.",
            "Alle zentralen Seiten direkt mit dem Vertragsanfrage-Formular verknüpft.",
          ],
          outcomes: [
            { value: "US Midwest", label: "Fokus auf Großflotten" },
            { value: "4 Bereiche", label: "Brokerage, Logistik & Recht" },
            { value: "Direkt-RFQ", label: "Vertragsanfrage-Flow" },
          ],
        },
        {
          id: "sunbeam",
          num: "05",
          client: "US-Solarenergie-Kunde · WI & VA",
          year: "2026",
          title: "Precision Solar Architecture — Web & 275+ Seiten SEO-Plattform",
          metricBadge: "Clean Energy & SEO",
          description:
            "Web-Architektur und Programmatic-SEO-Basis für eine Solar-Infrastruktur-Plattform für Privatimmobilien und Gewerbeanlagen in Wisconsin und Virginia.",
          detail:
            "Kombiniert ein responsives Frontend und eine 3-Phasen-Projektmethodik mit über 275 Hub-&-Spoke-SEO-Seiten sowie PLZ-gesteuertem KI-Lead-Routing.",
          stackLine: "Responsives Frontend · 275+ Programmatic-SEO-Seiten · KI-Lead-Routing",
          screens: [
            {
              src: "/projects/sunbeam-1.jpg",
              caption: "Hero — Präzise Solar-Architektur",
            },
            {
              src: "/projects/sunbeam-2.jpg",
              caption: "Methodik — Satellitenkartierung und Verbrauchsdaten",
            },
            {
              src: "/projects/sunbeam-3.jpg",
              caption: "Getrennte Nutzerpfade für Privat- und Gewerbeimmobilien",
            },
            {
              src: "/projects/sunbeam-4.jpg",
              caption: "3-Phasen-Prozess: Datenanalyse, Systemarchitektur, Inbetriebnahme",
            },
          ],
          problemTitle: "Projektumfang",
          problemBody:
            "Benötigt wurden getrennte Conversion-Pfade für Privat- und Gewerbekunden sowie eine regionale SEO-Struktur zur automatisierten Vorqualifizierung.",
          stepsTitle: "Umgesetzte Module",
          architectureSteps: [
            "Getrennte Einstiegspfade für private Wohnimmobilien und gewerbliche Anlagen umgesetzt.",
            "3-stufige Methodik rund um kWh-Datenextraktion, Luftbild-Mapping und Installation strukturiert.",
            "Über 275 dynamische Programmatic-SEO-Seiten in einer Hub-&-Spoke-Struktur aufgebaut.",
            "Postleitzahl-basiertes Lead-Formular mit direkter Übergabe an einen KI-Assistenten integriert.",
          ],
          outcomes: [
            { value: "275+ Seiten", label: "Programmatic-SEO-Rollout" },
            { value: "2 Segmente", label: "Privat & Gewerbe" },
            { value: "KI-Routing", label: "PLZ-Lead-Qualifizierung" },
          ],
        },
      ],
      openSource: {
        badge: "Open Source · GitHub",
        title: "Maritime Safety Tracker — Schiffs-GPS & SOS-App",
        repoName: "umutpulat46-ui/maritime-safety-tracker",
        repoUrl: "https://github.com/umutpulat46-ui/maritime-safety-tracker",
        ctaLabel: "Auf GitHub ansehen",
        description:
          "Flutter-App für kleine Wasserfahrzeuge mit kontinuierlichem Hintergrund-GPS (workmanager + geolocator), Akkustatus-Tracking, Offline-SQLite-Speicher (sqflite) und manuellem SOS-Signal.",
        stack: ["Flutter", "Dart", "Geolocator GPS", "Workmanager", "SQLite (sqflite)"],
      },
    },
    process: {
      kicker: "Arbeitsweise",
      heading: "Eigenständige Umsetzung oder nahtlose Teamarbeit.",
      sub: "Ich arbeite sowohl eigenständig – vom ersten Interface-Entwurf bis zum Live-Server – als auch direkt eingebunden in verteilte Produkt- und Agenturteams.",
      portraitCaption: "Aus Antalya flexibel in europäischen und US-Zeitzonen verfügbar.",
      points: [
        {
          num: "01",
          title: "Solo-Verantwortung & Team-Integration",
          body: "Gewohnt, komplette Web- und SEO-Projekte allein bis zur Abgabe zu steuern oder mich sauber in bestehende Git-Workflows, Ticket-Boards und asynchrone Teamprozesse einzufügen.",
        },
        {
          num: "02",
          title: "Aktive Produkt- & 3D-Web-Entwicklung",
          body: "Laufende Weiterentwicklung von rpmscore.com sowie Bau interaktiver Three.js-/WebGL-Komponenten, Next.js-App-Router-Plattformen und Supabase-Systeme.",
        },
        {
          num: "03",
          title: "Programmatic SEO & Server-Betrieb",
          body: "Neben dem Frontend übernehme ich skalierbare Hub-&-Spoke-Seitenstrukturen (275–600+ Seiten), Vercel-Deployments, Linux-VPS-/Nginx-Setup und CRM-/WhatsApp-Anbindungen.",
        },
      ],
    },
    background: {
      experienceHeading: "Erfahrung & Ausbildung",
      experienceSub:
        "Aktive Produktentwicklung, US-B2B-Agenturumsetzung, eigene Projekte und Studium.",
      entries: [
        {
          role: "Gründer & Entwickler",
          company: "RPM Score (rpmscore.com)",
          meta: "Aktive Entwicklung · US-Markt",
          period: "2026 – Heute",
          summary:
            "Entwicklung und laufender Ausbau einer US-Automobilplattform mit 12 Fahrzeug-Dossiers, 3-Wege-Vergleich und Live-NHTSA-Rückrufabfrage auf Next.js 15 & Vercel.",
          highlights: [
            "12 US-Fahrzeug-Dossiers, 11 Vergleichsseiten und 8 datengetriebene Kaufratgeber",
            "Live-Integration der US-DOT-NHTSA-Rückruf-API und Vercel-Blob-CMS",
            "Strukturierte JSON-LD-Daten (Car, FAQPage, BreadcrumbList) und Compliance-Seiten",
          ],
        },
        {
          role: "Gründer & Web Systems Designer",
          company: "Ravion Digital Media LLC",
          meta: "Eigene US-Agentur · Geschlossen",
          period: "Mai – Okt. 2026",
          summary:
            "Aufbau des Agentur-Template-Shops, Umsetzung von B2B-Kundenplattformen in Kraftstofflogistik und Solarenergie sowie Skalierung auf über 600 SEO-Seiten.",
          highlights: [
            "Über 600 dynamische und statische Seiten auf hybrider Hub-&-Spoke-SEO-Architektur",
            "Über 100 responsive Branchen-Templates mit interaktiven UI-Komponenten",
            "KI-gestützte Frontend-Produktion, VPS-/Nginx-Konfiguration und B2B-Leistungsbeschreibungen",
          ],
        },
        {
          role: "Freiberuflicher Web- & Produktentwickler",
          company: "Kunden- & Eigenprojekte",
          meta: "Web & Mobil",
          period: "2025 – Heute",
          summary:
            "End-to-End-Umsetzungen für Hotellerie, lokale Unternehmen sowie eigene Produkte wie Foodactor und Maritime Safety Tracker.",
          highlights: [
            "Full-Stack-Rezeptplattform mit Next.js 16, TypeScript und Supabase (Foodactor)",
            "Websites mit WhatsApp-API- und CRM-Buchungsabläufen für Praxen und Tourismus",
            "Open-Source-App für maritimes GPS-Tracking mit Flutter und SQLite auf GitHub",
          ],
        },
      ],
      educationLabel: "Studium",
      education: {
        degree: "Associate-Studiengang Webdesign & Programmierung",
        school: "Burdur Mehmet Akif Ersoy Universität",
        department: "Berufshochschule für Technische Wissenschaften Bucak Emin Gülmez",
        status: "2. Studienjahr · Eingeschrieben",
        details:
          "Schwerpunkte: User Experience (UX) Design, Web-Architektur, Angewandte Programmierung.",
      },
      craftHeading: "Kompetenzen & Stack",
      craftSub: "Werkzeuge aus laufenden Produktionsprojekten.",
      tracks: [
        {
          title: "Frontend, 3D & Web-Apps",
          description: "Responsives UI, interaktive 3D-WebGL-Szenen und Full-Stack-Next.js-Anwendungen.",
          tools: "Next.js · TypeScript · React · Three.js / WebGL · Tailwind CSS · Supabase · Figma",
        },
        {
          title: "Programmatic SEO & Struktur",
          description: "Skalierbare Seitenvorlagen, JSON-LD-Schema und interne Verlinkung für 250–600+ Seiten.",
          tools: "Programmatic SEO · Hub & Spoke · JSON-LD · B2B-Funnels",
        },
        {
          title: "KI-gestützte Abläufe",
          description: "Schnelles Prototyping, mehrsprachige Content-Pipelines und strukturierte Übergaben.",
          tools: "Antigravity IDE · Cursor · Automatisierte Node-Skripte · SOW-Planung",
        },
        {
          title: "Hosting & Integrationen",
          description: "Saubere Server-Konfiguration, Domain-Routing und direkte Lead-Übergabe.",
          tools: "Vercel · Linux VPS · Nginx · Git/GitHub · WhatsApp API & CRM",
        },
      ],
    },
    contact: {
      kicker: "Kontakt",
      heading: "Verfügbar für Remote-Positionen, Team-Mitarbeit und Webprojekte.",
      sub: "Direkt per E-Mail erreichbar, über LinkedIn vernetzbar oder Lebenslauf als PDF herunterladen.",
      intentTitle: "Thema wählen",
      intents: [
        {
          id: "role",
          label: "Remote-Stelle / Team-Mitarbeit",
          subject: "Remote-Position / Zusammenarbeit — Kenan Umut Pulat",
          bodyPrompt: "Hallo Umut, wir möchten über eine Remote-Position oder Zusammenarbeit sprechen.",
        },
        {
          id: "project",
          label: "Website / B2B-Plattform",
          subject: "Projektanfrage — Kenan Umut Pulat",
          bodyPrompt: "Hallo Umut, wir planen ein Webprojekt und möchten den Umfang besprechen.",
        },
      ],
      sendEmail: "E-Mail senden",
      copyEmail: "Adresse kopieren",
      copiedEmail: "Kopiert",
      downloadCv: "CV laden (PDF)",
      timezoneNote: "Standort Antalya, Türkei (UTC+3) · Verfügbar zu europäischen und US-Ostküstenzeiten (Arbeitssprache: Englisch).",
    },
    footer: {
      rights: "Kenan Umut Pulat — Antalya, Türkei",
      top: "Nach oben",
    },
  },

  es: {
    meta: {
      title: "Kenan Umut Pulat — Web Designer & Website Manager",
      description:
        "Plataformas web en Next.js, arquitecturas de SEO programático (+600 páginas), interfaces 3D interactivas y desarrollo activo de rpmscore.com. Desde Antalya, Turquía.",
    },
    cvHref: "/Kenan-Umut-Pulat-CV-EN.pdf",
    nav: {
      work: "Proyectos",
      process: "Forma de trabajo",
      experience: "Trayectoria",
      contact: "Contacto",
      cvButton: "CV (PDF)",
      talkCta: "Contactar",
    },
    hero: {
      locationLine: "Web Designer & Website Manager · Antalya, Turquía (UTC+3)",
      activeBuild: {
        label: "Desarrollo activo",
        name: "rpmscore.com",
        url: "https://rpmscore.com",
      },
      headline: "Plataformas web, SEO programático",
      headlineAccent: "e interfaces 3D interactivas.",
      bio: "Actualmente desarrollo rpmscore.com y construyo aplicaciones web con Next.js, sistemas de SEO programático de más de 600 páginas e interfaces Three.js. Trabajo con soltura tanto de forma autónoma de principio a fin como integrado en equipos de producto o agencias en horarios de Europa y EE. UU.",
      primaryCta: "Contactar",
      secondaryCta: "Ver proyectos",
      cvDownloadCta: "Descargar CV (PDF)",
      portraitRole: "Web Designer & Website Manager",
      portraitLocation: "Antalya, TR",
      stats: [
        { number: "rpmscore.com", label: "Plataforma automotriz de EE. UU. en desarrollo activo" },
        { number: "600+", label: "Páginas de SEO programático publicadas" },
        { number: "100+", label: "Plantillas sectoriales y landing pages B2B" },
      ],
    },
    work: {
      kicker: "Proyectos seleccionados",
      heading: "Aplicaciones web, plataformas SEO y sistemas B2B.",
      sub: "Productos propios en vivo, plataformas B2B para EE. UU. y código abierto. Explora las capturas o abre el desglose técnico de cada caso.",
      inspectCta: "Ver detalles",
      screensCountLabel: "capturas",
      drawerPrev: "Anterior",
      drawerNext: "Siguiente",
      drawerClose: "Cerrar",
      drawerDiscussCta: "Hablar de un proyecto",
      drawerGalleryTitle: "Capturas del proyecto (clic para ampliar)",
      cases: [
        {
          id: "rpmscore",
          num: "01",
          client: "RPM Score · Desarrollo activo",
          year: "2026",
          title: "RPM Score (rpmscore.com) — Plataforma de investigación y comparativa automotriz (EE. UU.)",
          metricBadge: "Activo · En vivo",
          liveUrl: "https://rpmscore.com",
          liveLabel: "Abrir rpmscore.com",
          description:
            "Plataforma estadounidense de análisis automotriz, puntuación sobre 100 puntos y comparativa de vehículos con 12 fichas técnicas entre sedanes, SUVs, pickups, eléctricos y deportivos.",
          detail:
            "En desarrollo continuo con Next.js 15 App Router, TypeScript, Vercel Blob CMS, 11 páginas de comparativas, un comparador de 3 vehículos, 8 guías de compra y consulta en tiempo real de llamadas a revisión de la NHTSA (EE. UU.).",
          stackLine: "Next.js 15 · TypeScript · Vercel Blob · API NHTSA · SEO JSON-LD",
          screens: [
            {
              src: "/projects/rpmscore-1.jpg",
              caption: "Portada — Escaparate interactivo, filtros por segmento y buscador",
            },
            {
              src: "/projects/rpmscore-2.jpg",
              caption: "Comparador de 3 vehículos en paralelo con ganadores por categoría (/compare)",
            },
            {
              src: "/projects/rpmscore-3.jpg",
              caption: "Ficha técnica con versiones, puntuación y alertas de seguridad NHTSA",
            },
          ],
          problemTitle: "Alcance y arquitectura",
          problemBody:
            "Diseñada para unificar especificaciones, versiones, costes, alertas de seguridad y comparativas directas en una arquitectura Next.js rápida e indexable con datos estructurados JSON-LD.",
          stepsTitle: "Qué se construyó",
          architectureSteps: [
            "Estructuré 12 fichas de vehículos (/vehicles/[slug]) con versiones, puntuación sobre 100 y esquemas Car, FAQPage y BreadcrumbList en JSON-LD.",
            "Desarrollé el comparador de 3 coches en paralelo (/compare y 11 rutas estáticas) con filtro de diferencias y selector por presupuesto mensual.",
            "Integré la consulta en directo de llamadas a revisión de U.S. DOT NHTSA (/api/nhtsa/recalls), búsqueda global y 8 guías programáticas.",
            "Implementé gestión CMS con Vercel Blob y páginas de cumplimiento normativo en producción sobre rpmscore.com.",
          ],
          outcomes: [
            { value: "rpmscore.com", label: "Plataforma activa en vivo" },
            { value: "12 Fichas", label: "11 comparativas y 8 guías" },
            { value: "API NHTSA", label: "Alertas DOT en vivo" },
          ],
        },
        {
          id: "ravion",
          num: "02",
          client: "Ravion Digital Media LLC · EE. UU.",
          year: "2026",
          title: "Ravion Digital Media — Plataforma de agencia y tienda de +100 plantillas",
          metricBadge: "Agencia y tienda",
          description:
            "Plataforma web, embudo de paquetes a precio fijo y tienda filtrable de plantillas web desarrollada durante seis meses para mi propia agencia digital en EE. UU.",
          detail:
            "Más de 100 plantillas adaptables para salud, nutrición clínica, inmobiliaria comercial y energía solar, integradas con carrito de compra y contacto directo por WhatsApp.",
          stackLine: "Next.js · Tailwind CSS · +100 Plantillas · Carrito · Nginx VPS",
          screens: [
            {
              src: "/projects/ravion-hero.jpg",
              caption: "Portada corporativa y resumen de servicios",
            },
            {
              src: "/projects/ravion-2.jpg",
              caption: "Tienda de plantillas con buscador y filtros por sector",
            },
            {
              src: "/projects/ravion-3.jpg",
              caption: "Plantillas de inmobiliaria comercial, AgriSolar e inversión",
            },
            {
              src: "/projects/ravion-4.jpg",
              caption: "Plantillas para clínicas, nutrición deportiva y dietistas",
            },
          ],
          problemTitle: "Alcance del proyecto",
          problemBody:
            "La agencia necesitaba combinar la contratación de paquetes a medida con un catálogo autoservicio de plantillas listas para lanzar en decenas de sectores.",
          stepsTitle: "Qué se construyó",
          architectureSteps: [
            "Desarrollé la web principal de la agencia con comparativa de planes, servicios y contacto inmediato por WhatsApp.",
            "Construí la tienda de plantillas con filtros por industria y carrito lateral.",
            "Produje más de 100 plantillas responsivas para clínicas, inmobiliaria, hostelería y energía solar.",
            "Desplegué más de 600 páginas de SEO programático (Hub & Spoke) sobre servidor Linux VPS con Nginx.",
          ],
          outcomes: [
            { value: "100+", label: "Plantillas sectoriales" },
            { value: "600+", label: "Páginas de SEO programático" },
            { value: "6 Meses", label: "Entrega completa" },
          ],
        },
        {
          id: "foodactor",
          num: "03",
          client: "Foodactor · Producto web en vivo",
          year: "2026",
          title: "Foodactor — Plataforma de recetas del mundo y cocina mediterránea",
          metricBadge: "Next.js 16 y Supabase",
          liveUrl: "https://foodactor-com.vercel.app",
          liveLabel: "Abrir sitio en vivo",
          description:
            "Aplicación web full-stack que reúne recetas turcas, francesas, españolas y mediterráneas con búsqueda instantánea por ingrediente y filtros por categoría.",
          detail:
            "Construida con Next.js 16, React 19, TypeScript y Supabase, junto a scripts automatizados en Node.js para traducción multilingüe y auditoría de datos en Vercel.",
          stackLine: "Next.js 16 · TypeScript · Supabase · Tailwind CSS v4 · Vercel",
          screens: [
            {
              src: "/projects/foodactor-1.jpg",
              caption: "Portada — Buscador por ingredientes y retícula editorial",
            },
            {
              src: "/projects/foodactor-2.jpg",
              caption: "Filtros por categoría y colección mediterránea",
            },
            {
              src: "/projects/foodactor-3.jpg",
              caption: "Fichas de receta con tiempo, dificultad y etiquetas",
            },
          ],
          problemTitle: "Alcance del proyecto",
          problemBody:
            "Diseñada como un índice culinario rápido y estructurado para filtrar directamente por ingredientes, tiempo de preparación, dificultad y colecciones guardadas.",
          stepsTitle: "Qué se construyó",
          architectureSteps: [
            "Construí el frontend y la capa de consultas con Next.js 16 App Router, TypeScript y Supabase.",
            "Diseñé fichas de alto contraste con filtrado instantáneo por categoría e ingrediente.",
            "Programé scripts en Node.js para estructurar, traducir y auditar el catálogo multilingüe.",
            "Desplegué en Vercel con cabeceras estrictas CSP y soporte PWA.",
          ],
          outcomes: [
            { value: "En vivo", label: "foodactor-com.vercel.app" },
            { value: "Supabase", label: "Base de datos estructurada" },
            { value: "Next.js 16", label: "TypeScript y Tailwind v4" },
          ],
        },
        {
          id: "kfg",
          num: "04",
          client: "Kinetic Fuel Group · EE. UU.",
          year: "2026",
          title: "Kinetic Fuel Group — Suministro B2B de diésel y logística de flotas",
          metricBadge: "Enterprise B2B",
          description:
            "Plataforma corporativa B2B para un bróker mayorista de diésel y operador logístico que abastece a flotas comerciales en el Medio Oeste de EE. UU.",
          detail:
            "Organizada en cuatro bloques —Inicio, Strategic Brokerage, Fleet Logistics y Legal & Compliance— con modelos de precios indexados y solicitud directa de contrato (RFQ).",
          stackLine: "UI B2B Enterprise · Arquitectura multipágina · Flujo de contrato RFQ",
          screens: [
            {
              src: "/projects/kfg-1.jpg",
              caption: "Portada — Suministro mayorista y solicitud de contrato",
            },
            {
              src: "/projects/kfg-2.jpg",
              caption: "Condiciones de compra al por mayor y cobertura de volatilidad",
            },
            {
              src: "/projects/kfg-3.jpg",
              caption: "Intermediación estratégica y precios indexados en terminal",
            },
            {
              src: "/projects/kfg-4.jpg",
              caption: "Auditoría operativa de flotas y pie corporativo",
            },
          ],
          problemTitle: "Alcance del proyecto",
          problemBody:
            "Los responsables de flotas comerciales buscan condiciones mayoristas claras, lógica de precios en terminal, cumplimiento normativo y acceso directo a cotización contractual.",
          stepsTitle: "Qué se construyó",
          architectureSteps: [
            "Diseñé una interfaz industrial de alto contraste enfocada a compradores B2B.",
            "Estructuré cuatro secciones clave: Home, Strategic Brokerage, Fleet Logistics y Legal.",
            "Sinteticé procesos complejos de suministro y auditoría de facturas en bloques claros.",
            "Conecté todas las rutas principales con el formulario de solicitud de contrato.",
          ],
          outcomes: [
            { value: "US Midwest", label: "Enfoque en flotas B2B" },
            { value: "4 Secciones", label: "Bróker, logística y legal" },
            { value: "RFQ Directo", label: "Solicitud contractual" },
          ],
        },
        {
          id: "sunbeam",
          num: "05",
          client: "Cliente de Energía Solar · WI & VA (EE. UU.)",
          year: "2026",
          title: "Arquitectura Solar de Precisión — Web y Plataforma SEO (+275 páginas)",
          metricBadge: "Energía y SEO",
          description:
            "Arquitectura web y base de SEO programático desarrollada para una plataforma de infraestructura solar residencial e industrial en Wisconsin y Virginia.",
          detail:
            "Combina diseño adaptable y metodología técnica en 3 fases con más de 275 páginas SEO Hub & Spoke y enrutamiento por código postal hacia un asistente de IA.",
          stackLine: "Frontend Adaptable · +275 Páginas SEO Programático · Enrutamiento IA",
          screens: [
            {
              src: "/projects/sunbeam-1.jpg",
              caption: "Portada — Arquitectura solar de precisión",
            },
            {
              src: "/projects/sunbeam-2.jpg",
              caption: "Metodología — Cartografía aérea y datos de consumo",
            },
            {
              src: "/projects/sunbeam-3.jpg",
              caption: "Segmentación entre residencias y naves comerciales",
            },
            {
              src: "/projects/sunbeam-4.jpg",
              caption: "Proceso en 3 fases: extracción de datos, arquitectura y despliegue",
            },
          ],
          problemTitle: "Alcance del proyecto",
          problemBody:
            "El proyecto requería separar claramente los flujos residenciales de los comerciales y generar tráfico orgánico regional cualificado hacia el sistema de atención.",
          stepsTitle: "Qué se construyó",
          architectureSteps: [
            "Desarrollé flujos de conversión diferenciados para propietarios residenciales e instalaciones comerciales.",
            "Estructuré la presentación en 3 fases: historial kW/h, mapeo satelital y puesta en marcha.",
            "Implementé más de 275 páginas dinámicas de SEO programático bajo estructura Hub & Spoke.",
            "Integré un captador por código postal conectado directamente al asistente conversacional de IA.",
          ],
          outcomes: [
            { value: "+275 Páginas", label: "Despliegue SEO programático" },
            { value: "2 Segmentos", label: "Residencial y comercial" },
            { value: "Flujo IA", label: "Captación por código postal" },
          ],
        },
      ],
      openSource: {
        badge: "Código Abierto · GitHub",
        title: "Maritime Safety Tracker — App móvil GPS y SOS marítimo",
        repoName: "umutpulat46-ui/maritime-safety-tracker",
        repoUrl: "https://github.com/umutpulat46-ui/maritime-safety-tracker",
        ctaLabel: "Ver en GitHub",
        description:
          "Aplicación móvil en Flutter para pequeñas embarcaciones con registro GPS continuo en segundo plano (workmanager + geolocator), telemetría de batería, persistencia offline en SQLite (sqflite) y botón SOS manual.",
        stack: ["Flutter", "Dart", "Geolocator GPS", "Workmanager", "SQLite (sqflite)"],
      },
    },
    process: {
      kicker: "Forma de trabajo",
      heading: "Autonomía completa e integración directa en equipo.",
      sub: "He trabajado tanto de forma independiente—llevando proyectos desde el diseño de interfaz hasta el servidor en producción—como integrado dentro de equipos remotos junto a fundadores, diseñadores y backend.",
      portraitCaption: "Desde Antalya con disponibilidad para horarios de Europa y EE. UU.",
      points: [
        {
          num: "01",
          title: "Trabajo autónomo o integrado en equipo",
          body: "Acostumbrado tanto a asumir de principio a fin un desarrollo web o SEO como a colaborar mediante Git, tableros compartidos y revisiones asíncronas dentro de un equipo.",
        },
        {
          num: "02",
          title: "Desarrollo activo de producto e interfaces 3D",
          body: "Actualmente desarrollo rpmscore.com junto a componentes 3D interactivos en Three.js / WebGL, plataformas con Next.js App Router y bases de datos en Supabase.",
        },
        {
          num: "03",
          title: "SEO programático e infraestructura",
          body: "Además del frontend, configuro despliegues masivos de SEO (275–600+ páginas), Vercel, servidores Linux VPS / Nginx y flujos de leads por WhatsApp y CRM.",
        },
      ],
    },
    background: {
      experienceHeading: "Experiencia y formación",
      experienceSub:
        "Desarrollo activo de producto, entregas B2B para EE. UU., proyectos independientes y estudios técnicos.",
      entries: [
        {
          role: "Fundador y Desarrollador",
          company: "RPM Score (rpmscore.com)",
          meta: "Desarrollo activo · Mercado EE. UU.",
          period: "2026 – Actualidad",
          summary:
            "Desarrollo y evolución continua de una plataforma automotriz en EE. UU. con 12 fichas de vehículos, comparador triple y consulta en vivo de alertas NHTSA sobre Next.js 15 y Vercel.",
          highlights: [
            "12 fichas técnicas de EE. UU., 11 comparativas estáticas y 8 guías programáticas de compra",
            "Integración en vivo con la API de seguridad DOT NHTSA y CMS sobre Vercel Blob",
            "Datos estructurados JSON-LD (Car, FAQPage, BreadcrumbList) y cumplimiento normativo",
          ],
        },
        {
          role: "Fundador y Web Systems Designer",
          company: "Ravion Digital Media LLC",
          meta: "Agencia propia en EE. UU. · Cerrada",
          period: "May – oct 2026",
          summary:
            "Construcción de la tienda de plantillas de la agencia, entregas B2B en logística energética y solar, y escalado de más de 600 páginas de SEO programático.",
          highlights: [
            "Más de 600 páginas dinámicas y estáticas bajo arquitectura Hub & Spoke",
            "Más de 100 plantillas responsivas con componentes de interfaz interactivos",
            "Producción frontend asistida por IA, configuración Nginx/VPS y definición de alcance B2B",
          ],
        },
        {
          role: "Desarrollador Web y de Producto Independiente",
          company: "Proyectos freelance y código abierto",
          meta: "Web y Móvil",
          period: "2025 – Actualidad",
          summary:
            "Desarrollos completos para hostelería, negocios locales y aplicaciones propias como Foodactor y Maritime Safety Tracker.",
          highlights: [
            "Plataforma full-stack de recetas con Next.js 16, TypeScript y Supabase (Foodactor)",
            "Sitios web responsivos con API de WhatsApp y flujos de reserva para clínicas y turismo",
            "Aplicación móvil open-source en Flutter y SQLite para seguimiento GPS marítimo",
          ],
        },
      ],
      educationLabel: "Formación",
      education: {
        degree: "Grado Técnico Superior en Diseño Web y Programación",
        school: "Universidad Burdur Mehmet Akif Ersoy",
        department: "Escuela Técnica Superior Bucak Emin Gülmez",
        status: "2.º año · En curso",
        details:
          "Áreas principales: Diseño de Experiencia de Usuario (UX), Arquitectura Web y Programación Aplicada.",
      },
      craftHeading: "Capacidades y stack",
      craftSub: "Tecnologías empleadas en producción.",
      tracks: [
        {
          title: "Frontend, 3D y Apps Web",
          description: "Interfaces responsivas, escenas interactivas 3D WebGL y aplicaciones full-stack en Next.js.",
          tools: "Next.js · TypeScript · React · Three.js / WebGL · Tailwind CSS · Supabase · Figma",
        },
        {
          title: "SEO Programático y Estructura",
          description: "Plantillas escalables, esquema JSON-LD y enlazado interno para 250–600+ páginas.",
          tools: "Programmatic SEO · Hub & Spoke · JSON-LD · Embudos B2B",
        },
        {
          title: "Operaciones asistidas por IA",
          description: "Prototipado ágil, flujos de contenido multilingüe y entregas estandarizadas.",
          tools: "Antigravity IDE · Cursor · Scripts Node automatizados · Alcance B2B",
        },
        {
          title: "Servidores e Integraciones",
          description: "Despliegue estable en producción, dominios y automatización de contactos.",
          tools: "Vercel · Linux VPS · Nginx · Git/GitHub · WhatsApp API y CRM",
        },
      ],
    },
    contact: {
      kicker: "Contacto",
      heading: "Disponible para puestos remotos, colaboración en equipos y proyectos web.",
      sub: "Escríbeme directamente por correo, conecta en LinkedIn o descarga mi CV en PDF.",
      intentTitle: "Elige un tema",
      intents: [
        {
          id: "role",
          label: "Puesto remoto / Equipo",
          subject: "Puesto remoto / Colaboración — Kenan Umut Pulat",
          bodyPrompt: "Hola Umut, nos gustaría hablar sobre un puesto remoto o colaboración.",
        },
        {
          id: "project",
          label: "Sitio web / Plataforma B2B",
          subject: "Consulta de proyecto web — Kenan Umut Pulat",
          bodyPrompt: "Hola Umut, queremos comentar el alcance de un nuevo proyecto web.",
        },
      ],
      sendEmail: "Enviar correo",
      copyEmail: "Copiar correo",
      copiedEmail: "Copiado",
      downloadCv: "Descargar CV (PDF)",
      timezoneNote: "Con base en Antalya, Turquía (UTC+3) · Disponible en horario europeo y Costa Este de EE. UU. (idioma de trabajo: inglés).",
    },
    footer: {
      rights: "Kenan Umut Pulat — Antalya, Turquía",
      top: "Subir",
    },
  },

  tr: {
    meta: {
      title: "Kenan Umut Pulat — Web Tasarımcı & Site Yöneticisi",
      description:
        "Next.js web platformları, 600+ sayfalık programatik SEO sistemleri, etkileşimli 3D arayüzler ve aktif olarak geliştirilen rpmscore.com. Antalya, Türkiye.",
    },
    cvHref: "/Kenan-Umut-Pulat-CV-TR.pdf",
    nav: {
      work: "Projeler",
      process: "Çalışma Düzeni",
      experience: "Deneyim",
      contact: "İletişim",
      cvButton: "CV (PDF)",
      talkCta: "İletişime geç",
    },
    hero: {
      locationLine: "Web Tasarımcı & Site Yöneticisi · Antalya, Türkiye (UTC+3)",
      activeBuild: {
        label: "Aktif geliştirme",
        name: "rpmscore.com",
        url: "https://rpmscore.com",
      },
      headline: "Web platformları, programatik SEO sistemleri",
      headlineAccent: "ve etkileşimli 3D arayüzler.",
      bio: "Şu anda aktif olarak rpmscore.com platformunu geliştirirken; Next.js web uygulamaları, 600+ sayfalık programatik SEO mimarileri ve Three.js arayüzler üretiyorum. Hem tek başıma uçtan uca proje tesliminde hem de ürün veya ajans ekipleriyle birlikte koordineli çalışmada aktif deneyime sahibim.",
      primaryCta: "İletişime geç",
      secondaryCta: "Projeleri incele",
      cvDownloadCta: "CV İndir (PDF)",
      portraitRole: "Web Designer & Website Manager",
      portraitLocation: "Antalya, TR",
      stats: [
        { number: "rpmscore.com", label: "Aktif geliştirilen ABD otomotiv platformu" },
        { number: "600+", label: "Yayına alınan programatik SEO sayfası" },
        { number: "100+", label: "Sektörel şablon & B2B açılış sayfası" },
      ],
    },
    work: {
      kicker: "Seçili Projeler",
      heading: "Web uygulamaları, SEO platformları ve B2B sistemler.",
      sub: "Aktif ürünler, ABD merkezli B2B platformları ve açık kaynak uygulamalar. Kartlardaki ekranları gezebilir veya teknik detayı açabilirsin.",
      inspectCta: "Detayı aç",
      screensCountLabel: "ekran",
      drawerPrev: "Önceki Proje",
      drawerNext: "Sonraki Proje",
      drawerClose: "Kapat",
      drawerDiscussCta: "Proje hakkında konuşalım",
      drawerGalleryTitle: "Proje Ekran Görüntüleri (Büyütmek için tıkla)",
      cases: [
        {
          id: "rpmscore",
          num: "01",
          client: "RPM Score · Aktif Geliştirme",
          year: "2026",
          title: "RPM Score (rpmscore.com) — ABD Otomotiv Araştırma ve Karşılaştırma Platformu",
          metricBadge: "Aktif · Canlı",
          liveUrl: "https://rpmscore.com",
          liveLabel: "rpmscore.com'u aç",
          description:
            "Sedan, SUV, pickup, elektrikli ve spor araç kategorilerinde 12 ABD araç dosyasını, 100 puanlık sahiplik skorlarını ve yan yana karşılaştırmaları sunan platform.",
          detail:
            "Next.js 15 App Router, TypeScript, Vercel Blob CMS, 11 statik karşılaştırma sayfası, 3'lü karşılaştırma aracı, 8 alıcı rehberi ve canlı ABD DOT NHTSA güvenlik geri çağırma API entegrasyonu ile aktif olarak geliştirilmektedir.",
          stackLine: "Next.js 15 · TypeScript · Vercel Blob · NHTSA Recall API · JSON-LD SEO",
          screens: [
            {
              src: "/projects/rpmscore-1.jpg",
              caption: "Ana sayfa — Araç vitrini, segment filtreleri ve ABD model arama",
            },
            {
              src: "/projects/rpmscore-2.jpg",
              caption: "Kategori kazananlarını gösteren 3'lü yan yana karşılaştırma motoru (/compare)",
            },
            {
              src: "/projects/rpmscore-3.jpg",
              caption: "Donanım paketleri, sahiplik puanı ve NHTSA güvenlik kayıtları sayfası",
            },
          ],
          problemTitle: "Kapsam & Mimari",
          problemBody:
            "ABD pazarındaki araç teknik verilerini, donanım paketlerini, güvenlik geri çağırma kayıtlarını ve karşılaştırmaları hızlı, JSON-LD uyumlu bir Next.js mimarisinde toplamak üzere kurgulandı.",
          stepsTitle: "Neler Yapıldı?",
          architectureSteps: [
            "12 ABD araç dosyasını (/vehicles/[slug]) donanım kırılımları, 100 puanlık sahiplik değerlendirmesi ve Car + FAQPage + BreadcrumbList JSON-LD şemalarıyla kurdum.",
            "Farkları vurgulayan 3'lü yan yana karşılaştırma motorunu (/compare ve 11 statik eşleşme rotası), aylık bütçe eşleştiriciyi ve kayıtlı garaj özelliğini geliştirdim.",
            "Canlı ABD DOT NHTSA geri çağırma sorgusunu (/api/nhtsa/recalls), evrensel aramayı ve 8 programatik 2026 alıcı rehberini entegre ettim.",
            "Vercel Blob tabanlı CMS katmanı ve uyumluluk sayfalarıyla rpmscore.com üzerinde canlıya aldım.",
          ],
          outcomes: [
            { value: "rpmscore.com", label: "Aktif canlı platform" },
            { value: "12 Dosya", label: "11 karşılaştırma & 8 rehber" },
            { value: "NHTSA API", label: "Canlı güvenlik sorgusu" },
          ],
        },
        {
          id: "ravion",
          num: "02",
          client: "Ravion Digital Media LLC · ABD",
          year: "2026",
          title: "Ravion Digital Media — Ajans Platformu ve 100+ Şablon Mağazası",
          metricBadge: "Ajans & Mağaza",
          description:
            "ABD'de kurduğum dijital medya ajansı için 6 ayda geliştirdiğim ana web platformu, sabit fiyatlı paket akışı ve sektörel web şablon mağazası.",
          detail:
            "Sağlık, klinik diyetisyenlik, ticari gayrimenkul ve güneş enerjisi dahil 100'den fazla mobil uyumlu şablon, sepet akışı ve WhatsApp talep yönlendirmesi içerir.",
          stackLine: "Next.js · Tailwind CSS · 100+ Şablon · Sepet Akışı · Nginx VPS",
          screens: [
            {
              src: "/projects/ravion-hero.jpg",
              caption: "Ajans ana açılış sayfası ve hizmet yapısı",
            },
            {
              src: "/projects/ravion-2.jpg",
              caption: "Sektör filtreli şablon mağazası ve arama arayüzü",
            },
            {
              src: "/projects/ravion-3.jpg",
              caption: "Ticari emlak, tarım güneş enerjisi ve arazi şablonları",
            },
            {
              src: "/projects/ravion-4.jpg",
              caption: "Klinik diyetisyen, sporcu beslenmesi ve sağlık şablonları",
            },
          ],
          problemTitle: "Proje Kapsamı",
          problemBody:
            "Ajansın hem sabit fiyatlı özel paket taleplerini toplayabileceği hem de farklı sektörler için hazır şablon satabileceği tek bir platforma ihtiyacı vardı.",
          stepsTitle: "Neler Yapıldı?",
          architectureSteps: [
            "Hizmet paketleri, fiyat karşılaştırma ve doğrudan WhatsApp iletişim akışlarını içeren ana platformu kurdum.",
            "Sektör bazlı arama, filtreleme ve yan sepet çekmecesine sahip şablon mağazasını geliştirdim.",
            "Sağlık/diyetisyen kliniklerinden gayrimenkul ve enerjiye 100'ü aşkın duyarlı şablon ürettim.",
            "600+ Hub & Spoke programatik SEO sayfası ve Linux VPS / Nginx sunucu yönlendirmeleriyle yayına aldım.",
          ],
          outcomes: [
            { value: "100+", label: "Sektörel şablon" },
            { value: "600+", label: "Programatik SEO sayfası" },
            { value: "6 Ay", label: "Tam kapsamlı teslimat" },
          ],
        },
        {
          id: "foodactor",
          num: "03",
          client: "Foodactor · Canlı Web Ürünü",
          year: "2026",
          title: "Foodactor — Dünya ve Akdeniz Mutfağı Tarif Platformu",
          metricBadge: "Next.js 16 & Supabase",
          liveUrl: "https://foodactor-com.vercel.app",
          liveLabel: "Canlı Siteyi Aç",
          description:
            "Türk, Fransız, İspanyol ve Akdeniz mutfaklarından tarifleri, anlık malzeme araması ve kategori filtreleriyle sunan full-stack web uygulaması.",
          detail:
            "Next.js 16, React 19, TypeScript ve Supabase ile geliştirildi; çok dilli içerik çeviri ve veri denetim betikleriyle Vercel üzerinde çalışıyor.",
          stackLine: "Next.js 16 · TypeScript · Supabase · Tailwind CSS v4 · Vercel",
          screens: [
            {
              src: "/projects/foodactor-1.jpg",
              caption: "Ana sayfa — Malzeme arama çubuğu ve editoryal ızgara",
            },
            {
              src: "/projects/foodactor-2.jpg",
              caption: "Kategori filtreleri ve Akdeniz seçkisi",
            },
            {
              src: "/projects/foodactor-3.jpg",
              caption: "Süre, zorluk ve porsiyon etiketli tarif kartları",
            },
          ],
          problemTitle: "Proje Kapsamı",
          problemBody:
            "Kullanıcıların doğrudan malzeme, hazırlama süresi, zorluk derecesi ve kayıtlı listeler üzerinden arama yapabildiği hızlı bir tarif dizini olarak tasarlandı.",
          stepsTitle: "Neler Yapıldı?",
          architectureSteps: [
            "Next.js 16 App Router, TypeScript ve Supabase ile ön yüz ve veri sorgu katmanını kurdum.",
            "Kategori ve malzeme filtreli, yüksek kontrastlı tarif kartlarını tasarladım.",
            "Çok dilli tarif verisini yapılandıran ve denetleyen otomatik Node.js betikleri yazdım.",
            "CSP güvenlik başlıkları ve PWA manifest desteğiyle Vercel'de yayına aldım.",
          ],
          outcomes: [
            { value: "Canlı Ürün", label: "foodactor-com.vercel.app" },
            { value: "Supabase", label: "Dinamik veri tabanı" },
            { value: "Next.js 16", label: "TypeScript & Tailwind v4" },
          ],
        },
        {
          id: "kfg",
          num: "04",
          client: "Kinetic Fuel Group · ABD",
          year: "2026",
          title: "Kinetic Fuel Group — Kurumsal B2B Akaryakıt ve Filo Lojistiği",
          metricBadge: "Kurumsal B2B",
          description:
            "Orta Batı ABD'deki ticari nakliye filolarına toptan dizel tedariki ve lojistik aracılık sağlayan B2B kurumsal web platformu.",
          detail:
            "Ana Sayfa, Stratejik Aracılık, Filo Lojistiği ve Yasal Uyumluluk olmak üzere dört ana bölüm, indeks fiyatlama açıklamaları ve doğrudan kontrat teklif (RFQ) akışından oluşur.",
          stackLine: "Kurumsal B2B UI · Çok Sayfalı Mimari · Kontrat Teklif Hunisi",
          screens: [
            {
              src: "/projects/kfg-1.jpg",
              caption: "Giriş ekranı — Toptan akaryakıt tedariki ve kontrat talebi",
            },
            {
              src: "/projects/kfg-2.jpg",
              caption: "Toptan alım kuralları ve fiyat dalgalanması koruması",
            },
            {
              src: "/projects/kfg-3.jpg",
              caption: "Stratejik aracılık ve terminal indeks fiyatlama adımları",
            },
            {
              src: "/projects/kfg-4.jpg",
              caption: "Filo operasyon denetimi ve kurumsal alt bilgi yapısı",
            },
          ],
          problemTitle: "Proje Kapsamı",
          problemBody:
            "Toptan yakıt tedariki yapan filo yöneticileri için kontrat koşullarının, terminal fiyatlama mantığının ve yasal çerçevenin net sunulduğu bir yapı gerekiyordu.",
          stepsTitle: "Neler Yapıldı?",
          architectureSteps: [
            "Endüstriyel lojistik karar vericilerine uygun yüksek kontrastlı koyu arayüz dilini kurdum.",
            "Ana Sayfa, Stratejik Aracılık, Filo Lojistiği ve Yasal Uyumluluk bölümlerini bağladım.",
            "Fiyat koruması ve fatura denetimi gibi teknik başlıkları taranabilir kartlarda sundum.",
            "Tüm temel sayfaları doğrudan kontrat fiyatlandırma talep formuna bağladım.",
          ],
          outcomes: [
            { value: "Orta Batı ABD", label: "Kurumsal filo odağı" },
            { value: "4 Bölüm", label: "Aracılık, lojistik & uyum" },
            { value: "Doğrudan RFQ", label: "Kontrat teklif akışı" },
          ],
        },
        {
          id: "sunbeam",
          num: "05",
          client: "ABD Güneş Enerjisi Platformu · WI & VA",
          year: "2026",
          title: "Veri Odaklı Güneş Enerjisi ve 275+ Sayfa SEO Platformu",
          metricBadge: "Enerji & SEO",
          description:
            "Wisconsin ve Virginia'daki konut ve ticari tesisler için geliştirilen güneş enerjisi web mimarisi ve programatik SEO altyapısı.",
          detail:
            "Duyarlı arayüz ve 3 aşamalı mühendislik sunumuyla birlikte 275+ Hub & Spoke SEO sayfasını ve posta kodu bazlı AI ön eleme akışını birleştirir.",
          stackLine: "Duyarlı Ön Yüz · 275+ Programatik SEO Sayfası · AI Talep Yönlendirme",
          screens: [
            {
              src: "/projects/sunbeam-1.jpg",
              caption: "Ana ekran — Veri odaklı güneş enerjisi mimarisi",
            },
            {
              src: "/projects/sunbeam-2.jpg",
              caption: "Metodoloji — Uydu haritalama ve tüketim verisi modellemesi",
            },
            {
              src: "/projects/sunbeam-3.jpg",
              caption: "Konut ve ticari tesisler için ayrılmış dönüşüm yolları",
            },
            {
              src: "/projects/sunbeam-4.jpg",
              caption: "3 aşamalı süreç: veri çıkarımı, sistem mimarisi, devreye alma",
            },
          ],
          problemTitle: "Proje Kapsamı",
          problemBody:
            "Konut ve ticari tesis taleplerini birbirinden ayıran kurumsal bir ön yüz ile bölgesel organik trafik toplayan ölçeklenebilir bir SEO yapısı hedeflendi.",
          stepsTitle: "Neler Yapıldı?",
          architectureSteps: [
            "Konut mülk sahipleri ve ticari tesisler için iki ayrı dönüşüm akışı oluşturdum.",
            "kW/s veri çıkarımı, uydu modellemesi ve devreye almayı anlatan 3 aşamalı metodolojiyi kurdum.",
            "Hub & Spoke yapısında 275+ dinamik programatik SEO sayfası ürettim.",
            "Posta kodu girişiyle ziyaretçiyi doğrudan AI asistanına yönlendiren form akışını bağladım.",
          ],
          outcomes: [
            { value: "275+ Sayfa", label: "Programatik SEO altyapısı" },
            { value: "2 Segment", label: "Konut & ticari tesis" },
            { value: "AI Yönlendirme", label: "Posta kodu bazlı akış" },
          ],
        },
      ],
      openSource: {
        badge: "Açık Kaynak · GitHub",
        title: "Maritime Safety Tracker — Denizcilik GPS ve SOS Uygulaması",
        repoName: "umutpulat46-ui/maritime-safety-tracker",
        repoUrl: "https://github.com/umutpulat46-ui/maritime-safety-tracker",
        ctaLabel: "GitHub'da İncele",
        description:
          "Küçük deniz araçları için kesintisiz arka plan GPS kaydı (workmanager + geolocator), batarya takibi, çevrimdışı SQLite (sqflite) veri saklama ve manuel SOS bildirimi içeren Flutter mobil uygulaması.",
        stack: ["Flutter", "Dart", "Geolocator GPS", "Workmanager", "SQLite (sqflite)"],
      },
    },
    process: {
      kicker: "Çalışma Düzeni",
      heading: "Bağımsız teslimat ve ekip içi uyumlu çalışma.",
      sub: "Projeleri hem tek başıma arayüzden canlı sunucu kurulumuna kadar uçtan uca üstlenebiliyor, hem de kurucular, tasarımcılar ve geliştiricilerden oluşan ekiplerin iş akışına doğrudan dahil olabiliyorum.",
      portraitCaption: "Antalya'dan Avrupa ve ABD saat dilimlerine uyumlu çalışıyorum.",
      points: [
        {
          num: "01",
          title: "Tek başına veya ekip içinde çalışma",
          body: "Bir web veya SEO projesini baştan sona tek başıma teslim edebildiğim gibi; mevcut bir ekibin Git akışına, ortak görev panosuna ve asenkron inceleme süreçlerine de rahatça uyum sağlarım.",
        },
        {
          num: "02",
          title: "Aktif ürün ve 3D arayüz geliştirme",
          body: "Şu anda rpmscore.com projesini aktif olarak geliştirirken; Three.js / WebGL 3D sahneler, Next.js App Router uygulamaları ve Supabase tabanlı sistemler üretiyorum.",
        },
        {
          num: "03",
          title: "Programatik SEO ve canlı sunucu kurulumu",
          body: "Ön yüz kodlamasının yanında 275–600+ sayfalık Hub & Spoke SEO kurgularını, Vercel dağıtımlarını, Linux VPS / Nginx ayarlarını ve WhatsApp/CRM entegrasyonlarını yürütüyorum.",
        },
      ],
    },
    background: {
      experienceHeading: "Deneyim & Eğitim",
      experienceSub:
        "Aktif ürün geliştirme, ABD ajans teslimatları, bağımsız projeler ve akademik eğitim.",
      entries: [
        {
          role: "Kurucu & Geliştirici",
          company: "RPM Score (rpmscore.com)",
          meta: "Aktif Geliştirme · ABD Pazarı",
          period: "2026 – Günümüz",
          summary:
            "Next.js 15 ve Vercel üzerinde 12 ABD araç dosyası, 3'lü karşılaştırma motoru ve canlı NHTSA geri çağırma sorgusu sunan otomotiv araştırma platformunun geliştirilmesi.",
          highlights: [
            "12 ABD araç dosyası, 11 statik karşılaştırma rotası ve 8 alıcı rehberi",
            "Canlı ABD DOT NHTSA güvenlik geri çağırma API entegrasyonu ve Vercel Blob CMS",
            "JSON-LD yapısal veri şemaları (Car, FAQPage, BreadcrumbList) ve uyumluluk altyapısı",
          ],
        },
        {
          role: "Kurucu & Web Sistemleri Tasarımcısı",
          company: "Ravion Digital Media LLC",
          meta: "Kendi ABD ajansım · Kapandı",
          period: "Mayıs – Ekim 2026",
          summary:
            "Ajansın şablon mağazası, yakıt lojistiği ve güneş enerjisi alanındaki B2B müşteri platformları ile 600+ SEO sayfasının kurulumu.",
          highlights: [
            "Hub & Spoke mimarisinde 600+ dinamik ve statik SEO sayfası",
            "100+ duyarlı sektörel şablon ve etkileşimli arayüz bileşeni",
            "VPS / Nginx sunucu yapılandırması, domain yönlendirme ve B2B kapsam dokümantasyonu",
          ],
        },
        {
          role: "Bağımsız Web & Ürün Geliştirici",
          company: "Freelance & Açık Kaynak Projeler",
          meta: "Web & Mobil",
          period: "2025 – Günümüz",
          summary:
            "Turizm, yerel işletmeler ve Foodactor, Maritime Safety Tracker gibi kendi ürünlerim için uçtan uca geliştirme.",
          highlights: [
            "Next.js 16, TypeScript ve Supabase ile tarif web uygulaması (Foodactor)",
            "Klinikler ve turizm işletmeleri için WhatsApp API ve CRM randevu entegrasyonları",
            "GitHub üzerinde Flutter ve SQLite tabanlı açık kaynak denizcilik GPS uygulaması",
          ],
        },
      ],
      educationLabel: "Eğitim",
      education: {
        degree: "Web Tasarımı ve Kodlama (Ön Lisans)",
        school: "Burdur Mehmet Akif Ersoy Üniversitesi",
        department: "Bucak Emin Gülmez Teknik Bilimler Meslek Yüksekokulu",
        status: "2. Sınıf · Devam Ediyor",
        details:
          "Odak alanlar: Kullanıcı Deneyimi (UX) Tasarımı, Web Mimarisi, Uygulamalı Programlama.",
      },
      craftHeading: "Yetenekler & Araçlar",
      craftSub: "Aktif projelerde kullanılan teknik altyapı.",
      tracks: [
        {
          title: "Ön Yüz, 3D & Web Uygulamaları",
          description: "Duyarlı arayüzler, Three.js / WebGL 3D bileşenler ve Next.js uygulamaları.",
          tools: "Next.js · TypeScript · React · Three.js / WebGL · Tailwind CSS · Supabase · Figma",
        },
        {
          title: "Programatik SEO & Mimari",
          description: "250–600+ sayfa ölçeğinde şablon yapısı, JSON-LD ve iç linkleme kurgusu.",
          tools: "Programmatic SEO · Hub & Spoke · JSON-LD · B2B Hunileri",
        },
        {
          title: "AI Destekli Operasyon",
          description: "Hızlı prototipleme, çok dilli içerik iş akışları ve düzenli teslimat.",
          tools: "Antigravity IDE · Cursor · Otomatik Node Betikleri · Kapsam Planlama",
        },
        {
          title: "Sunucu & Entegrasyonlar",
          description: "Canlı sunucu yapılandırması, domain yönetimi ve talep yönlendirme.",
          tools: "Vercel · Linux VPS · Nginx · Git/GitHub · WhatsApp API & CRM",
        },
      ],
    },
    contact: {
      kicker: "İletişim",
      heading: "Uzaktan pozisyonlar, ekip iş birlikleri ve web projeleri için ulaşabilirsin.",
      sub: "Doğrudan e-posta gönderebilir, LinkedIn'den bağlanabilir veya PDF özgeçmişimi indirebilirsin.",
      intentTitle: "Konu seç",
      intents: [
        {
          id: "role",
          label: "Uzaktan Pozisyon / Ekip İş Birliği",
          subject: "Uzaktan Rol / İş Birliği — Kenan Umut Pulat",
          bodyPrompt: "Merhaba Umut, uzaktan bir pozisyon veya ekip iş birliği hakkında görüşmek isteriz.",
        },
        {
          id: "project",
          label: "Web Sitesi / B2B Platform",
          subject: "Web Projesi Hakkında — Kenan Umut Pulat",
          bodyPrompt: "Merhaba Umut, yeni bir web projesi için kapsam görüşmek isteriz.",
        },
      ],
      sendEmail: "E-posta gönder",
      copyEmail: "Adresi kopyala",
      copiedEmail: "Kopyalandı",
      downloadCv: "CV İndir (PDF)",
      timezoneNote: "Antalya, Türkiye (UTC+3) · Avrupa ve ABD Doğu saati çalışma saatlerine uygun.",
    },
    footer: {
      rights: "Kenan Umut Pulat — Antalya, Türkiye",
      top: "En üste çık",
    },
  },
};
