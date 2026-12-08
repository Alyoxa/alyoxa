/**
 * Long-form case study copy, keyed by project id.
 * Keep it honest: describe the work, never invent numbers, results or quotes.
 * Add client-approved metrics to `outcome` only once the client confirms them.
 */
export type ScopeItem = { title: string; detail: string };
export type CaseStudyCopy = {
  lead: string;
  challenge: string;
  approach: string;
  scope: ScopeItem[];
  outcome: string;
  stack?: string[];
};

export const caseStudies: Record<string, CaseStudyCopy> = {
  "headed-there-anyway": {
    lead: "Headed There Anyway turns empty seats and spare cargo space into something useful. Travelers who are already making a trip can offer room for a rider, a delivery or a shared moving load, and people who need to move something can find them. We designed and built the platform that makes those matches possible, then stayed on to keep it growing.",
    challenge: "A two-sided marketplace only works when both sides trust it and find it easy. Travelers needed a fast way to post a route; senders and riders needed to search, compare and request without friction. It all had to work on the phone in someone's pocket, because that is where trips get planned.",
    approach: "We built Headed There Anyway as a progressive web app, so it installs like a native app and runs in the browser with no store download. Next.js handles the interface and Supabase powers accounts, data and real-time listings. Every flow, from posting a route to sending a request, was designed for the phone first.",
    scope: [
      { title: "Progressive web app", detail: "An installable, mobile-first PWA built on Next.js, fast on any connection and usable without an app store." },
      { title: "Route & request listings", detail: "Travelers post where they're headed; people post what needs moving. Rides, deliveries and moving loads each have their own clear listing flow." },
      { title: "Accounts & data with Supabase", detail: "Secure sign-up, profiles and a live database behind every listing and request." },
      { title: "Marketplace UX", detail: "Search, filters and listing pages designed so both sides understand an offer at a glance." },
      { title: "Ongoing support", detail: "We continue to maintain, fix and extend the platform as the community grows." },
    ],
    outcome: "Headed There Anyway runs as a live marketplace that people can install and use on any device, with a codebase ready for the next round of features. ALYOXA remains its product and engineering partner.",
    stack: ["Next.js", "Supabase", "PWA", "React"],
  },
  "literary-labor": {
    lead: "Literary Labor is Courtney A. Walsh's coaching practice for aspiring authors: story development, publishing guidance, author podcasting and writing retreats. We shaped the brand and built a website that feels as considered as the books her clients are working on.",
    challenge: "Coaching is personal. The site had to introduce Courtney, explain several different offers (one-to-one coaching, publishing guidance, podcasting tips and retreats) and still feel calm and literary rather than salesy. Writers at very different stages needed to find their way to the right service quickly.",
    approach: "We started with the brand: a warm, editorial identity with typography that reads like a well-set book page. The website was then structured around the writer's journey, from first draft to published book, so each visitor can see where they are and what help fits.",
    scope: [
      { title: "Brand identity", detail: "A refined visual identity, type system and colour palette built around the craft of writing." },
      { title: "Website design & build", detail: "A responsive site that introduces Courtney and presents every coaching offer clearly." },
      { title: "Service architecture", detail: "Story development, publishing guidance, podcasting and retreats each get a clear page and path to enquire." },
      { title: "Content structure", detail: "Copy layout and page hierarchy designed for easy reading on every screen." },
      { title: "Enquiry journeys", detail: "Clear calls to action so aspiring authors can book or get in touch without hunting." },
    ],
    outcome: "Literary Labor now has a cohesive brand and a website that explains its services in the voice of the practice, a home that writers can trust before they ever book a call.",
  },
  photolah: {
    lead: "Photolah is a photography and video production studio in Malaysia, working across stills, editing and event production. We built a portfolio website that lets the work lead, so a visitor understands the studio's range within seconds of landing.",
    challenge: "For a visual studio, the website is the portfolio. It had to show a wide range of work, from stills to edited video to events, without slow pages or clutter, and still guide potential clients from browsing to booking.",
    approach: "We designed an image-first layout with generous space around the work and a simple structure built around Photolah's services. Media was optimised for fast loading so galleries stay smooth on mobile, and every page leads naturally to an enquiry.",
    scope: [
      { title: "Portfolio website", detail: "An image-led design that showcases photography and video at their best." },
      { title: "Service pages", detail: "Clear sections for photography, editing and event production so clients find what they need." },
      { title: "Media optimisation", detail: "Images and video prepared for fast loading without losing quality." },
      { title: "Responsive galleries", detail: "Galleries that feel natural on phones, tablets and large screens." },
      { title: "Enquiry flow", detail: "Simple paths from any piece of work to getting in touch." },
    ],
    outcome: "Photolah has a fast portfolio site that presents the full range of the studio's work and turns interest into enquiries.",
  },
  kismet: {
    lead: "Kismet offers cardology readings and reports based on the Destiny Cards system: birth card reports, relationship reports and live readings. We stepped in to fix the store's pricing and routing issues and to widen how customers can pay.",
    challenge: "An e-commerce site loses trust fast when prices show incorrectly or links lead to the wrong place. Kismet needed those issues fixed reliably, and its customers needed more ways to pay than PayPal alone.",
    approach: "We traced the pricing and routing problems to their source and fixed them properly, rather than patching symptoms. We then integrated Stripe alongside the existing PayPal checkout, so customers can pay by card or PayPal in one smooth flow.",
    scope: [
      { title: "Pricing fixes", detail: "Corrected how prices are calculated and shown across reports and readings." },
      { title: "Routing fixes", detail: "Repaired broken and incorrect routes so every product and page lands where it should." },
      { title: "Stripe integration", detail: "Added Stripe card payments alongside PayPal for a more flexible checkout." },
      { title: "Checkout testing", detail: "End-to-end testing of the purchase flow across payment methods." },
    ],
    outcome: "Kismet's store now shows the right prices, routes customers correctly and accepts both Stripe and PayPal, giving buyers more ways to complete an order.",
    stack: ["Stripe", "PayPal"],
  },
  moonexe: {
    lead: "MoonExe is a global liquidity network. Its website has to explain cross-border currency movement, connected financial infrastructure, and web and mobile financial experiences to an audience that expects precision. We built a site that makes complex infrastructure feel clear and credible.",
    challenge: "Fintech audiences decide quickly whether a company looks trustworthy. MoonExe needed to explain a technical, global product simply, without losing the depth that partners and institutions look for.",
    approach: "We structured the story from the big idea (money moving across borders) down to the infrastructure and products behind it. A confident, modern visual language and a clear page hierarchy help visitors understand what MoonExe does, and why it matters, in a few scrolls.",
    scope: [
      { title: "Website design & build", detail: "A modern, responsive marketing site built to present a global financial network." },
      { title: "Product storytelling", detail: "Clear explanations of cross-border liquidity, connected infrastructure and digital products." },
      { title: "Visual language", detail: "A clean, high-trust design system suited to a financial audience." },
      { title: "Responsive experience", detail: "Every section works on mobile, tablet and desktop." },
    ],
    outcome: "MoonExe presents its network with a website that is clear, credible and built to grow with the product.",
  },
  "my-lux-properties": {
    lead: "My Lux Properties curates luxury vacation rentals and furnished stays across Boston, Quincy, Norwood and Punta Cana. We designed and built a website that feels like the stays themselves: polished, inviting and easy to book.",
    challenge: "Guests compare rentals in seconds. The site had to present several homes across very different locations, show what makes each special, and make the next step obvious, all while feeling premium on any screen.",
    approach: "We built a hospitality-style experience around the homes: large imagery, a clear collection of properties grouped by location, and simple paths to enquire or book. The design keeps a luxury tone without slowing the visitor down.",
    scope: [
      { title: "Website design & build", detail: "A premium, responsive site for a curated collection of rentals." },
      { title: "Property showcase", detail: "Each home presented with imagery and key details in a clean layout." },
      { title: "Location collections", detail: "Stays organised across Boston, Quincy, Norwood and Punta Cana." },
      { title: "Booking & enquiry paths", detail: "Clear calls to action from every property to the next step." },
    ],
    outcome: "My Lux Properties has a refined online home for its collection, one that presents every stay at its best and guides guests toward booking.",
  },
};

export const caseStudyFor = (id: string): CaseStudyCopy | undefined => caseStudies[id];
