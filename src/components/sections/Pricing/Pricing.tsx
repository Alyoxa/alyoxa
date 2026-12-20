import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionEyebrow from "@/components/ui/SectionEyebrow/SectionEyebrow";
import { CurrencyNote } from "@/components/ui/Price/Price";
import PricingTabs from "./PricingTabs";
import "./PricingSection.css";

/* Homepage pricing: the four tabs, plus a link to add-ons and bundles on /pricing. */
export default function Pricing() {
  return <section id="pricing" className="pricing-section" aria-labelledby="pricing-heading">
    <div className="pricing-section__wrap">
      <header className="pricing-section__head">
        <SectionEyebrow index="07" category="Pricing" className="pricing-section__eyebrow">What it costs</SectionEyebrow>
        <h2 id="pricing-heading">Clear prices.<br /><em>No guesswork.</em></h2>
        <p className="pricing-section__lede">Websites, branding, social media and SEO, with the price on every package. Pick a starting point; we&apos;ll shape the details together.</p>
      </header>
      <PricingTabs />
      <div className="pricing-section__foot">
        <p><span>50% to start, 50% at launch</span><span>No hidden fees</span><span>You own everything</span></p>
        <Link href="/pricing" className="pricing-section__more">Add-ons, bundles &amp; web apps<ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" /></Link>
      </div>
      <CurrencyNote className="pricing-section__currency" />
    </div>
  </section>;
}
