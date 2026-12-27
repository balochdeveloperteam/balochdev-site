export const practices = {
  ai: ['AI development','Which part of the task needs AI?', 'If a customer asks for an order total, look it up directly. If they describe a problem in their own words, language tools can help interpret it. Choose the smallest tool that can handle the uncertain part.'],
  build: ['Product development','What should a customer be able to finish?', 'A bakery catalogue, a shop checkout and a service booking app all start with browsing. The work changes when customers need stock checks, payments or an account they can return to.'],
  automate: ['Automation and integrations','Where does the same work happen twice?', 'Follow a single order from the original form to the people who act on it. If two systems need the same data, decide which one owns it and what to do when an update fails.'],
  design: ['Product design','Where do people lose their way?', 'Bring the screen where customers stop, a recent support question or a product that looks different across devices. The right work depends on whether the problem is a single decision, your visual identity or a repeated inconsistency.']
};

// Each example names a real, related project. The proposed tests are not client results.
export const specialties = {
  'ai-development': {
    group:'ai', title:'Custom AI development', project:'bezan-ai',
    intro:'We build multilingual AI tools for software teams. Bring one task, a few real questions and the answers your team would trust.',
    question:'Can the assistant answer in the customer’s language?',
    proof:'We built Bezan AI with Balochi alongside Persian, Arabic, Urdu and English. Its workspace combines chat with file and media tools. A request to convert a document can go straight to a converter. A question about the document needs a different path.',
    brief:'Take one support queue. Remove customer details, keep the original spelling, and have a speaker of each language write the answer they would accept. Include questions the assistant should leave unanswered.',
    test:'Run the same questions through your current process and the proposed assistant. Have reviewers mark each reply correct, unsupported or needing a handoff. Compare time and cost per accepted answer by language, including the time people spend correcting drafts.',
    cost:'A first trial can use one language and a small set of approved answers. Document search, new languages, app connections and ongoing model usage change the budget.',
    ask:'Which questions take your team the longest to answer?',guide:'ai-enabled-tools'
  },
  'ai-agents':{
    group:'ai',title:'AI agent development',project:'mango-restaurant',
    intro:'A software agent can prepare a change across tools. Decide which actions it may take and which need a person to approve them.',
    question:'Should an agent change a customer’s order?',
    proof:'For ManGo Restaurant we connected orders to Telegram notifications and Google Sheets. Those steps followed clear rules. An agent becomes useful if the next step involves interpreting a request such as “move my order to tomorrow”.',
    brief:'Give the agent read access to order details and a way to draft a change. Show the old and new dates to staff. Only an approved proposal should reach the ordering system.',
    test:'Send the same request twice, withdraw approval and change stock before approval. Count duplicate updates and unauthorised changes separately from successful requests. Keep the agent in draft mode until those cases are resolved.',
    cost:'The number of actions, connected tools, approval levels and recovery paths matters more than the length of the conversation.',
    ask:'Which decision should always stay with a member of staff?',guide:'workflow-automation'
  },
  'rag-llm':{
    group:'ai',title:'Document search and RAG development',project:'rimdan',
    intro:'Retrieval-augmented generation (RAG) helps an assistant search documents and show which version supports its answer.',
    question:'What happens when two policies disagree?',
    proof:'Rimdan DMS organises and tracks company documents. That is the starting point for reliable search. The following example describes an optional AI layer, separate from the delivered document system.',
    brief:'Index one approved folder. Keep the document date, access rules and section title with each passage. Show an excerpt beside the answer so a reader can open the original.',
    test:'Use an old policy, a current one and a restricted note. Ask staff in two roles the same question. Check the source, effective date and access level. Then ask a question no document answers and check that the assistant says so.',
    cost:'Scanned files, language coverage, updates, access rules and the number of sources determine indexing and maintenance costs.',
    ask:'Which document can your team treat as the final source?',guide:'rag'
  },
  chatbots:{
    group:'ai',title:'Customer support chatbot development',project:'bezan-ai',
    intro:'We design support chatbots that answer routine questions and pass exceptions to staff with enough context to continue the conversation.',
    question:'Can a customer get help without repeating themselves?',
    proof:'Bezan AI supports chat in Balochi and other languages. In a support setting, the next design question is what an employee receives when the conversation changes hands.',
    brief:'Choose a single channel and the most frequent questions. Connect a short list of approved answers. Give customers a visible way to ask for a person and pass on their preferred language and unresolved question.',
    test:'Replay anonymised enquiries with misspellings, language changes and missing order numbers. Check whether staff can pick up each handoff and count how often customers have to repeat a detail.',
    cost:'One website chat is a smaller build than a shared inbox across messaging platforms. Helpdesk connections and conversation volume affect ongoing fees.',
    ask:'What should your team see when a conversation is handed over?'
  },
  'voice-ai':{
    group:'ai',title:'Voice AI for appointment booking',project:'findus',
    intro:'Explore a voice assistant that collects a booking request, reads it back and lets the caller correct the details before confirmation.',
    question:'Did the caller say Tuesday or Thursday?',
    proof:'FindUs lets households in Karachi find and book tradespeople. Its booking flow illustrates the details that matter before a visit. The voice example below is a proposed extension, separate from the Android app.',
    brief:'Start with a call about one service. Confirm the day, time and area separately. If a caller changes a detail, repeat the corrected booking before requesting confirmation.',
    test:'Try consented sample calls with background noise, interruptions and similar place names. Compare the final booking fields with the caller’s intended values and record how often the system correctly asks for help.',
    cost:'Call minutes, supported languages, phone provider fees, booking connections and the fallback to staff determine the cost.',
    ask:'Which detail would be most costly to mishear?'
  },
  web:{
    group:'build',title:'Website design and development',project:'doha-gardening',
    intro:'We build business websites that help a visitor choose a service, inspect relevant work and send a useful enquiry from a phone.',
    question:'Can a visitor find the right gardener in Doha?',
    proof:'Doha Gardening separates new landscaping work from ongoing garden care. Visitors can see previous work and use the enquiry form after deciding which service fits their garden.',
    brief:'For a small site, start with the offer, proof and a contact route. Add a dedicated page when customers need different examples, prices or preparation for a particular service.',
    test:'Give someone a task such as arranging routine garden care. On a phone, check whether they reach the relevant example and submit a test request without having to explain the service twice.',
    cost:'A simple enquiry site starts at $200. A five or six page site, a multilingual catalogue, editing tools or online ordering needs its own estimate.',
    ask:'What is the first question a new visitor asks you?',plan:0
  },
  'android-app-development':{
    group:'build',title:'Android app development',project:'darman',
    intro:'From a first screen to a Google Play release, we design Android apps around a task someone can finish on a real device.',
    question:'What if a phone loses signal during booking?',
    proof:'Darman gives patients a way to compare doctors, book a consultation and connect by chat or video on Android. Booking and joining a call are separate moments that need clear status information.',
    brief:'Prototype the booking path first. Show whether a request is pending, confirmed or needs attention. Keep a way back to the appointment after the app closes.',
    test:'Disable the network after tapping confirm, reopen the app and restore the connection. Compare what the phone displays with the booking record. Repeating the tap should leave a single appointment.',
    cost:'Device support, offline work, notifications, video and release preparation all affect the estimate.',ask:'What must keep working when mobile data drops?',plan:1
  },
  'saas-development':{
    group:'build',title:'Custom SaaS development',project:'theory-of-you',
    intro:'Build subscription software around the work a customer returns to do. Decide which data belongs to each organisation before adding billing.',
    question:'What changes when a second company signs up?',
    proof:'Theory of You is an online academy with structured courses. Consider a version sold to several employers. Each one would need a separate roster, reporting access and rules for adding learners.',
    brief:'Give one organisation an admin account, invitations and a recurring task. Specify how access changes when someone leaves or a subscription lapses.',
    test:'Create two sample organisations with similarly named learners. Compare their exports and reports. Remove one user and verify that the remaining organisation can continue its work unchanged.',
    cost:'Billing rules, account migration, custom domains and separate reporting by customer influence the quote.',ask:'Which records must each organisation control?'
  },
  'mvp-development':{
    group:'build',title:'MVP development for a first launch',project:'findus',
    intro:'A minimum viable product should answer one business question. Agree on what you need to learn before deciding how many screens to build.',
    question:'Will a household book a tradesperson online?',
    proof:'FindUs shows the worker, labour price and expected arrival before a booking. Those details form a useful starting point for testing a new service marketplace.',
    brief:'Pilot one trade in one area. Show availability and price, accept a request and let a person assign the worker. Automated scheduling can wait until manual assignment becomes a bottleneck.',
    test:'Track how many visitors view a price, request a visit and complete it. Ask those who stop what information was missing. A high number of visits alone cannot answer the booking question.',
    cost:'A prototype, a working customer journey and a public marketplace require different levels of engineering. Quote the smallest phase that can test the decision.',ask:'What would convince you to fund the next version?',guide:'mvps',plan:1
  },
  'no-code-custom-code':{
    group:'build',title:'No-code and custom software integration',project:'mango-restaurant',
    intro:'Keep the spreadsheet or visual tool your team knows. Add custom code where rules, permissions or repeated work become difficult to manage.',
    question:'Which part can stay in a spreadsheet?',
    proof:'ManGo Restaurant uses Google Sheets for order records and Telegram for alerts. Staff can work with familiar tools while the order system handles the connection.',
    brief:'List which fields staff should edit and which should come from the ordering system. Keep payment or stock decisions in a controlled service and publish a useful view to the sheet.',
    test:'Rename a column in a test copy and replay an order. Check that the mismatch is reported and the original order stays available until the sheet is fixed.',
    cost:'Platform fees, custom connectors and data limits need to be compared with the cost of replacing the tool.',ask:'Which tool does your team want to keep?',plan:1
  },
  ecommerce:{
    group:'build',title:'E-commerce website development',project:'shabash',
    intro:'Build a storefront around product selection, payment confirmation and the work staff do after a sale.',
    question:'What does the shop see after a customer pays?',
    proof:'Shbash sells mobile accessories in Bahrain. Its storefront connects to an admin area, rewards and BenefitPay. Staff need to distinguish a placed order from a confirmed payment.',
    brief:'Model one product with variants. Record the order before handing off to payment and keep its status visible until payment is confirmed or cancelled.',
    test:'Use the payment provider’s test environment to complete, cancel and retry a purchase. Match each payment to one order and check that stock and rewards change only once.',
    cost:'Product imports, local payment methods, delivery zones and returns make a larger difference than the number of storefront screens.',ask:'How do you confirm an order is ready to ship?'
  },
  'workflow-automation':{
    group:'automate',title:'Business workflow automation',project:'mango-restaurant',
    intro:'Follow a single order from a customer form to a team alert and a permanent record. Automate the repeated steps and leave exceptions visible.',
    question:'Who finds out if the kitchen misses an order?',
    proof:'At ManGo Restaurant, BalochDev connected incoming orders with Telegram alerts and Google Sheets records. The alert tells staff to act. The record lets them look up what happened later.',
    brief:'Assign one order reference to all destinations. Keep separate delivery states for the alert and the record so staff can repeat only the failed step.',
    test:'Simulate a delayed notification while the record succeeds. Retry the alert and compare both destinations against the original order. Check for missing or duplicate records.',
    cost:'The number of steps, exception rules and retry requirements set the effort. Message providers may charge separately.',ask:'Which manual step is most often missed?',guide:'workflow-automation',plan:1
  },
  'api-integrations':{
    group:'automate',title:'API integration services',project:'shabash',
    intro:'Connect two systems that describe the same order differently. Agree on identifiers, status changes and ownership before synchronising live data.',
    question:'Which system owns the payment status?',
    proof:'The Shbash store in Bahrain connects a storefront, an admin system and BenefitPay. A payment reference has to stay associated with the right order as the customer returns to the store.',
    brief:'Map one order between the two systems. Specify currency, amount, order reference and every allowed status. Record a reason when incoming data cannot be matched.',
    test:'Use test transactions to compare delayed, repeated and out-of-order status updates. An older event should never undo a confirmed payment.',
    cost:'API documentation, access to a test account, rate limits and the work of matching historic IDs affect the estimate.',ask:'Which two systems should exchange data?',plan:1
  },
  'maintenance-support':{
    group:'automate',title:'Website and application maintenance',project:'rimdan',
    intro:'Start with the business task that must keep working after each update. Build a repeatable check and a recovery plan around it.',
    question:'Can staff still find yesterday’s document?',
    proof:'Rimdan DMS lets staff create, organise and retrieve documents. For a system like this, seeing a working login screen tells you little about whether documents are still usable.',
    brief:'Agree on a short list of critical tasks. Capture the current behaviour in a staging environment and rehearse restoring a known version before deploying a change.',
    test:'Create a sample file, update it, find it from another device and compare access for two staff roles before and after the release.',
    cost:'Maintenance is quoted separately. The number of environments, update frequency, response hours and recovery expectations determine the support plan.',ask:'Which failure would stop your team working?',plan:null
  },
  'ux-ui':{
    group:'design',title:'UX and UI design for websites and apps',project:'findus',
    intro:'Make important choices easier on a small screen. We prototype the task and check whether someone can complete it without coaching.',
    question:'What would you want to know before opening your door?',
    proof:'FindUs shows households in Karachi who is coming, the labour price and the expected arrival. These details help someone decide whether to book a home visit.',
    brief:'Sketch two versions of the booking screen. Put identity, total price and timing where a customer can compare them before submitting a request.',
    test:'Give both versions the same task. Ask participants to explain the price and arrival time before confirming. Record misunderstandings separately from the time it took to finish.',
    cost:'A single booking prototype is priced by the screens and states to test. User research, language variants and production implementation are separate decisions.',ask:'Where do customers ask for help or abandon a task?',plan:null
  },
  branding:{
    group:'design',title:'Brand identity and logo design',project:'doch',
    intro:'Turn a brand into a set of marks, colours and type styles that people can recognise across a website, a phone and a printed document.',
    question:'Will the identity travel between two languages?',
    proof:'DOCH presents Balochi embroidery in English and Balochi. The project shows how photography, regional collection names and two writing systems share a page without losing the character of the work.',
    brief:'Try the identity in a small avatar, an invoice and a bilingual page heading. Prepare dark and light logo variants and specify the safe space around each one.',
    test:'Put each mark on light, dark and photographic backgrounds. Reduce it to the smallest size you actually use and print a monochrome sample. Check that lettering and distinct shapes remain visible.',
    cost:'The quote depends on existing artwork, language variants, print formats and the number of applications in the brand guide.',ask:'Where does your current logo become difficult to read?',plan:null
  },
  'design-systems':{
    group:'design',title:'Design systems for product teams',project:'kebriya',
    intro:'Give designers and developers a shared set of components with rules for real content, empty states and changes in screen size.',
    question:'Does the same product look the same everywhere?',
    proof:'The Kebriya bakery project includes a catalogue, product pages and dashboard screens. A change to a cake name or availability needs to make sense in all three views.',
    brief:'Start with one product component and a set of type, spacing and colour values. Document its behaviour with a long name, missing photo, unavailable item and translated text.',
    test:'Render the same sample products on a narrow phone and a desktop across themes. Check label wrapping, keyboard focus and the visibility of disabled actions before adopting the component elsewhere.',
    cost:'Pricing follows the number of component states, platforms, themes and existing screens to migrate.',ask:'Which component is your team rebuilding most often?',plan:null
  }
};
