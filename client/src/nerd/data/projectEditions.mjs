// Titles, cover notes and chapters are specific to the work shown.
// Concept directions are deliberately described as proposals.
export const editions = {
  kebriya: [
    'Kebriya bakery website and product catalogue', 'The bakery counter',
    'A customer can browse cakes on a phone. The bakery team has a separate view for the catalogue.',
    ['Start at the counter', 'Someone choosing a birthday cake wants to see the choices before reading about the bakery. On Kebriya’s opening screen, a cake and two routes into the catalogue answer that first question.'],
    ['A closer look', 'On a laptop the product has room beside the navigation. On a phone, the photograph and the next step share one narrow column. Open the two screens together to compare the order of information.'],
    ['Behind the display', 'The team also needs a working view of the products. The dashboard separates that job from the customer’s experience of browsing the counter.']
  ],
  'doha-gardening': [
    'Doha Gardening landscaping website', 'Doha, Qatar',
    'One garden needs regular care. Another needs a new layout. Both visits start on the same website.',
    ['Two kinds of visit', 'A homeowner asking for regular care has a different brief from someone starting with bare ground. The service pages distinguish garden maintenance from landscaping work.'],
    ['See the garden first', 'Pictures of completed work give visitors something concrete to point to. A customer can refer to an example when explaining what they want for their own space.'],
    ['From idea to enquiry', 'The contact form gives the team a place to start the conversation. The garden, the work and the timing can be discussed before anyone commits to a visit.']
  ],
  rimdan: [
    'Rimdan document management system', 'The document desk',
    'A trade document needs a home, a status and a way back to it. Rimdan brings those three things together.',
    ['Which copy counts?', 'A file name is a poor way to tell whether a document is current. Rimdan gives each document a record so staff can look up the item and check its status together.'],
    ['Find it again', 'The workspace brings creation, organisation and retrieval into one flow. Someone returning to an older file can start with a search instead of asking the person who filed it.'],
    ['Who can open it?', 'The document may be needed on a phone as well as a desktop. Access controls determine who can work with it on either screen.']
  ],
  darman: [
    'Darman Android telemedicine app', 'The patient view',
    'Choose a doctor, book a consultation and return to it later. Darman keeps those steps together on Android.',
    ['Before the appointment', 'A name alone tells a patient very little. Specialty, fees and reviews on the doctor profile give a patient a basis for choosing whom to book.'],
    ['Time to talk', 'Once a patient books, the task changes from comparing doctors to getting in touch. Video and chat are available inside the app, so the patient can stay in Darman.'],
    ['After the call', 'A patient can revisit past consultations. Keeping that history separate from the doctor directory gives a returning patient a direct way back to an earlier visit.']
  ],
  findus: [
    'FindUs home services marketplace in Karachi', 'Karachi, Pakistan',
    'Compare local tradespeople, see what labour costs and follow the visit from request to arrival.',
    ['Who is coming?', 'Choosing a tradesperson means weighing more than distance. FindUs shows worker identity, labour price and expected arrival time before a household requests a visit.'],
    ['Between booking and arrival', 'The most useful detail changes once the request is in. Progress updates distinguish a worker preparing for the visit from one arriving at the address.'],
    ['When the job ends', 'The app provides a way to ask for help after the visit. The customer can return to the service they used to book the job.']
  ],
  'bezan-ai': [
    'Bezan AI multilingual assistant for Balochi', 'Balochi and beyond',
    'A Balochi question can begin in the same workspace as a Persian document or an English prompt.',
    ['Start in Balochi', 'Language shapes the first interaction. Bezan puts Balochi alongside Persian, Arabic, Urdu and English so people can begin in the language they use for the task.'],
    ['Choose the output', 'A question belongs in chat. A visual brief belongs in the image or video tools. The workspace lets the person pick the kind of output they need.'],
    ['Finish the file', 'Removing a background or converting a file is a different job from drafting an idea. Dedicated utilities give those jobs their own controls.']
  ],
  'baloch-mart': [
    'Baloch Mart order and delivery concept', 'Concept sketch',
    'A proposed order desk for several BalochDev products. The illustration shows the idea before release.',
    ['One place for an order', 'The design question is what happens when an order starts in one product and a different team handles delivery. The proposal gives fulfilment and support a shared order record.'],
    ['A route to plan', 'The proposed network connects dispatch in Karachi and Quetta with destinations including Gwadar, Chabahar and Iranshahr. Availability still needs to be established for each route.'],
    ['Before a rollout', 'A useful first trial would follow one order through dispatch, delivery and a support question. The test is whether the support team can trace it back to its original product.']
  ],
  'balochdev-app': [
    'BalochDev mobile companion concept', 'Early concept',
    'A study of how a client might return to a conversation with the studio on a phone. This app is still in planning.',
    ['A small first task', 'A client may leave a desktop after sending a project brief. What would they want to see when they pick up their phone? A reference to that same request is one possible starting point.'],
    ['A screen to test', 'The artwork explores a visual direction. A future prototype could test whether someone can find a saved request without entering their project details again.'],
    ['Available today', 'The website already provides a contact form and a project brief. Clients can use those now while the mobile concept is being explored.']
  ],
  'codemaster-pro': [
    'CodeMaster Pro offline Android coding quizzes', 'A short practice session',
    'A few quiet minutes are enough to try a coding question. CodeMaster Pro keeps practice available offline.',
    ['Choose a language', 'A beginner working on web pages can start with HTML or CSS. JavaScript, Python and C++ offer other paths through the quiz collection.'],
    ['One question at a time', 'Short quizzes make it possible to practise away from a development computer. Offline access matters when the spare moment comes without a connection.'],
    ['Come back tomorrow', 'The progress view gives a learner a way to review earlier practice and decide which topic to revisit.']
  ],
  soroz: [
    'Suroz AI multilingual music studio', 'Sound and language',
    'A studio in development for turning a mood, a lyric or an instrument choice into a musical idea.',
    ['Where a song begins', 'A creator might have a line of text, a mood or a particular instrument in mind. Suroz explores those starting points in a multilingual music interface.'],
    ['A place for local sound', 'Balochi and coastal folk traditions are part of the design brief. The instrument vocabulary includes the dambora, suroz and doholl.'],
    ['From idea to listening', 'The Drift explores capturing an initial idea. The studio and listening views give the creator a place to return to a draft as the product develops.']
  ],
  'mango-restaurant': [
    'ManGo restaurant and kitchen order software', 'The kitchen queue',
    'A new order reaches the kitchen, the rider and the customer at three different moments.',
    ['The first ticket', 'A new order enters the kitchen queue and sends a Telegram alert. The kitchen can start preparing food while a second record goes to Google Sheets for the office.'],
    ['Ready means something', 'Marking an order ready tells the rider it is time for pickup. Firestore keeps the kitchen and delivery views in sync, and Firebase Cloud Messaging carries the alert.'],
    ['The customer’s copy', 'A unique tracking link lets diners check their order without creating an account. Staff keep their own role-specific controls for changing its status.']
  ],
  'theory-of-you': [
    'Theory of You online AI learning platform', 'The first project',
    'A course in AI foundations gives beginners a sequence of lessons, practical projects and a record of progress.',
    ['What comes first?', 'A beginner confronted with a long list of tools still needs a first task. Instructors organise the course into weeks, chapters and lessons with a project at each milestone.'],
    ['Build before moving on', 'Each section leads to practical work. The platform uses completion of earlier steps to determine what the learner can open next.'],
    ['A record of progress', 'The student dashboard connects an individual lesson to the wider course. Progress tracking and completion certificates give the learner a record beyond the final exercise.']
  ],
  doch: [
    'DOCH bilingual Balochi embroidery website', 'A stitch atlas',
    'A collection of Balochi embroidery organised by region, with the story of each tradition in Balochi and English.',
    ['Read the stitches', 'A photograph can show a pattern without explaining its origins. The collections use Makrani, Rakhshani and Kalati traditions as routes into the work.'],
    ['Two ways to read', 'The English and Balochi views carry the story of the techniques and materials. Readers can switch languages while exploring the craft.'],
    ['Keep the conversation', 'Feature Your Dress invites people to contribute to the collection. Buyers can continue an order on WhatsApp, where the community already speaks with the makers.']
  ],
  iinta: [
    'iinta.ca magazine and Shopify marketplace', 'The editorial desk',
    'A magazine, a shop and a membership programme share the same front door at iinta.ca.',
    ['An issue or an item?', 'Someone arriving for a story should be able to find a magazine issue as easily as a shopper finds a product. The main navigation gives both a place to start.'],
    ['Organise the shelves', 'A custom Liquid storefront groups more than twenty subject areas in a large menu. A reader can move directly into a section without scrolling through an entire catalogue.'],
    ['A reason to return', 'My Union Rewards gives members a dedicated destination. Marketplace checkout supports Apple Pay, Google Pay and PayPal.']
  ],
  'toledo-locks': [
    'Toledo Locks B2B hardware catalogue', 'The buyer’s desk',
    'A distributor’s catalogue needs to work at a desk, on the road and in a purchasing meeting.',
    ['Start with the hardware', 'With more than 350 items, a buyer who already knows the category needs a shortcut. Category navigation leads straight into the relevant part of the range.'],
    ['Two ways to compare', 'A grid puts product photographs first. A list gives buyers a denser way to move through the inventory when they already know what they need.'],
    ['Take the catalogue along', 'The PDF catalogue gives purchasing teams a reference they can use offline or share with colleagues after a visit.']
  ],
  shabash: [
    'Shbash online accessories store in Bahrain', 'Bahrain',
    'A phone case can be a quick guest purchase or the start of a rewards account. Shbash supports both.',
    ['A drop worth browsing', 'Shbash groups mobile accessories into curated releases. The storefront supports Arabic and English, with prices in Bahraini dinars.'],
    ['Pay locally', 'BenefitPay sits alongside Apple Pay and cards. After checkout, Track Your Drop lets a guest check an order without signing up.'],
    ['The next purchase', 'Members can see rewards linked to their activity. The team manages loyalty alongside stock, orders and support in its own dashboard.']
  ]
};
