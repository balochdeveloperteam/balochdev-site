import { editions } from '../data/projectEditions.mjs';
import { CaseStudy } from '../components/Stories';
import { useMemo } from "react";
import { useParams, Navigate } from "react-router-dom";
import projects from "../data/projects";
import { ORGANIZATION_GRAPH_ID, SITE_URL } from "../seo/siteSeo";
import { capDescription, capTitle } from "../seo/seoFromData";

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();


  const project = useMemo(() => projects.find((p) => p.slug === slug) ?? null, [slug]);

  const seoHead = useMemo(() => {
    if (!project || !project.slug) return null;
    const [subject, , intro] = editions[project.slug];
    const title = capTitle(subject + ' | BalochDev', 60);
    const description = capDescription(intro, 155);
    const canonicalPath = `/projects/${project.slug}/`;
    const url = SITE_URL + canonicalPath;
    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CreativeWork",
          "@id": url + "#work",
          name: subject, url, description, inLanguage: "en",
          creator: { "@type": "Organization", "@id": ORGANIZATION_GRAPH_ID, name: "BalochDev", url: SITE_URL + "/" },
          image: new URL(project.cover!, SITE_URL).href,
          genre: project.coverIsConcept ? "Product concept" : "Software case study",
          isPartOf: { "@type": "CollectionPage", url: SITE_URL + "/portfolio/" },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: ["Home", "Portfolio", project.title].map((name, i) => ({
            "@type": "ListItem", position: i + 1, name,
            item: [SITE_URL + "/", SITE_URL + "/portfolio/", url][i],
          })),
        },
      ],
    };
    return { title, description, canonicalPath, jsonLd };
  }, [project]);

  if (!project) return <Navigate to="/portfolio/" replace />;
  return <CaseStudy key={slug} project={project} seoHead={seoHead}/>;
}
