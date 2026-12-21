// Used in both the Pages Function and React. Only include links relevant to the story.
const topics = [
  [/^connecter-flutterflow-xano-reservation$/, '/technologies/backend/xano/', 'Découvrir nos services Xano'],
  [/^bezan-ai-launch$/, '/services/ai-development/', 'Plan a multilingual AI feature'],
  [/^bezan-ai-multilingual/, '/blog/bezan-ai-launch/', 'Read the Bezan AI launch announcement'],
  [/^beyond-ai-chatbots/, '/projects/bezan-ai/', 'Explore the Bezan AI project'],
  [/^the-future-of-digital-healthcare/, '/projects/darman/', 'See the Darman healthcare app'],
  [/^the-hidden-businesses/, '/projects/findus/', 'Explore the FindUs directory'],
  [/^e-commerce-is-not/, '/projects/doch/', 'Explore a bilingual embroidery catalogue'],
  [/^structured-data-for-e-commerce/, '/services/ecommerce/', 'Plan your online store'],
  [/^(the-ai-model-race|what-gpt-6)/, '/services/rag-llm/', 'See how to test a document assistant'],
  [/^(ssr-vs-ssg|client-side-rendering|semantic-html|does-page-speed|how-to-add-json-ld)/, '/services/web/', 'Discuss a website build'],
  [/^system-architecture/, '/services/saas-development/', 'Plan a SaaS platform'],
  [/^why-we-/, '/portfolio/', 'Explore our work'],
];

export function articleNextStep(slug) {
  const match = topics.find(([pattern]) => pattern.test(slug));
  return match && { href: match[1], text: match[2] };
}
