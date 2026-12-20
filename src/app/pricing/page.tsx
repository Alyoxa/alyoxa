import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { PageStructuredData } from "@/components/seo/StructuredData";
import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";
import BrandButton from "@/components/ui/BrandButton/BrandButton";
import AlyoxaMark from "@/components/ui/AlyoxaMark/AlyoxaMark";
import Price, { CurrencyNote } from "@/components/ui/Price/Price";
import PricingTabs from "@/components/sections/Pricing/PricingTabs";
import { addOns, contactFor, launchBundle, pricingFaqs } from "@/lib/pricing";
import "@/components/ui/InnerPageHeading/InnerPageHeading.css";
import "@/app/approach/approach-page.css";
import PricingMotion from "./PricingMotion";
import "./pricing-page.css";

export const metadata = pageMetadata("/pricing");

export default function PricingPage() {
  return <div className="approach-page pricing-page" id="alyoxa-site"><Navbar page="pricing" /><PageStructuredData path="/pricing" /><main data-motion-pending id="main-content">
    <header className="approach-page__hero approach-page__wrap">
      <p className="approach-page__eyebrow" data-process-reveal><span>PRICING</span><span>ONE-TIME &amp; MONTHLY PLANS</span></p>
      <h1 className="inner-page-heading" data-process-reveal><span className="inner-hero-line"><span className="inner-hero-ink">Clear prices.</span></span><span className="inner-hero-line"><span className="inner-hero-ink"><em>No guesswork.</em></span></span></h1>
      <div className="approach-page__hero-bottom" data-process-reveal><span>WEBSITES / BRANDING / SOCIAL MEDIA / SEO</span><p>Every package shows its price and exactly what&apos;s included. Pick a starting point; bigger projects get a fixed quote before any work begins.</p></div>
    </header>

    <section className="pricing-page__plans approach-page__wrap" aria-label="Packages and prices"><PricingTabs headingLevel="h2" /></section>

    <section className="pricing-page__wrap approach-page__wrap" aria-labelledby="pricing-platforms">
      <Link href={contactFor("Platforms & web apps")} className="pricing-platforms" data-process-reveal>
        <AlyoxaMark className="pricing-platforms__mark" />
        <span className="pricing-platforms__kicker">PLATFORMS &amp; WEB APPS</span>
        <span className="pricing-platforms__body"><strong id="pricing-platforms">Let&apos;s talk.</strong><span>Marketplaces, dashboards, booking systems, SaaS. Like <em>Headed There Anyway</em>, a full transport marketplace we built.</span></span>
        <span className="pricing-platforms__cta">Discuss your project<span aria-hidden="true"><ArrowUpRight size={20} strokeWidth={1.5} /></span></span>
      </Link>
    </section>

    <section className="pricing-page__wrap approach-page__wrap" aria-labelledby="pricing-bundle">
      <div className="pricing-bundle" data-process-reveal>
        <div>
          <span className="pricing-bundle__kicker">BUNDLE &amp; SAVE <Price usd={launchBundle.was - launchBundle.price} /></span>
          <h2 id="pricing-bundle">{launchBundle.name}</h2>
          <p>{launchBundle.pitch}</p>
          <ul>{launchBundle.includes.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="pricing-bundle__price">
          <s><Price usd={launchBundle.was} /></s>
          <strong><Price usd={launchBundle.price} /></strong>
          <BrandButton href={contactFor(launchBundle.name)} label="Get the Launch Package" />
        </div>
      </div>
    </section>

    <section className="pricing-page__wrap approach-page__wrap pricing-addons" aria-labelledby="pricing-addons">
      <div data-process-reveal><p className="approach-page__eyebrow">ADD-ONS</p><h2 id="pricing-addons">Add what you need.<br /><em>Skip what you don&apos;t.</em></h2></div>
      <ul className="pricing-addons__list" data-process-reveal>{addOns.map((addOn) => <li key={addOn.name}><span>{addOn.name}</span><strong><Price usd={addOn.price} />{addOn.unit ? ` / ${addOn.unit}` : ""}</strong></li>)}</ul>
    </section>

    <section className="pricing-page__wrap approach-page__wrap pricing-terms" aria-label="Payment terms" data-process-reveal>
      <p><span>50% to start, 50% at launch</span><span>No hidden fees</span><span>You own everything</span></p>
      <CurrencyNote className="pricing-terms__small" />
    </section>

    <section className="approach-page__questions approach-page__wrap" aria-labelledby="pricing-questions"><div data-process-reveal><p className="approach-page__eyebrow">BEFORE YOU PICK</p><h2 id="pricing-questions">A few things<br /><em>you might ask.</em></h2></div><div>{pricingFaqs.map((item) => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></section>

    <section className="approach-page__closing approach-page__wrap" data-process-reveal><p className="approach-page__eyebrow">NOT SURE WHICH ONE?</p><h2>Tell us the goal.<br /><em>We&apos;ll point you to the right plan.</em></h2><div><BrandButton href="/contact" label="Get a free quote" /><BrandButton variant="text" href="/work" label="See the work" /></div></section>
  </main><Footer /><PricingMotion /></div>;
}
