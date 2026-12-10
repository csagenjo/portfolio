// Additional projects: 14 proyectos anteriores (2009–2018).
// Copy de las tarjetas (tag, nombre, rol): la página publicada
// csagenjo.figma.site/additional-projects (04/12). Resumen y textos de cada
// imagen: las diapositivas del prototipo de galería (Figma "Carol Sanchez >
// Additional projects", página Selected projects), palabra por palabra.
// Imágenes: las originales de cada diapositiva (sin el recorte del prototipo),
// recortadas a su contenido y encajadas en 16:9 con fondo transparente; los
// tableros con varias pantallas se parten en varias imágenes (10/12). Las diapositivas de vídeo quedan fuera hasta tener
// los archivos (pending). Vídeos: copias ligeras (H.264, sin audio) de
// _Portfolio/06 Additional projects/Videos web.
//
// group = el grupo de "By sector" (5 grupos, un color de post-it cada uno).
// Adif ("Transport & Public sector") va en Public sector: un post-it solo
// puede estar en un sitio.

const img = import.meta.glob('../assets/additional-projects/*.webp', { eager: true, import: 'default' });
// Cada diapositiva del prototipo puede dar varias imágenes (slug-NN-1, -2…):
// los tableros anchos o altos se parten en piezas que llenan el 16:9 del visor.
const pics = (slug, n) => {
  const prefix = `../assets/additional-projects/${slug}-${String(n).padStart(2, '0')}-`;
  return Object.keys(img).filter((k) => k.startsWith(prefix)).sort().map((k) => img[k]);
};
const vids = import.meta.glob('../assets/additional-projects/video-*.mp4', { eager: true, import: 'default' });
const vid = (name) => vids[`../assets/additional-projects/video-${name}.mp4`];
const poster = (name) => img[`../assets/additional-projects/video-${name}-poster.webp`];

export const SECTOR_GROUPS = [
  { id: 'fintech', label: 'Fintech & Banking', color: 'primary' },
  { id: 'logistics', label: 'Logistics & Transport', color: 'warning' },
  { id: 'public', label: 'Public sector', color: 'tertiary' },
  { id: 'education', label: 'Education', color: 'success' },
  { id: 'other', label: 'Retail, Health & Real estate', color: 'secondary' },
];

// Grupos de "By role": los roles tal como están publicados.
export const ROLE_GROUPS = [
  'UX Designer',
  'Sr UX Designer',
  'Sr UX and Service Designer',
  'UX/Product Designer',
  'Service Design Master Program',
];

// Tercer valor: el nombre del vídeo (video-<nombre>.mp4) o true si aún no está.
// Cuarto valor opcional: un texto propio por imagen ({ title, text }), cuando
// una diapositiva se parte en varias pantallas con explicación distinta.
const slides = (slug, list) => list.map(([title, text, video, parts], i) => {
  if (!video) return { title, text, images: pics(slug, i + 1), parts };
  if (video === true) return { title, text, pending: true };
  return { title, text, video: vid(video), poster: poster(video) };
});

