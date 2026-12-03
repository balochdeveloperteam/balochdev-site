// Keep slugs stable. The route enumerator uses these keys to generate pages and the sitemap.
export const RESOURCE_PAGES = {
  'ai-enabled-tools': {
    label: 'AI-enabled tools',
    title: 'AI tools for business workflows',
    description: 'Plan an internal AI assistant or document tool. Choose the first workflow, set approval rules, and measure answer quality and time saved.',
    intro: 'An internal AI tool is most useful when it improves a specific task your team already repeats. Start with one job, such as drafting a support reply or turning a project brief into a draft specification. Define who reviews the result and which source material the tool can use.',
    sections: [
      {
        heading: 'Choose a task with a clear finish',
        body: 'Collect a small set of real examples and record what a good result looks like. A support draft might need an approved refund policy and a tone guide. A document generator might need a template and a list of mandatory fields. If reviewers disagree on the desired output now, resolve those differences before selecting a model.',
      },
      {
        heading: 'Protect the business workflow',
        body: 'Give the tool access only to the material it needs. Keep drafts inside your application and route external messages, price changes, and commitments through human review. Keep a record of what was generated and approved so a team member can correct mistakes without guessing where they came from.',
      },
      {
        heading: 'Decide what the pilot must prove',
        body: 'Measure the time from intake to approved output, how often reviewers need to rewrite an answer, and how the tool handles missing details. Test ambiguous instructions and cases with no allowed answer. Compare the results with the way the team works today before expanding the pilot.',
      },
    ],
    questions: [
      { question: 'Does an internal AI tool need a custom model?', answer: 'Usually a hosted model, a good template, and access to approved documents are enough for a first pilot. A specialized model becomes relevant if your evaluation shows a consistent gap that better inputs or a different model cannot address.' },
      { question: 'Can the tool work with company files?', answer: 'Yes, if the application has a defined way to import or retrieve them and respects each user’s access. Decide who can upload, inspect, and delete files before connecting the assistant to shared folders.' },
    ],
    service: { slug: 'ai-development', label: 'Custom AI development' },
    example: { path: '/estimate/', label: 'Try the BalochDev AI Estimate', detail: 'The estimator shows how a guided questionnaire turns project requirements into an initial estimate for review.' },
    related: ['rag', 'workflow-automation'],
  },
  rag: {
    label: 'RAG',
    title: 'Retrieval-augmented generation for company documents',
    metaTitle: 'RAG for Company Documents',
    description: 'Learn how retrieval-augmented generation connects an AI assistant to company documents, returns citations, and respects access permissions.',
    intro: 'Retrieval-augmented generation (RAG) lets an AI assistant look up relevant passages before answering. A well-built RAG system can cite an approved policy or manual so the reader can check its answer. It is a good fit when facts change and a team needs to know where a claim came from.',
    sections: [
      {
        heading: 'Prepare documents and access rules',
        body: 'Start with a small, maintained collection such as current policies or product manuals. Capture the document title, revision, owner, and access rules as metadata. Divide documents into passages that preserve the section heading and source link. Remove outdated copies or mark which version is authoritative.',
      },
      {
        heading: 'Retrieve evidence before drafting',
        body: 'Use keyword matching for exact codes and product names. Add vector search if users phrase questions differently from the source material. Filter results for the requesting user’s permissions before any text reaches the model. Ask the assistant to show the sources it used and to flag gaps rather than invent missing details.',
      },
      {
        heading: 'Test retrieval and answers separately',
        body: 'Write questions with known evidence, no answer, conflicting revisions, and restricted material. First verify that search returned the right passages. Then check whether the assistant quoted them accurately, linked to the source, and handled uncertainty. This separation helps you tell whether to improve search, the source documents, or answer generation.',
      },
    ],
    questions: [
      { question: 'Do I need a dedicated vector database for RAG?', answer: 'A small collection can often start with Postgres full-text search or pgvector. Evaluate retrieval on sample queries first. A dedicated service can make sense when you need more throughput, filtering, or search capabilities than your existing stack handles comfortably.' },
      { question: 'Does RAG eliminate incorrect answers?', answer: 'It gives the assistant evidence and makes answers easier to check. You still need citations, a path for unanswered questions, and regression tests when the document collection changes.' },
    ],
    service: { slug: 'rag-llm', label: 'RAG and LLM integration services' },
    example: { path: '/projects/rimdan/', label: 'See the Rimdan document workflow', detail: 'For an example of the document-management layer, see how Rimdan organizes trade records and status for different users.' },
    related: ['ai-enabled-tools', 'dashboards'],
  },
  'workflow-automation': {
    label: 'Workflow automation',
    title: 'Business workflow automation guide',
    description: 'Design a reliable CRM, spreadsheet, or order automation with clear triggers, approval steps, safe retries, and a plan for failed runs.',
    intro: 'Business workflow automation connects the steps between an event and its outcome. For example, a confirmed order can create a fulfillment record and notify the responsible team. Begin by writing down how the process runs today, including the handoffs and exceptions that people handle manually.',
    sections: [
      {
        heading: 'Map the trigger and the system of record',
        body: 'Identify the event that starts the work and the application that owns each important field. For order intake, the store may own the order number while the warehouse owns dispatch status. Record which steps can run automatically and who approves exceptions such as price changes, refunds, or incomplete customer details.',
      },
      {
        heading: 'Design for duplicate events and outages',
        body: 'Webhooks may arrive more than once or in a different order than expected. Use a stable event or order ID to prevent duplicate work. Retry temporary failures within a defined limit and send persistent failures to a review queue. Store enough context to replay a failed step without automatically repeating the steps that already succeeded.',
      },
      {
        heading: 'Choose the smallest tool that can own the job',
        body: 'A connector-based tool is often enough for one team and a few stable integrations. A custom service is worth considering when the workflow has complex rules, strict access boundaries, or important state transitions. Test a normal run, a repeated event, and a failed integration before handing the flow to operations.',
      },
    ],
    questions: [
      { question: 'What process should we automate first?', answer: 'Choose a repetitive handoff with a clear owner, predictable inputs, and a measurable result. A lead intake workflow or order notification is often easier to validate than an entire finance or support process.' },
      { question: 'What should the handover include?', answer: 'Ask for a diagram of the steps, the services and credentials the workflow needs, a record of failure cases, and instructions to pause, replay, or update it.' },
    ],
    service: { slug: 'workflow-automation', label: 'Workflow automation services' },
    example: { path: '/projects/mango-restaurant/', label: 'See the ManGo restaurant system', detail: 'The ManGo case study shows order tracking, Telegram notifications, and a Google Sheets integration in one operational workflow.' },
    related: ['dashboards', 'ai-enabled-tools'],
  },
  'marketplace-apps': {
    label: 'Marketplace apps',
    title: 'How to build a two-sided marketplace app',
    description: 'Scope a two-sided marketplace app around the first completed booking or order. Plan provider onboarding, search, payment, refunds, and support.',
    intro: 'A two-sided marketplace helps two groups complete a transaction, such as a customer booking a local professional. The first release needs a workable path from provider onboarding to discovery, a confirmed booking, and a way to resolve problems after the transaction.',
    sections: [
      {
        heading: 'Start with one category and one market',
        body: 'Pick a group you can recruit directly, such as tradespeople in a single city. Ask how customers currently choose a provider and which details affect a booking. Make onboarding collect those details first. Test search with realistic availability and prices so customers can find options they can act on.',
      },
      {
        heading: 'Define each step of the booking',
        body: 'Write down what happens when a request is made, accepted, canceled, completed, or disputed. Decide when customers pay, who can trigger a refund, and how providers are paid. Review the payment provider’s marketplace capabilities and supported regions before building a flow that depends on split payments.',
      },
      {
        heading: 'Build tools for the operator',
        body: 'Early marketplaces usually need manual oversight. Give staff a way to review listings, find a booking, inspect the event history, and contact the parties involved. Track successful bookings, cancellations, and the time it takes to accept a request. Each metric helps you find the part of the experience to improve next.',
      },
    ],
    questions: [
      { question: 'Does a marketplace MVP need a mobile app for both sides?', answer: 'Start where each group already works. Customers might need a mobile experience while providers can manage jobs in a responsive portal. Add another app when real usage shows that the extra surface is necessary.' },
      { question: 'How is a marketplace different from a storefront?', answer: 'A storefront sells goods or services from one business. A marketplace must coordinate independent providers, buyers, and platform operators, including who is responsible when a transaction changes or fails.' },
    ],
    service: { slug: 'saas-development', label: 'Custom SaaS and platform development' },
    example: { path: '/projects/findus/', label: 'See the FindUs marketplace', detail: 'FindUs helps people in Karachi discover local tradespeople, compare offers, and book help.' },
    related: ['mvps', 'dashboards'],
  },
  dashboards: {
    label: 'Dashboards',
    title: 'Custom business dashboards guide',
    description: 'Plan a business dashboard around the decisions people make. Define metrics, data freshness, access permissions, and useful alerts.',
    intro: 'A business dashboard brings together the information someone needs to make a repeatable decision. Start with questions such as which orders need attention or which documents still need approval. The questions determine the data and views more reliably than a list of charts.',
    sections: [
      {
        heading: 'Give each metric a clear owner and definition',
        body: 'Agree on the source, calculation, and time window for each number. For an order completion rate, decide whether canceled orders count and which timestamp puts an order in a period. Show the data’s last update time and let readers inspect the records behind the number when they need to reconcile a difference.',
      },
      {
        heading: 'Design different views for different responsibilities',
        body: 'A team lead may need status and exceptions, while an operator needs search, filters, and quick actions. Apply access rules on the server for both the screen and its exports. Test an account with limited permissions and confirm it cannot retrieve records belonging to another team or customer.',
      },
      {
        heading: 'Make exceptions easy to act on',
        body: 'Give each alert an owner, a reason, and a link to the affected records. Agree on how fresh the data needs to be before investing in live updates. Test realistically large result sets and compare totals against source data before using the dashboard for business decisions.',
      },
    ],
    questions: [
      { question: 'When is a custom dashboard worth building?', answer: 'A custom dashboard makes sense when several systems need to be combined, permissions differ by role, or users need to take action from the dashboard. A reporting tool may be quicker for read-only summaries from one source.' },
      { question: 'Do dashboards need real-time data?', answer: 'Use real-time updates for decisions that cannot wait, such as dispatching orders. Scheduled refreshes are often sufficient for periodic reporting. Display when the data was last refreshed either way.' },
    ],
    service: { slug: 'web', label: 'Web apps and dashboard development' },
    example: { path: '/projects/rimdan/', label: 'See the Rimdan document management system', detail: 'Rimdan brings trade documents, workflow status, and access for different roles together in one workspace.' },
    related: ['workflow-automation', 'marketplace-apps'],
  },
  mvps: {
    label: 'MVPs',
    title: 'MVP software development guide',
    description: 'Plan a minimum viable product around one user journey. Set acceptance criteria, release to a small audience, and decide what to build next.',
    intro: 'A minimum viable product (MVP) is a first working release that tests whether real users can complete one valuable task. Define the audience and the action you want to observe. For example, an early learning app might test whether beginners complete a quiz and return for another session.',
    sections: [
      {
        heading: 'Write the first user journey before the feature list',
        body: 'Describe how a user finds the product, starts the task, completes it, and knows it worked. Identify the riskiest assumption, such as whether users trust a provider they discover in the app. Use a prototype or facilitated test to learn about that assumption before committing to a broad build.',
      },
      {
        heading: 'Write acceptance criteria for a releasable version',
        body: 'Set a measurable result for each milestone and include failure states, basic accessibility, and any privacy obligations. Agree on the first platform, the accounts and data it needs, and how you will support users after release. Keep a list of later requests so they can be prioritized against feedback from the first users.',
      },
      {
        heading: 'Review how the pilot performed',
        body: 'Measure completion of the core task and record where users get stuck. Ask what they expected before watching usage numbers. A pilot can point to fixing onboarding, refining the product idea, or expanding a feature that people already use. Document what you learned before funding the next phase.',
      },
    ],
    questions: [
      { question: 'How is an MVP different from a prototype?', answer: 'A prototype tests understanding and workflow, often without a working backend. An MVP supports the chosen task with real users and enough operational support to learn from the release.' },
      { question: 'What should an MVP estimate cover?', answer: 'A useful estimate lists the initial user journey, platforms, integrations, milestone checks, deployment and handover, and any assumptions that could change the price.' },
    ],
    service: { slug: 'mvp-development', label: 'MVP development services' },
    example: { path: '/projects/codemaster-pro/', label: 'See CodeMaster Pro', detail: 'CodeMaster Pro centers on one practical learning task with offline Android quizzes for beginner programmers.' },
    related: ['marketplace-apps', 'ai-enabled-tools'],
  },
};
