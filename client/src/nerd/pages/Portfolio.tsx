import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import Seo from "../seo/Seo";
import { ORGANIZATION_GRAPH_ID, SITE_URL } from "../seo/siteSeo";
import { STATIC_PUBLIC_PAGES_SEO } from "../seo/staticPublicPagesSeo.js";
import { capDescription, metaTitleFromPublicBrief } from "../seo/seoFromData";
import projects, { type Project } from "../data/projects";
import portfolioVideo from "../../assets/BalochDevLogo/portfolio.mp4";
import AiEstimatePromo from "../components/AiEstimatePromo";
import BookCallButton from "../components/bookCall/BookCallButton";
import ImageLightbox from "../components/ImageLightbox";
import GooglePlayLink from "../components/GooglePlayLink";
import "./projectShowcase.css";

function ZoomIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M11 8.5v5M8.5 11h5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

/* ─── Static data ────────────────────────────────────────────────────────── */

const filters = [
  { id: "all",       label: "All projects" },
  { id: "client",    label: "Client delivery" },
  { id: "partner",   label: "Partner" },
  { id: "balochdev", label: "BalochDev" },
] as const;

const PORT_SEO = STATIC_PUBLIC_PAGES_SEO["/portfolio"];

const catLabel: Record<Project["category"], string> = {
  client:    "Client delivery",
  partner:   "Partner",
  balochdev: "BalochDev",
};

const process = [
  {
    num: "01",
    title: "Discovery & scoping",
    body: "We start with a focused call to understand your goals, constraints, and budget. We map the scope, identify risks, and produce a fixed-milestone plan — no surprises.",
  },
  {
    num: "02",
    title: "Design & prototype",
    body: "UI/UX mockups before a line of code is written. You review and approve every screen, so the build phase has zero ambiguity about what we are shipping.",
  },
  {
    num: "03",
    title: "Build in milestones",
    body: "We build in short, reviewable milestones with weekly demos. Code lives in your repository from day one. Staging environments are set up before anything reaches production.",
  },
  {
    num: "04",
    title: "Launch & handover",
    body: "We handle deployment, run pre-launch checks, and hand over full documentation, access credentials, and repo ownership. Post-launch support included.",
  },
];

const techCategories = [
  {
    label: "Frontend",
    items: ["React 18", "Next.js", "TypeScript", "Tailwind CSS", "Vite", "Redux Toolkit", "Framer Motion"],
  },
  {
    label: "Mobile",
    items: ["Flutter", "React Native", "Dart", "Expo", "Firebase Cloud Messaging"],
  },
  {
    label: "Backend & Database",
    items: ["Node.js", "Express.js", "Firebase", "Firestore", "Supabase", "PostgreSQL"],
  },
  {
    label: "Cloud & DevOps",
    items: ["Firebase Hosting", "Cloud Functions", "Cloudflare Workers", "GitHub Actions", "Vercel"],
  },
  {
    label: "Integrations & AI",
    items: ["Telegram Bot API", "Google Sheets API", "Stripe", "OpenAI", "Claude (Anthropic)"],
  },
  {
    label: "Auth & Security",
    items: ["Firebase Auth", "RBAC", "JWT", "OAuth 2.0", "Supabase Auth"],
  },
];

/* ─── Sub-components ─────────────────────────────────────────────────────── */