export const PROJECTS = [
  {
    id: 'bbva', name: 'BBVA', tag: 'Fintech & Banking', group: 'fintech',
    role: 'Sr UX Designer', org: 'Globant', year: '2018', yearSort: 2018,
    summary: 'Redesigned key mobile banking journeys to support a scalable product architecture.',
    slides: slides('bbva', [
      // Imágenes del PDF original Product-Detail_UY (10/12). Textos de la 2.ª: anotaciones del PDF.
      ['Debit cards (Uruguay)', 'Multi-currency card management Card details and limit management on 320px screens, supporting multiple payment currencies beyond the Spanish app requirements', false, [
        null,
        { title: 'Debit cards (Uruguay) · States and errors', text: '1.2 Overview for debit cards when Internet purchases are off. 2.1 Blocked: this scenario exists when the bank blocks the card (for example, fraud prevention). Error 1.1: the user lost the connection while consulting the debit card detail.' },
      ]],
      // Imágenes del PDF original 320_Softoken_Downloading-PE (10/12), una por escenario
      // (los REMOVED fuera). Textos: anotaciones del PDF con erratas corregidas.
      ['Operations sign-in (Peru)', 'Country-specific authentication. User authentication flow adapted to Peruvian banking regulations and security requirements', false, [
        { title: "Operations sign-in (Peru) · 1 Token digital info", text: "The user clicks on “Token digital” in the public side bar menu and sees the Token digital information." },
        { title: "Operations sign-in (Peru) · 2 Activate from the dashboard card", text: "The user activates Token digital from the notification card on the dashboard. When the user presses the “Activar” link, the activation process begins; the user needs the SMS security code to sign the affiliation. 2.1 The user presses “Terms and conditions” and is taken to a screen with the legal terms of the app." },
        { title: "Operations sign-in (Peru) · 2.2 Activate", text: "The user presses “Activate” and is taken to a Signature screen to validate the activation." },
        { title: "Operations sign-in (Peru) · 2.2.1 Activation successful", text: "A confirmation screen is shown. The Token digital notification card is no longer shown on the client dashboard, as it has been successfully activated." },
        { title: "Operations sign-in (Peru) · 2.2.2 Fraud prevention · 2.3 Conocer más", text: "2.2.2 If fraud prevention does not allow the affiliation, an error screen is shown and the notification card is no longer shown on the dashboard, as Token digital cannot be activated through the app. 2.3 The user presses “Conocer más”." },
        { title: "Operations sign-in (Peru) · 3 Activate from the side bar", text: "If the user has not activated Token digital on the current device, or has it on a different device and wants to install the seed on this one, the side bar says “Activar Token digital”. Pressing it starts the activation process, which ends on a Signature screen." },
        { title: "Operations sign-in (Peru) · 3.1 Successful · 3.2 Fraud prevention", text: "3.1 If the activation is successful, a confirmation screen is shown and the side bar menu now says “Token digital”. 3.2 If fraud prevention does not allow the affiliation, an error screen is shown and the “Activar Token digital” option on the side bar menu becomes disabled, as the user cannot activate Token digital through the app." },
        { title: "Operations sign-in (Peru) · 8 No phone number (side bar)", text: "The user wants to activate Token digital without a phone number linked to their account. From the side bar menu, the user sees how to link a mobile phone to the account. 8.1 The user presses “Oficinas y cajeros” (ATM, branch and kiosk locator). 8.2 The user presses “Entendido”." },
        { title: "Operations sign-in (Peru) · 9 No phone number (dashboard)", text: "The user wants to install Token digital but has no mobile phone number linked to their account. From the dashboard, the user sees how to link a mobile phone to the account. 9.1 The user presses “Oficinas y cajeros”. 9.2 The user presses the “X” icon." },
      ]],
      ['Products search and discovery (Spain)', 'Redesign of internal app for branches, contact center agents, and operation users,'],
    ]),
  },
  {
    id: 'openbank', name: 'Openbank', tag: 'Fintech & Banking', group: 'fintech',
    role: 'Sr UX Designer', org: 'Globant', year: '2017', yearSort: 2017,
    summary: 'Optimised mortgage and insurance journeys through data-driven experimentation, and designed a 100% digital onboarding with video call identification.',
    slides: slides('openbank', [
      ['Mortgage UX research · Methodology', 'User testing of home insurance combined with mortgages: contextual observation, task analysis and user perception, with interviews at the end of each session. Two scenarios: buying a home or buying a second home.'],
      ['Mortgage UX research · A/B/C testing', 'Three prototypes tested: A) disclaimer under the mortgage results, B) disclaimer and link, C) home insurance component. B caused the least friction and was recommended.'],
      ['Mortgage UX research · Outcome (Video)', 'Home insurance product page for an identified customer, defined after the A/B/C testing: product benefits, insurance options compared in a table, FAQs and related products.', 'openbank-insurances'],
      ['Onboarding', 'New customer’s identification through Video call with Contact center, allowed a 100% digital onboarding', null, [
        { title: 'Onboarding · Entry points', text: '“Become a customer” calls to action in the product teasers and highlights, so new customers can start the onboarding from any financial product.' },
        { title: 'Onboarding · Process steps', text: 'A 100% digital journey: ID document (NIF or NIE), IBAN created from the details provided, identity form, optional co-holders, questions about professional activity and account use, and identity validation.' },
        { title: 'Onboarding · Become a customer', text: 'Home page component explaining the three steps: complete your details, confirm your identity and sign electronically.' },
        { title: 'Onboarding · Video call identification', text: 'Customers confirm their identity with an IBAN from another bank or through a video call with a Contact Centre agent, with no need to visit a branch.' },
      ]],
    ]),
  },
  {
    id: 'popcoin', name: 'Popcoin - Delegated Portfolio by Bankinter', tag: 'Fintech & Banking', group: 'fintech',
    role: 'Sr UX and Service Designer', org: 'Isobar', year: '2016', yearSort: 2016,
    summary: 'Streamlined portfolio management from simulation to cancellation in a seamless digital experience.',
    slides: slides('popcoin', [
      ['End-to-end investment platform', 'Complete UX design for Bankinter’s delegated investment service, from marketing site to portfolio simulation, funding operations, and account management.'],
      ['Commercial flow (Desktop video)', 'Marketing journey showing the landing page and how prospects define investment objectives and provide basic data to generate a personalised simulation.', 'popcoin-commercial-flow'],
      ['Simulation results (Mobile video)', 'Onboarding and investment setup. Personalized simulation received by users after login, showing portfolio composition and enabling them to proceed with contracting the service.', 'popcoin-simulation-results'],
      ['Portfolio management and service cancellation (Mobile video)', 'Dashboard for portfolio monitoring and management, with tabs for portfolio composition, performance evolution, reports, and access to contribution or cancellation flows.', 'popcoin-portfolio-management'],
    ]),
  },
  {
    id: 'ratesetter', name: 'RateSetter', tag: 'Fintech & Banking', group: 'fintech',
    role: 'UX/Product Designer', org: '', year: '2014/2015', yearSort: 2014,
    summary: 'Led UX across member, contact-center and back-office tools for a peer-to-peer lending platform.',
    slides: slides('ratesetter', [
      ['Responsive design', 'Mobile-first responsive framework establishing consistent layout patterns, typography hierarchy, and component behavior across all screen sizes for the public-facing loan platform.'],
      ['Get a quote (Video)', 'End-to-end quote journey showing how users input loan amount, select repayment terms, and receive instant calculations with APR, monthly payments, and total cost breakdown across responsive breakpoints.', 'ratesetter-get-a-quote'],
      ['Information architecture', 'Card sorting exercise results revealing user mental models for organizing account features, loan management, payments, and portfolio tools, informing the complete sitemap restructure.'],
      ['Visual redesign', 'Complete visual redesign modernizing the member portal interface with updated branding, improved readability, streamlined navigation, and enhanced usability while maintaining familiar user flows.'],
      ['Agent workflow analysis', 'Research documenting contact center agent needs, current system limitations, and pain points in customer support processes to inform back office tool requirements and interface design.'],
      ['Navigation system', 'Back office - Search, results, and detail views. Three-level navigation pattern enabling loan officers to search applications, review results in data tables, and access detailed forms for processing, ensuring efficient workflow and context retention.'],
      ['Grids - Comprehensive layout system', 'Complete grid-based design system covering 100% of back office operational needs, from application processing and loan management to reporting and administrative functions.'],
    ]),
  },
  {
    id: 'ibercaja-pay', name: 'Ibercaja Pay', tag: 'Fintech & Banking', group: 'fintech',
    role: 'Sr UX Designer', org: 'Isobar', year: '2016', yearSort: 2016,
    summary: 'Streamlined peer-to-peer payment flows to reduce friction and increase transaction confidence.',
    slides: slides('ibercaja-pay', [
      ['Home page y sidebar menu', 'Ibercaja Pay app integrating Bizum and mobile payments within the banking platform. Streamlined navigation for quick payments, money transfers, and contactless configurations.'],
      ['Payments configuration (Video)', 'Mobile prototype showing payment setup flows where users can configure Bizum, manage contacts, and customize notification preferences.', 'ibercaja-pay-payments-configuration'],
    ]),
  },
  {
    id: 'anyvan', name: 'AnyVan - Transport marketplace', tag: 'Logistics & Transport', group: 'logistics',
    role: 'UX Designer', org: '', year: '2016', yearSort: 2016,
    summary: 'Redesigned booking and quoting flows to reduce friction in transportation requests.',
    slides: slides('anyvan', [
      ['The challenge: Making logistics easy for everyone', 'Anyvan, a leading UK transport marketplace, needed to transform their platform to meet mobile-first user demands. I led the responsive redesign to ensure seamless booking experiences across all devices while maintaining the marketplace’s core functionality.'],
      ['User research. Understanding both sides of the marketplace.', 'Conducted comprehensive user research with service providers and customers to identify pain points in the booking experience. Mapped user journeys and analyzed behavioral patterns to inform a mobile-optimized information architecture.'],
      ['Responsive design & Impact', 'Designed mobile-first responsive wireframes prioritising the core booking flow with CRO-enhanced interactions. The responsive marketplace platform designed to remove friction points and make the service accessible to the growing mobile audience.'],
      ['Interactive booking flow in action (Video)', 'Customers describe their transport needs through an intuitive step-by-step flow, then seamlessly invite service providers to quote on their job. The mobile-first design ensures a frictionless experience across devices, from initial request to provider engagement.', 'anyvan-booking-flow'],
    ]),
  },
  {
    id: 'atlas-redur', name: 'Atlas Redur', tag: 'Logistics & Transport', group: 'logistics',
    role: 'UX Designer', org: 'Telvent', year: '2010', yearSort: 2010,
    summary: 'Improved shipment management workflows for a large-scale logistics platform.',
    slides: slides('atlas-redur', [
      ['Wireframe LoFi', 'Designed low-fidelity wireframes for Atlas Redur’s logistics platform, establishing core workflows for route planning and shipment tracking. Rapid LoFi validation aligned stakeholders before development investment.'],
      ['Design for Tablet', 'Designed for emerging tablet technology, enabling drivers and warehouse workers to access route information, confirm deliveries, and update status from the field. This digitised previously paper-based logistics workflows.'],
    ]),
  },
  {
    id: 'adif', name: 'Adif training tool', tag: 'Transport & Public Sector', group: 'public',
    role: 'UX Designer', org: 'Telvent', year: '2010', yearSort: 2010,
    summary: 'Defined UX for a professional training tool in a high-risk operational context.',
    slides: slides('adif', [
      ['Research: Understanding railway training operations', 'Conducted field research at ADIF’s training facilities located in Madrid’s Railway Museum. I interviewed instructors, observed practical training sessions, tested train simulators, and shadowed station chief programs to understand the complex operational requirements and workflow challenges before designing the digital solution.'],
      ['Mapping training workflows (LoFi)', 'Based on research findings, I designed the information architecture and LoFi wireframes covering exercise management, instructor dashboards, trainee tracking, and scheduling. The wireframes established core functionality for creating training scenarios, managing participants, and monitoring progress across different railway certification programs.'],
      ['Operational interface with Adif branding', 'Evolved designs into high-fidelity interfaces with ADIF’s corporate identity. The platform enables instructors to create training exercises, assign drivers and station chiefs, track completion rates, and manage complex scheduling. The design balanced data-intensive requirements with usability, essential for high-risk operational training environments.'],
    ]),
  },
  {
    id: 'xunta-galicia', name: 'Xunta Galicia - Department of Employment and Welfare', tag: 'Government & Public sector', group: 'public',
    role: 'UX Designer', org: 'Telvent', year: '2010', yearSort: 2010,
    summary: 'Designed a public course-search platform to improve access to employment and training resources.',
    slides: slides('xunta-galicia', [
      ['Public employment services portal', 'Designed the employment and training portal for Xunta de Galicia in 2010, serving two user groups: job seekers (alumni) and training centers. Combined desk research with personal job seeker experience to create accessible government services connecting citizens with employment opportunities and training providers with their audiences.'],
      ['Information Architecture & Wireframes: exploring alternative entry points', 'Explored two homepage approaches for the Employment and Welfare portal. One concept separated citizens and training centres into distinct entry points, while the other unified both audiences under a single experience.\nThe work focused on how different information structures affected discoverability, task prioritisation, and access to critical employment and training services.\nContext: Early large-scale public sector portal, pre–mobile-first and design systems.'],
      ['Final Interface Design: Complete ecosystem for students and centers', 'Delivered the final portal serving both user types with tailored experiences. Students access job search, training enrollment, and career guidance, while training centers manage courses and track enrollments—creating an integrated platform connecting Galician citizens with employment and education services.'],
    ]),
  },
  {
    id: 'oxford-university-press', name: 'Oxford University Press', tag: 'Education & Publishing', group: 'education',
    role: 'UX Designer', org: 'Telvent', year: '2009', yearSort: 2009,
    summary: 'Structured commercial, member and internal platforms for a global education publisher.',
    slides: slides('oxford-university-press', [
      ['The challenge: Dual digital ecosystem for educational publishing', 'Designed both public-facing website and corporate intranet for Oxford University Press Spain in 2009. The project positioned OUPE as the reference educational publisher through innovation-driven digital presence while creating internal collaboration tools for 100+ employees across departments and commercial network.'],
      ['Public Website - Brand & Design System', 'Created comprehensive look & feel guidelines balancing tradition, excellence, and innovation. Established visual identity with Oxford Blue, modern typography, and photography style guidelines. Designed for multi-language catalog structure (Spanish, English, French textbooks) with reference websites including Apple, National Geographic, and Bentley for positioning inspiration.'],
      ['Corporate Intranet Informarion Architecture', 'Designed scalable intranet architecture for two user profiles: Central offices (RRHH, Marketing, Operations, Editorial) and Commercial Network (regional delegates). Created permission-based content structure organized by educational fund, material type, and stage—enabling secure document management, automated workflows, and interdepartmental communication.'],
      ['Intranet Navigation & Access Control', 'Developed 3-level navigation system with tab-based filtering by business line (Spanish/English/French). Organized content into Company, Product, My Workplace, Campaign, Training, and Corporate Services sections. Role-specific permissions ensured employees accessed only relevant information, transforming manual processes into centralized digital workflows'],
    ]),
  },
  {
    id: 'match-and-go', name: 'Match&Go for LaraGo!', tag: 'Education', group: 'education',
    role: 'Service Design Master Program', org: 'H2i Institute', year: '2017', yearSort: 2017,
    summary: 'Designed an end-to-end service blueprint for a shared-economy learning-abroad experience.',
    slides: slides('match-and-go', [
      ['The challenge', 'How might we connect families with linguistic and cultural interests to enable direct language exchange experiences abroad for their children (ages 8-18) with native families, without intermediaries?'],
      ['How we did it', 'We have spoken with 15 families with children between the ages of 8 and 18, who consider language learning, and English in particular, very important for their children’s professional success.'],
      ['Solution', 'A direct exchange platform enabling Spanish and English families to connect and send their children abroad for authentic language learning and cultural immersion in a trusted environment.'],
      ['Business Model Canvas', 'A comprehensive business model framework defining key partnerships, activities, resources, value propositions, customer relationships, channels, customer segments, cost structure, and revenue streams for the Match&Go language exchange platform.'],
    ]),
  },
  {
    id: 'harley-medical-group', name: 'The Harley Medical Group', tag: 'Health & Beauty', group: 'other',
    role: 'UX Designer', org: 'Wickedweb', year: '2014', yearSort: 2014,
    summary: 'Redesigned patient journeys and treatment discovery to support informed decision-making.',
    slides: slides('harley-medical-group', [
      ['User research - Personas', 'Following reputation challenges, THMG needed a digital transformation to rebuild trust and differentiate from competitors. I led the UX strategy focusing on credibility, conversion optimization, and responsive design across all touchpoints.'],
      ['Information architecture', 'Redesigned the information architecture through competitive analysis and user research. Introduced an “Expert Support” section to position THMG as a clinical authority and address trust concerns strategically.'],
      ['Responsive wireframes (Video)', 'Created responsive Axure prototypes applying Conversion Rate Optimization (CRO) principles to booking forms and key user flows. The design ensured a seamless experience across all devices, removing friction points that previously prevented conversions.', 'harley-medical-group-responsive-wireframes'],
      ['E-commerce experience', 'Designed the marketplace experience for THMG’s product shop, extending the trust-building strategy to e-commerce. Applied marketplace UX best practices to product discovery, checkout flows, and mobile shopping journeys.'],
      ['The results: before and after', 'Rebuilt trust through “Expert Support” clinical content and dedicated men’s experience.'],
      // Vídeo extra sin diapositiva en el prototipo: título provisional, pendiente de Carol.
      // Va el último para no mover la numeración de las imágenes (slug-NN = posición).
      ['Marketplace (Video)', '', 'harley-medical-group-marketplace'],
    ]),
  },
  {
    id: 'suarez', name: 'Suarez Jewellery', tag: 'Luxury, Jewellery & Watchmaking', group: 'other',
    role: 'UX Designer', org: 'Telvent', year: '2010', yearSort: 2010,
    summary: 'Designed an internal operational system to coordinate watch repair workflows between retail teams and watchmakers.',
    slides: slides('suarez', [
      ['The challenge: Digitizing luxury watch repair workflow', 'Joyerías Suárez needed to digitize their high-end watch repair service. The process involved multiple stakeholders—shop assistants initiating repairs and master watchmakers updating complex repair needs—requiring a system that ensured precision, transparency, and coordination across luxury service touchpoints.'],
      ['Shop assistant workflow - Initiating repair requests from the boutique.', 'Designed the repair intake process for shop assistants. The interface allows boutique staff to create new repair orders (“nueva compostura”), capturing customer details, watch information, initial observations, and service requests—establishing the foundation for the workshop’s detailed technical work.'],
      ['Watchmaker workflow - Technical precision in the workshop', 'Created the workshop interface where master watchmakers consult pending repairs and edit orders to add detailed technical findings. As they inspect high-end timepieces, they can document additional issues, required parts, repair complexity, and time estimates—ensuring accurate service and customer communication.'],
      ['Sales intelligence - Capturing missed opportunities for future conversion', 'Beyond repair services, I designed a strategic tool for capturing “non-purchases.” Shop assistants record customer interest, product preferences, and reasons for not buying—transforming missed sales into CRM data that enables personalized follow-up campaigns and targeted offers.'],
    ]),
  },
  {
    id: 'altamira', name: 'Altamira Real Estate by Santander', tag: 'Real Estate', group: 'other',
    role: 'UX Designer', org: 'Telvent', year: '2010', yearSort: 2010,
    summary: 'Reframed property search and content taxonomy to improve discoverability at scale.',
    slides: slides('altamira', [
      ['Dual portal ecosystem for property and operations', 'In 2010, Banco Santander needed to transform Altamira into a competitive real estate platform. The project required designing two interconnected systems: a public portal for property buyers and an internal NetInsight platform for Santander employees to manage inventory, leads, and transactions.'],
      ['Customer portal - Homepage and search entry (LoFi → HiFi)', 'Designed the customer-facing homepage with multiple search entry points—quick search, advanced filters, and featured properties. Evolved from low-fidelity concepts (left) to high-fidelity designs (right), balancing Santander’s corporate identity with an approachable, consumer-friendly interface.'],
      ['Customer portal - Search & Property Details (LoFi → HiFi)', 'Designed the complete search-to-detail journey with map-based discovery, filtered results, and comprehensive property pages. The iterative LoFi-to-HiFi process incorporated stakeholder feedback while maintaining usability and Santander’s brand standards.'],
      ['Internal portal - General Features Overview', 'Designed the internal management system for Santander employees. This portal allowed staff to manage property inventory, track customer leads, update listings, analyse market data, and coordinate sales processes: the operational backbone supporting the customer experience.'],
      ['Internal portal - Analytics Dashboard Deep Dive', 'Created analytics dashboard with advanced data visualisation, market insights, and reporting tools. This dashboard empowered Santander employees to make data-driven decisions on pricing, inventory management, and sales strategies.'],
    ]),
  },
];
