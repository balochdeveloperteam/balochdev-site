import React, { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import BookCallButton from "../components/bookCall/BookCallButton";
import type { IconType } from "react-icons";
import Seo from "../seo/Seo";
import FaqAccordion from "../components/FaqAccordion";
import { capDescription, capTitle } from "../seo/seoFromData";
import { getStackLandingPage, isValidStackCategory, STACK_CATEGORY_LABELS } from "../data/stackLandings";
import { TECH_ICON_MAP } from "../data/technologyIcons";
import {
  TbBrain,
  TbBolt,
  TbRocket,
  TbApi,
  TbGauge,
  TbShieldCheck,
  TbSparkles,
  TbPuzzle,
  TbRobot,
  TbLayoutDashboard,
  TbBrowser,
  TbLock,
  TbFileText,
  TbCpu,
  TbGitBranch,
  TbBuilding,
  TbPackages,
  TbPhoto,
  TbCloud,
  TbUsers,
  TbActivity,
  TbMessageChatbot,
  TbPlugConnected,
} from "react-icons/tb";

const WHY_FALLBACK_ICONS: IconType[] = [TbSparkles, TbRocket, TbBrain, TbCpu];

function whyIconFor(title: string, index: number): IconType {
  const t = title.toLowerCase();
  if (/tool|api|function|schema|plugin/.test(t)) return TbApi;
  if (/latency|stream|cache|batch|ux|pattern/.test(t)) return TbActivity;
  if (/operational|budget|fallback|eval|realism|hook/.test(t)) return TbGauge;
  if (/safety|policy|harm|kill|gate|secure/.test(t)) return TbShieldCheck;
  if (/context|chunk|document|long/.test(t)) return TbFileText;
  if (/code|repo|pr|commit|review|convention|lint/.test(t)) return TbGitBranch;
  if (/tenant|procurement|azure|microsoft|governance/.test(t)) return TbBuilding;
  if (/multimodal|vision|image/.test(t)) return TbPhoto;
  if (/interop|connector|teams|sharepoint/.test(t)) return TbPlugConnected;
  if (/cloud|google-native|gcp/.test(t)) return TbCloud;
  if (/team|shared|human/.test(t)) return TbUsers;
  if (/batch|throughput|offline|pipeline/.test(t)) return TbPackages;
  return WHY_FALLBACK_ICONS[index % WHY_FALLBACK_ICONS.length];
}

function deliveryIconFor(tag: string): IconType {
  const t = tag.toLowerCase();
  if (/plugin|tool/.test(t)) return TbPuzzle;
  if (/agent|orchestr/.test(t)) return TbRobot;
  if (/web app|dashboard|portal/.test(t)) return TbLayoutDashboard;
  if (/chrome|extension/.test(t)) return TbBrowser;
  if (/\bapi\b/.test(t)) return TbApi;
  if (/oauth|sso|auth/.test(t)) return TbLock;
  if (/rag|doc|support|copilot/.test(t)) return TbMessageChatbot;
  if (/security|compliance/.test(t)) return TbShieldCheck;
  if (/batch|extraction|pipelin/.test(t)) return TbPackages;
  if (/review autom/.test(t)) return TbGitBranch;
  if (/test|fixture|ci/.test(t)) return TbBolt;
  if (/migration|legacy|modern/.test(t)) return TbRocket;
  if (/accelerat|branch|feature/.test(t)) return TbGitBranch;
  if (/developer portal|internal/.test(t)) return TbLayoutDashboard;
  return TbSparkles;
}

function introTileIconFor(label: string, index: number): IconType {
  return whyIconFor(label, index);
}

const DEFAULT_DELIVERY_SECTION_HEADING = "Integrations, APIs, and products — shipped with security in mind";

const CATEGORY_FOCUS_CHIPS: Record<string, string[]> = {
  ai: ["Agents", "RAG", "Edge APIs", "OAuth", "Observability", "CI/CD"],
  automation: ["Webhooks", "Queues", "Retries", "Secrets", "Monitoring", "Approvals"],
  frontend: ["Performance", "Accessibility", "SSR", "Tokens", "Testing", "DX"],
  backend: ["REST", "GraphQL", "Auth", "Observability", "Queues", "Security"],
  data: ["Postgres", "Indexes", "Backups", "Search", "Vectors", "Migrations"],
  nocode: ["CMS", "Themes", "SEO", "Performance", "Commerce", "Integrations"],
  ops: ["CI/CD", "Containers", "Edge", "Rollbacks", "SLOs", "Cost"],
  design: ["Systems", "Tokens", "Handoff", "A11y", "Visual QA", "Docs"],
};

const AI_DELIVERY_FOOTNOTE =
  "OAuth-connected assistants use least-privilege tokens, server-held secrets, and audited tool scopes — especially for CRMs, billing, and internal admin APIs. Large-scale rollouts get staged releases, tracing, and cost dashboards before traffic spikes.";

const DEFAULT_DELIVERY_FOOTNOTE =
  "Production integrations use environment-scoped secrets, staged rollouts, and observability hooks — BalochDev aligns SLIs with your hosting story before scaling traffic.";

function VendorIntroPanel({
  slug,
  panel,
  BrandIcon,
}: {
  slug: string;
  panel: { kicker: string; headline: string; tiles: { label: string; sub: string }[] };
  BrandIcon: IconType | null;
}) {
  const slugSafe = slug.replace(/[^a-z0-9-]/gi, "") || "vendor";
  return (
    <div className={`ndx-tech-landing__intro-panel ndx-tech-landing__intro-panel--${slugSafe}`}>
      <div className="ndx-tech-landing__intro-panel__header">
        <span className="ndx-tech-landing__intro-panel__brand" aria-hidden>
          {BrandIcon ? <BrandIcon size={26} /> : null}
        </span>
        <div>
          <span className="ndx-tech-landing__intro-panel__kicker">{panel.kicker}</span>
          <span className="ndx-tech-landing__intro-panel__title">{panel.headline}</span>
        </div>
      </div>
      <div className="ndx-tech-landing__intro-panel__tiles">
        {panel.tiles.map(({ label, sub }, index) => {
          const TileIcon = introTileIconFor(label, index);
          return (
            <div key={label} className="ndx-tech-landing__intro-panel__tile">
              <div className="ndx-tech-landing__intro-panel__tile-icon" aria-hidden>
                <TileIcon size={22} strokeWidth={1.65} />
              </div>
              <div className="ndx-tech-landing__intro-panel__tile-body">
                <span className="ndx-tech-landing__intro-panel__tile-label">{label}</span>
                <span className="ndx-tech-landing__intro-panel__tile-sub">{sub}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Related work illustrates a product problem, without implying a particular vendor was used.
const RELATED_WORK: Record<string, [string, string, string, string]> = {
  ai: ["ai-development", "AI development", "bezan-ai", "Bezan AI and multilingual chat"],
  automation: ["workflow-automation", "Workflow automation", "rimdan", "Rimdan document workflows"],
  frontend: ["web", "Web development", "doch", "DOCH bilingual catalogue"],
  backend: ["api-integrations", "API integrations", "iinta", "iinta membership and publishing"],
  data: ["saas-development", "SaaS development", "findus", "FindUs business directory"],
  design: ["ux-ui", "Product design", "shabash", "Shbash mobile shopping experience"],
  nocode: ["no-code-custom-code", "No-code and custom development", "doha-gardening", "Doha Gardening website"],
  ops: ["maintenance-support", "Maintenance and support", "mango-restaurant", "ManGo restaurant ordering"],
};

function XanoBuyerGuide() {
  return (
    <>
      <section className="ndx-tech-landing__section" aria-labelledby="xano-booking-example">
        <h2 id="xano-booking-example" className="ndx-h2 ndx-tech-landing__h2">
          Example workflow for a FlutterFlow booking app
        </h2>
        <div className="ndx-tech-landing__delivery-panel">
          <p className="ndx-group-sub ndx-tech-landing__prose-tight">
            A customer picks a time in FlutterFlow. Xano checks the user’s identity, confirms the slot is available,
            and saves the reservation. If two people pick the same slot, the backend accepts one booking and the app
            prompts the other customer to choose a new time.
          </p>
          <p className="ndx-group-sub ndx-tech-landing__prose-tight">
            Before handoff, test a successful booking, concurrent requests, and a customer attempting to view a
            reservation they don’t own. These checks cover what happens across the app, API, and database.
          </p>
        </div>
      </section>

      <section className="ndx-tech-landing__section" aria-labelledby="xano-french-heading" lang="fr">
        <h2 id="xano-french-heading" className="ndx-h2 ndx-tech-landing__h2">
          Vous cherchez un développeur Xano&nbsp;?
        </h2>
        <p className="ndx-group-sub ndx-tech-landing__prose">
          BalochDev peut créer ou corriger les API de votre application, connecter FlutterFlow ou Bubble à Xano,
          et préparer une migration de votre base de données. Pour obtenir un devis, décrivez votre application,
          les fonctionnalités à développer ou à corriger et votre délai.
        </p>
        <div className="ndx-hero-btns ndx-tech-landing__hero-actions">
          <Link to="/contact/" className="ndx-btn ndx-btn-primary">
            Demander un devis
          </Link>
        </div>
      </section>
    </>
  );
}

export default function TechnologyAiLanding() {
  const { category, slug } = useParams<{ category: string; slug: string }>();
  const categoryOk = !!(category && isValidStackCategory(category));
  const categoryLabel =
    categoryOk && category ? STACK_CATEGORY_LABELS[category as keyof typeof STACK_CATEGORY_LABELS] : "";

  const page = categoryOk && category && slug ? getStackLandingPage(category, slug) : null;
  const Icon = page?.iconKey ? (TECH_ICON_MAP[page.iconKey] ?? null) : null;

  const seoHead = useMemo(() => {
    if (!page || !slug || !category || !categoryLabel) return null;
    const named = page as typeof page & { name?: string };
    const recordName = typeof named.name === "string" ? named.name.trim() : "";
    const metaRaw = typeof page.metaTitle === "string" ? page.metaTitle.trim() : "";
    const headPart = recordName || (typeof page.title === "string" ? page.title.trim() : "");
    const titleSource = metaRaw || (headPart && categoryLabel ? `${headPart} ${categoryLabel} | BalochDev` : "");
    if (!titleSource) return null;
    const title = capTitle(titleSource, 60);
    const descRaw = (typeof page.description === "string" && page.description.trim()) || "";
    if (!descRaw) return null;
    const description = capDescription(descRaw, 155);
    const canonicalPath = `/technologies/${category}/${slug}`;
    return { title, description, canonicalPath };
  }, [page, slug, category, categoryLabel]);


  if (!page || !slug || !categoryOk || !category) {
    return (
      <section className="ndx-section ndx-page-rich" style={{ paddingTop: "3rem", paddingBottom: "3rem" }}>
        <div className="ndx-container">
          <h1 className="ndx-h1">Page not found</h1>
          <p className="ndx-lead" style={{ marginTop: "0.75rem" }}>
            This technology detail page does not exist — check the URL or browse all stack disciplines.
          </p>
          <Link to="/technologies/" className="ndx-btn ndx-btn-primary" style={{ marginTop: "1.25rem", display: "inline-flex" }}>
            All technologies
          </Link>
        </div>
      </section>
    );
  }

  const deliveryFootnote = category === "ai" ? AI_DELIVERY_FOOTNOTE : DEFAULT_DELIVERY_FOOTNOTE;
  const focusRow = CATEGORY_FOCUS_CHIPS[category] ?? [];
  const related = RELATED_WORK[category];
  const isXano = category === "backend" && slug === "xano";
  const heroTitle = "heroTitle" in page ? String(page.heroTitle) : page.metaTitle.replace(/\s—\sBalochDev$/, "");

  return (
    <section className="ndx-section ndx-page-rich ndx-tech-landing" style={{ paddingTop: "1.35rem", paddingBottom: "2.5rem" }}>
      {seoHead ? <Seo title={seoHead.title} description={seoHead.description} canonicalPath={seoHead.canonicalPath} /> : null}
      <div className="ndx-container">
        <nav className="ndx-tech-landing__crumb" aria-label="Breadcrumb">
          <Link to="/technologies/">Technologies</Link>
          <span aria-hidden className="ndx-tech-landing__crumb-sep">
            /
          </span>
          <span className="ndx-tech-landing__crumb-muted">{categoryLabel}</span>
          <span aria-hidden className="ndx-tech-landing__crumb-sep">
            /
          </span>
          <span>{page.title}</span>
        </nav>

        <header className="ndx-tech-landing__hero ndx-tech-landing__hero--split">
          <div className="ndx-tech-landing__hero-glow" aria-hidden />
          <div className="ndx-tech-landing__hero-copy">
            <h1 className="ndx-h1 ndx-tech-landing__h1">{heroTitle}</h1>
            <p className="ndx-lead ndx-tech-landing__lead">{page.heroLead}</p>
            <div className="ndx-hero-btns ndx-tech-landing__hero-actions">
              <Link to="/contact/" className="ndx-btn ndx-btn-primary">
                {isXano ? "Request a Xano quote" : "Discuss this stack →"}
              </Link>
              <Link to="/estimate/" className="ndx-btn">
                {category === "ai" ? "AI estimate" : "Project estimate"}
              </Link>
            </div>
          </div>
          <div className="ndx-tech-landing__hero-art">
            <div className="ndx-tech-landing__hero-icon-stage">
              {Icon ? <Icon className="ndx-tech-landing__hero-mega-icon" aria-hidden /> : null}
            </div>
          </div>
        </header>

        <div className="ndx-tech-landing__split ndx-tech-landing__split--intro">
          <div className="ndx-tech-landing__split-copy">
            <p className="ndx-tech-meta">How BalochDev uses it</p>
            <h2 id="balochdev-stack-approach" className="ndx-h2 ndx-tech-landing__h2">
              {page.seoTitle}
            </h2>
            <p className="ndx-group-sub ndx-tech-landing__prose">{page.seoBody}</p>
            {isXano && (
              <Link to="/blog/connecter-flutterflow-xano-reservation/" lang="fr" className="ndx-btn">
                Guide en français : connecter FlutterFlow à Xano →
              </Link>
            )}
          </div>
          {"introPanel" in page && page.introPanel ? (
            <VendorIntroPanel slug={slug} panel={page.introPanel} BrandIcon={Icon} />
          ) : (
            <div className="ndx-tech-landing__visual" aria-hidden="true">{Icon && <Icon size={64} />}</div>
          )}
        </div>

        <section className="ndx-tech-landing__section" aria-labelledby="why-heading">
          <p className="ndx-tech-meta">Why BalochDev uses it</p>
          <h2 id="why-heading" className="ndx-h2 ndx-tech-landing__h2">
            Where it earns space in our delivery stack
          </h2>
          <div className="ndx-tech-landing__why-grid">
            {page.why.map((w, index) => {
              const WhyIcon = whyIconFor(w.title, index);
              return (
                <div key={w.title} className="ndx-tech-landing__why-card">
                  <div className="ndx-tech-landing__why-card__icon" aria-hidden>
                    <WhyIcon size={20} strokeWidth={1.65} />
                  </div>
                  <div className="ndx-tech-landing__why-card__body">
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="ndx-tech-landing__section ndx-tech-landing__delivery-section" aria-labelledby="delivery-heading">
          <p className="ndx-tech-meta">What we build</p>
          <h2 id="delivery-heading" className="ndx-h2 ndx-tech-landing__h2">
            {"deliveryHeading" in page && typeof page.deliveryHeading === "string"
              ? page.deliveryHeading
              : DEFAULT_DELIVERY_SECTION_HEADING}
          </h2>
          <div className="ndx-tech-landing__delivery-panel">
            <p className="ndx-group-sub ndx-tech-landing__prose-tight ndx-tech-landing__delivery-panel__intro">{page.deliveryLead}</p>
            <ul className="ndx-tech-landing__delivery-list" aria-label="Things we ship with this stack">
              {page.deliveryTags.map((t) => {
                const DelIcon = deliveryIconFor(t);
                return (
                  <li key={t} className="ndx-tech-landing__delivery-row">
                    <span className="ndx-tech-landing__delivery-row__icon" aria-hidden>
                      <DelIcon size={18} strokeWidth={1.65} />
                    </span>
                    <span className="ndx-tech-landing__delivery-row__label">{t}</span>
                  </li>
                );
              })}
            </ul>
            <p className="ndx-tech-landing__fine ndx-tech-landing__delivery-panel__footnote">{deliveryFootnote}</p>
          </div>
        </section>

        {isXano && <XanoBuyerGuide />}

        <section className="ndx-tech-landing__section" aria-labelledby="faq-heading">
          <p className="ndx-tech-meta">FAQ</p>
          <h2 id="faq-heading" className="ndx-h2 ndx-tech-landing__h2">
            What buyers ask BalochDev before a build
          </h2>
          <div className="ndx-tech-landing__faq">
            <FaqAccordion items={page.faq} />
          </div>
        </section>

        <div className="ndx-tech-landing__logos" aria-label="Delivery focus areas">
          {focusRow.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>

        {related && (
          <section className="ndx-tech-landing__section" aria-labelledby="projects-heading">
            <h2 id="projects-heading" className="ndx-h2 ndx-tech-landing__h2">
              Related services and work
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
              <Link to={`/services/${related[0]}/`}>{related[1]} →</Link>
              <Link to={`/projects/${related[2]}/`}>{related[3]} →</Link>
              <Link to="/portfolio/">All projects →</Link>
            </div>
          </section>
        )}

        <div className="ndx-rich-cta-box ndx-tech-landing__cta">
          <div>
            <p className="ndx-tech-meta">Next step</p>
            <h2 className="ndx-h2" style={{ fontSize: "clamp(1.35rem, 3vw, 1.85rem)", marginTop: "0.35rem" }}>
              {category === "ai"
                ? "Tell us the workflow — we map models, tools, and timelines."
                : "Tell us the product surface — we map architecture, integrations, and timelines."}
            </h2>
          </div>
          <div className="ndx-hero-btns">
            <BookCallButton className="ndx-btn ndx-btn-primary">Book a call →</BookCallButton>
          </div>
        </div>

        <p className="ndx-tech-landing__back">
          <Link to="/technologies/">← Back to all technologies</Link>
        </p>
      </div>
    </section>
  );
}