function ProjectCard({
  p,
  i,
  reduced,
  layout = "card",
}: {
  p: Project;
  i: number;
  reduced: boolean | null;
  layout?: "card" | "hero";
}) {
  const featured = layout === "hero";
  const gallery = p.images?.length ? p.images : p.cover ? [p.cover] : [];
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openGallery = () => {
    setLightboxIndex(0);
    setLightboxOpen(true);
  };

  return (
    <motion.article
      className={featured ? "ndx-case-card ndx-case-card--featured" : "ndx-case-card"}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.35, delay: reduced ? 0 : Math.min(i * 0.035, 0.25) }}
    >
      {p.cover && (
        <div className="ndx-case-card__art">
          <button type="button" className="ndx-case-card__image-button" aria-label={`View ${p.title} ${p.coverIsConcept ? "artwork" : "screenshots"}`} onClick={openGallery}>
            <img src={p.cover} alt="" loading="lazy" decoding="async" />
            <span className="ndx-case-card__zoom"><ZoomIcon /></span>
          </button>
          {p.coverIsConcept && <span className="ndx-concept-badge">Concept art</span>}
        </div>
      )}
      <div className="ndx-case-card__copy">
        <p className="ndx-case-card__meta">{[catLabel[p.category], p.industry, p.year].filter(Boolean).join(" · ")}</p>
        <h3>{p.title}</h3>
        <p className="ndx-case-card__summary">{p.tagline}</p>
        {p.underDevelopment && <p className="ndx-case-card__status">Under development</p>}
        {p.stack?.length ? (
          <ul className="ndx-case-card__stack" aria-label={`Technologies used on ${p.title}`}>
            {p.stack.slice(0, 4).map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
        ) : null}
        <div className="ndx-case-card__actions">
          {p.slug && <Link className="ndx-btn ndx-btn-primary" to={`/projects/${p.slug}/`}>View case study <span aria-hidden>↗</span></Link>}
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="ndx-btn">
              {p.previewRequiresAccess ? "Open team preview" : p.live ? "Visit project" : "Open preview"}
            </a>
          )}
          {p.androidUrl && <GooglePlayLink href={p.androidUrl} label={`${p.title} on Google Play`} newTab />}
        </div>
      </div>
      {lightboxOpen && (
        <ImageLightbox images={gallery} index={lightboxIndex} alt={p.title} onClose={() => setLightboxOpen(false)} onIndexChange={setLightboxIndex} />
      )}
    </motion.article>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function PortfolioPage() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<string>("all");

  const filtered = useMemo(
    () => (active === "all" ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  const featuredHero = useMemo(
    () => filtered.filter((p) => p.featuredHero),
    [filtered],
  );

  const gridProjects = useMemo(
    () => filtered.filter((p) => !p.featuredHero),
    [filtered],
  );

  const seoTitle = useMemo(() => metaTitleFromPublicBrief(PORT_SEO.metaTitle), []);

  const seoDescription = useMemo(() => capDescription(PORT_SEO.metaDescription), []);

  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: seoTitle,
      description: seoDescription,
      url: `${SITE_URL}${PORT_SEO.canonicalPath}`,
      author: { "@id": ORGANIZATION_GRAPH_ID },
    }),
    [seoTitle, seoDescription],
  );

  return (
    <>
      <Seo
        title={seoTitle}
        description={seoDescription}
        canonicalPath={PORT_SEO.canonicalPath}
        jsonLd={jsonLd}
      />
      <section className="ndx-section ndx-page-rich ndx-page-rich--apps" style={{ paddingTop: "1.65rem", paddingBottom: "3rem" }}>
      <div className="ndx-container">

        {/* ── Eyebrow ─────────────────────────────────────────────────── */}
        <motion.div
          className="ndx-rich-pill ndx-rich-pill--minimal"
          initial={reduced ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.5 }}
        >
          <span className="ndx-rich-pill-dot" aria-hidden />
          BD · Portfolio · {projects.filter((p) => p.live).length} live · {projects.length} total
        </motion.div>

        {/* ── Hero panel ───────────────────────────────────────────────── */}
        <div className="ndx-rich-hero">
          {/* Left — copy */}
          <div className="ndx-rich-hero__copy">
            <motion.h1 className="ndx-h1" initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.55 }}>
              Our projects
            </motion.h1>
            <motion.p className="ndx-lead" style={{ maxWidth: "52ch" }} initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.07 }}>
              Explore client work, language technology, and products we’re building at BalochDev.
            </motion.p>
            <motion.div className="ndx-rich-actions" initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.14 }}>
              <Link to="/proposal/" className="ndx-btn ndx-btn-primary">Start a project →</Link>
              <Link to="/estimate/" className="ndx-btn">AI estimate</Link>
            </motion.div>
          </div>

          {/* Right — video */}
          <motion.div
            className="ndx-rich-hero__viz"
            initial={reduced ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : 0.1 }}
          >
            <video
              autoPlay={!reduced}
              loop
              muted
              playsInline
              disablePictureInPicture
              style={{
                width: "100%",
                height: "100%",
                maxHeight: "min(85vh, 760px)",
                objectFit: "cover",
                borderRadius: "var(--ndx-radius-lg)",
                display: "block",
                pointerEvents: "none",
              }}
            >
              <source src={portfolioVideo} type="video/mp4" />
            </video>
          </motion.div>

          {/* Bottom stats row — spans both columns */}
          <motion.div
            className="ndx-portfolio-stats"
            style={{
              gridColumn: "1 / -1",
              borderTop: "1px solid var(--ndx-border)",
              paddingTop: "1.25rem",
              display: "flex",
              flexWrap: "wrap",
              gap: "0",
            }}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : 0.22 }}
          >
            {[
              { v: projects.filter((p) => p.live).length + "+", l: "Live projects",    s: "In production today" },
              { v: "1.5mo",                                      l: "Avg. delivery",   s: "MVP to production" },
              { v: "3+",                                         l: "Industries",       s: "Hospitality · EdTech · Logistics" },
              { v: "100%",                                       l: "Client ownership", s: "Code in your repo from day one" },
            ].map((stat, i, arr) => (
              <div
                key={stat.l}
                className="ndx-portfolio-stats__item"
                style={{
                  flex: "1 1 140px",
                  textAlign: "center",
                  padding: "0 1rem 0.25rem",
                  borderRight: i < arr.length - 1 ? "1px solid var(--ndx-border)" : "none",
                }}
              >
                <p className="ndx-portfolio-stats__value" style={{ fontSize: "1.85rem", fontWeight: 800, color: "var(--ndx-accent)", lineHeight: 1, marginBottom: "0.2rem" }}>
                  {stat.v}
                </p>
                <p style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--ndx-text)", marginBottom: "0.15rem" }}>{stat.l}</p>
                <p style={{ fontSize: "0.7rem", color: "var(--ndx-muted)", lineHeight: 1.4 }}>{stat.s}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Filter + project grid ────────────────────────────────────── */}
        <div className="ndx-rich-block" style={{ borderTop: "none", paddingTop: 0, marginTop: "1.75rem" }}>
          <div className="ndx-portfolio-filters" style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2rem", alignItems: "center" }}>
            <span style={{ fontSize: "0.78rem", color: "var(--ndx-muted)", fontFamily: "var(--ndx-font-sans)", marginRight: "0.25rem" }}>Filter:</span>
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActive(f.id)}
                aria-pressed={active === f.id}
                style={{
                  fontSize: "0.8125rem", fontWeight: 600, fontFamily: "var(--ndx-font-sans)",
                  padding: "0.45rem 1.05rem", borderRadius: 999, border: "1px solid", cursor: "pointer", transition: "all 0.18s",
                  background: active === f.id ? "var(--ndx-accent)" : "transparent",
                  borderColor: active === f.id ? "var(--ndx-accent)" : "var(--ndx-border)",
                  color: active === f.id ? "var(--ndx-accent-ink)" : "var(--ndx-muted)",
                }}
              >
                {f.label}
                <span style={{ marginLeft: "0.4rem", fontSize: "0.7rem", opacity: 0.7, fontFamily: "var(--ndx-font-mono)" }}>
                  {f.id === "all" ? projects.length : projects.filter((p) => p.category === f.id).length}
                </span>
              </button>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {featuredHero.map((p, i) => (
              <ProjectCard key={p.slug ?? p.title} p={p} i={i} reduced={reduced} layout="hero" />
            ))}
            <div className="ndx-case-grid">
              {gridProjects.map((p, i) => (
                <ProjectCard key={p.slug ?? p.title} p={p} i={i + featuredHero.length} reduced={reduced} />
              ))}
            </div>
          </div>
        </div>

        <AiEstimatePromo />

        {/* ── How we deliver ───────────────────────────────────────────── */}
        <div className="ndx-rich-block ndx-glass-section" style={{ marginTop: "3rem" }}>
          <p className="ndx-rich-pill ndx-rich-pill--minimal" style={{ marginBottom: "1.1rem" }}>
            <span className="ndx-rich-pill-dot" aria-hidden />
            Our process
          </p>
          <h2 className="ndx-h2" style={{ maxWidth: "36rem", marginBottom: "0.65rem" }}>
            How every project <em>gets shipped.</em>
          </h2>
          <p style={{ fontSize: "0.9rem", color: "var(--ndx-muted)", maxWidth: "46rem", marginBottom: "1.75rem", lineHeight: 1.65 }}>
            The same four-phase approach on every engagement — whether it is a one-month MVP or a six-month production platform. No surprises, no scope creep, no mystery invoices.
          </p>
          <div className="ndx-portfolio-process-grid">
            {process.map((step, i) => (
              <motion.div
                key={step.num}
                className="ndx-card"
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.38, delay: reduced ? 0 : 0.08 * i }}
              >
                <p style={{ fontSize: "0.65rem", fontWeight: 800, letterSpacing: "0.12em", color: "var(--ndx-accent)", fontFamily: "var(--ndx-font-mono)", marginBottom: "0.5rem" }}>
                  {step.num}
                </p>
                <h3 style={{ fontSize: "0.9375rem", fontWeight: 700, color: "var(--ndx-text)", marginBottom: "0.5rem" }}>{step.title}</h3>
                <p style={{ fontSize: "0.8125rem", color: "var(--ndx-muted)", lineHeight: 1.65 }}>{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Technologies we use ──────────────────────────────────────── */}
        <div className="ndx-rich-block">
          <p className="ndx-rich-pill ndx-rich-pill--minimal" style={{ marginBottom: "1.1rem" }}>
            <span className="ndx-rich-pill-dot" aria-hidden />
            Technology stack
          </p>
          <h2 className="ndx-h2" style={{ maxWidth: "36rem", marginBottom: "0.65rem" }}>
            What we build <em>with.</em>
          </h2>
          <p style={{ fontSize: "0.9rem", color: "var(--ndx-muted)", maxWidth: "46rem", marginBottom: "1.75rem", lineHeight: 1.65 }}>
            Modern, production-proven tools — the same stack on small builds and large ones. No technology is added to a pitch deck without being used in production.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
            {techCategories.map((cat, i) => (
              <motion.div
                key={cat.label}
                className="ndx-card"
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.38, delay: reduced ? 0 : 0.06 * i }}
              >
                <p style={{ fontSize: "0.65rem", fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ndx-accent)", fontFamily: "var(--ndx-font-mono)", marginBottom: "0.65rem" }}>
                  {cat.label}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                  {cat.items.map((item) => (
                    <span key={item} style={{
                      fontSize: "0.72rem", fontWeight: 500,
                      background: "color-mix(in srgb, var(--ndx-bg) 60%, var(--ndx-bg-elev))",
                      border: "1px solid var(--ndx-border)",
                      borderRadius: 4, padding: "0.15rem 0.45rem",
                      color: "var(--ndx-text)",
                    }}>
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Why clients choose us ────────────────────────────────────── */}
        <div className="ndx-rich-block">
          <p className="ndx-rich-pill ndx-rich-pill--minimal" style={{ marginBottom: "1.1rem" }}>
            <span className="ndx-rich-pill-dot" aria-hidden />
            Why BalochDev
          </p>
          <h2 className="ndx-h2" style={{ maxWidth: "36rem", marginBottom: "1.5rem" }}>
            What makes us <em>different.</em>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
            {[
              {
                title: "Cost-optimised by default",
                body: "We analyse your infrastructure before we write a line. The ManGo restaurant system runs at under $1/month on Firebase's free tier — without compromising reliability or features.",
              },
              {
                title: "You own everything, always",
                body: "Code lives in your GitHub from the first commit. We sign no NDAs to retain access, we carry no licensing claims, and we hand over all credentials at handoff.",
              },
              {
                title: "Senior engineers, not outsourcing",
                body: "The developers you meet in the kickoff call are the ones writing code on week six. No shuffling to a junior bench mid-project.",
              },
              {
                title: "Mission-driven team",
                body: "Alongside client work, we are actively advancing Balochi language technology — keyboards, browsers, AI models. That dual focus keeps our standards high.",
              },
              {
                title: "Integrations are a strength",
                body: "From Telegram bots and Google Sheets to Stripe and AI chatbots — we have shipped complex third-party integrations on every project. Nothing is left as an afterthought.",
              },
              {
                title: "Transparent from day one",
                body: "Fixed milestones, weekly demos, staging before production. Every deliverable is visible before it reaches you, and every invoice is agreed before it is raised.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="ndx-card"
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.38, delay: reduced ? 0 : 0.06 * i }}
              >
                <h3 style={{ fontSize: "0.9375rem", fontWeight: 700, color: "var(--ndx-text)", marginBottom: "0.5rem" }}>{item.title}</h3>
                <p style={{ fontSize: "0.8125rem", color: "var(--ndx-muted)", lineHeight: 1.65 }}>{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Bottom CTA ───────────────────────────────────────────────── */}
        <div
          className="ndx-rich-block ndx-glass-section"
          style={{ marginTop: "3rem", textAlign: "center" }}
        >
          <h2 className="ndx-h2" style={{ maxWidth: "38rem", margin: "0 auto 0.7rem" }}>
            Have a project in mind?
          </h2>
          <p className="ndx-group-sub" style={{ maxWidth: "36rem", margin: "0 auto 1.6rem" }}>
            Tell us what you need to build. We will tell you honestly whether we are the right team — and what it would realistically take.
          </p>
          <div className="ndx-rich-actions" style={{ justifyContent: "center" }}>
            <Link to="/proposal/" className="ndx-btn ndx-btn-primary">Send a proposal</Link>
            <Link to="/estimate/" className="ndx-btn">AI estimate</Link>
            <BookCallButton className="ndx-btn">Book a call</BookCallButton>
          </div>
        </div>

      </div>
    </section>
    </>
  );
}
