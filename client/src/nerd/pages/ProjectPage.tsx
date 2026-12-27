import { CaseStudy } from '../components/Stories';
import { useMemo } from "react";
import { useParams, Navigate } from "react-router-dom";
import projects from "../data/projects";
import { SITE_URL } from "../seo/siteSeo";
import { capDescription, capTitle } from "../seo/seoFromData";

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();


  const project = useMemo(() => projects.find((p) => p.slug === slug) ?? null, [slug]);

  const seoHead = useMemo(() => {
    if (!project || !project.slug) return null;
    const named = project as (typeof project) & { name?: string };
    const recordName = typeof named.name === "string" ? named.name.trim() : "";
    const displayName = recordName || (typeof project.title === "string" ? project.title.trim() : "");
    if (!displayName) return null;
    const title = capTitle(`${displayName} — Project | BalochDev`, 60);
    const descRaw =
      (typeof project.seoDescription === "string" && project.seoDescription.trim()) ||
      (typeof project.tagline === "string" && project.tagline.trim()) ||
      "";
    const canonicalPath = `/projects/${project.slug}/`;
    if (!descRaw) return {
      title,
      description: `${displayName} in the BalochDev project portfolio.`,
      canonicalPath,
      jsonLd: undefined,
    };
    const description = capDescription(descRaw, 155);
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: displayName,
      url: `${SITE_URL}${canonicalPath}`,
      description,
    };
    return { title, description, canonicalPath, jsonLd };
  }, [project]);

  if (!project) return <Navigate to="/portfolio/" replace />;


  return <CaseStudy key={slug} project={project} seoHead={seoHead}/>;
}
