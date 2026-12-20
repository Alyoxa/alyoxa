/* Published prices, in USD. Keep in step with the terms ("advertised starting prices"). */
export type Plan = {
  name: string;
  tag: string;
  price: number;
  from?: boolean;
  billing: "one-time" | "month";
  pitch: string;
  features: string[];
  cta: string;
  popular?: boolean;
};
export type PricingTab = { id: string; label: string; note: string; plans: Plan[] };

export const pricingTabs: PricingTab[] = [
  {
    id: "websites", label: "Websites", note: "Every website includes a mobile-first build and basic SEO.",
    plans: [
      { name: "Launch", tag: "Landing page", price: 399, billing: "one-time", pitch: "For new businesses, offers and campaigns that need to go live fast.", cta: "Start my landing page", features: ["1 custom-designed page (up to 6 sections)", "Mobile-first, fast-loading build", "Contact form, WhatsApp or booking button", "Basic SEO setup (titles, meta, Google indexing)", "Domain and hosting setup help", "2 revision rounds", "Live in 7 days"] },
      { name: "Business", tag: "Custom website", price: 899, from: true, billing: "one-time", popular: true, pitch: "For businesses that need a site that brings in clients every day.", cta: "Get a free quote", features: ["Up to 6 custom pages (Home, About, Services, Work, Contact…)", "Unique design, no templates", "Editable content: update text and images yourself", "Booking, enquiry or quote forms", "On-page SEO plus Google Business Profile setup", "Analytics: see who visits and from where", "3 revision rounds and 30 days of free support", "Live in 2–3 weeks"] },
      { name: "Signature", tag: "Premium / e-commerce", price: 1999, from: true, billing: "one-time", pitch: "For brands that want to stand out, or need to sell online.", cta: "Book a call", features: ["Up to 12 pages, fully custom", "Premium motion and scroll animations: the ALYOXA signature style", "Online store or payments (Stripe or PayPal)", "Copywriting support for key pages", "Speed and SEO optimisation", "Unlimited revisions during design, plus 60 days of support", "Live in 3–5 weeks"] },
    ],
  },
  {
    id: "branding", label: "Branding", note: "All files delivered in PNG, SVG and PDF.",
    plans: [
      { name: "Logo", tag: "A sharp start", price: 149, billing: "one-time", pitch: "A sharp logo to start with.", cta: "Start my logo", features: ["2 logo concepts", "2 revision rounds", "All files (PNG, SVG, PDF)", "Light and dark versions"] },
      { name: "Identity", tag: "Complete look", price: 399, billing: "one-time", popular: true, pitch: "A complete look for your business.", cta: "Build my identity", features: ["Logo suite: main, icon and wordmark", "Colour palette and typography", "Brand guide (PDF)", "5 social media templates"] },
      { name: "Full Brand", tag: "Launch-ready", price: 799, billing: "one-time", pitch: "Everything needed to launch the brand properly.", cta: "Book a call", features: ["Everything in Identity", "Business card and stationery", "Social media kit: profile, highlights, post and Reel templates", "Brand voice and tagline", "Launch graphics"] },
    ],
  },
  {
    id: "social", label: "Social Media", note: "Monthly plans. Ad spend is paid separately, directly to Meta.",
    plans: [
      { name: "Content", tag: "Designed for you", price: 199, billing: "month", pitch: "Designed posts, you post them.", cta: "Start Content", features: ["12 custom-designed posts", "Captions and hashtags", "Monthly content calendar"] },
      { name: "Growth", tag: "Posts + Reels", price: 449, billing: "month", popular: true, pitch: "Content that actually moves.", cta: "Start Growth", features: ["12 posts and 4 edited Reels, motion-designed like ALYOXA's own", "Captions, hashtags and scheduling", "Monthly performance report"] },
      { name: "Managed", tag: "We run it", price: 799, billing: "month", pitch: "We run it for you.", cta: "Book a call", features: ["20 posts and 8 Reels", "Replying to comments and DMs", "Meta ad campaign setup and optimisation (ad spend separate)", "Monthly strategy call"] },
    ],
  },
  {
    id: "seo", label: "SEO", note: "Start with an audit, fix the foundations, then grow every month.",
    plans: [
      { name: "Audit", tag: "Find the gaps", price: 149, billing: "one-time", pitch: "Find out why Google isn't sending you clients.", cta: "Get my audit", features: ["Technical, speed and on-page audit", "Competitor and keyword check", "Clear action plan (PDF)"] },
      { name: "Local SEO", tag: "Get found nearby", price: 349, billing: "one-time", popular: true, pitch: "Show up when people nearby search.", cta: "Start Local SEO", features: ["Google Business Profile optimisation", "Keyword research and on-page fixes", "Local listings and citations", "Schema and indexing setup"] },
      { name: "SEO Growth", tag: "Climb every month", price: 399, billing: "month", pitch: "Climb the rankings month after month.", cta: "Start SEO Growth", features: ["Ongoing technical fixes", "2 SEO blog posts a month", "Link building", "Monthly ranking report"] },
    ],
  },
];

export const addOns: { name: string; price: number; unit?: string }[] = [
  { name: "Logo design", price: 149 },
  { name: "Brand identity kit (logo, colours, fonts, mini guide)", price: 349 },
  { name: "Website copywriting", price: 99, unit: "page" },
  { name: "Extra page", price: 79 },
  { name: "Care plan (hosting, updates, small edits, backups)", price: 49, unit: "month" },
];

export const launchBundle = { name: "Launch Package", includes: ["Business website", "Brand identity", "Local SEO"], was: 1647, price: 1299, pitch: "Everything a new business needs to look professional and get found." };

export const contactFor = (name: string) => `/contact?package=${encodeURIComponent(name)}`;

export const pricingFaqs = [
  { question: "Are your prices in USD?", answer: "Yes, all prices are shown in US dollars. Local pricing is available for Malaysia and Pakistan; ask us and we'll quote in your currency." },
  { question: "How does payment work?", answer: "50% to start and 50% at launch. Monthly plans are billed each month. No hidden fees." },
  { question: "What does \"From\" mean on a price?", answer: "It's the price for the scope listed on the card. If your project needs more pages or features, we agree a fixed quote with you before any work starts." },
  { question: "Who owns the website and design files?", answer: "You do. Once the project is paid, you own everything we made for you." },
  { question: "Is SEO included with a website?", answer: "Every website includes basic SEO setup, and the Business plan adds on-page SEO and a Google Business Profile setup. For ongoing rankings work, SEO Growth runs every month." },
  { question: "Who looks after hosting and updates after launch?", answer: "We help set up your domain and hosting. The Care plan, at $49 a month, covers hosting, updates, small edits and backups." },
];
