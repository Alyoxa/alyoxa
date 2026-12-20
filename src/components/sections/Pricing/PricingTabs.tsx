"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import AlyoxaMark from "@/components/ui/AlyoxaMark/AlyoxaMark";
import Price from "@/components/ui/Price/Price";
import { contactFor, pricingTabs } from "@/lib/pricing";
import "./Pricing.css";

/* Four tabs, three cards each. Every panel stays in the HTML (hidden, not removed) so search engines read all prices. */
export default function PricingTabs({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const Title = headingLevel;

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };
    let next = active;
    if (event.key in keys) next = (active + keys[event.key] + pricingTabs.length) % pricingTabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = pricingTabs.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return <div className="pricing">
    <div className="pricing__tabs" role="tablist" aria-label="Pricing by service" onKeyDown={onKey} style={{ "--pricing-tab": active, "--pricing-col": active % 2, "--pricing-row": Math.floor(active / 2) } as React.CSSProperties}>
      <span className="pricing__tab-glider" aria-hidden="true" />
      {pricingTabs.map((tab, index) => <button key={tab.id} ref={(node) => { tabs.current[index] = node; }} type="button" role="tab" id={`pricing-tab-${tab.id}`} aria-controls={`pricing-panel-${tab.id}`} aria-selected={index === active} tabIndex={index === active ? 0 : -1} className="pricing__tab" onClick={() => setActive(index)}>{tab.label}</button>)}
    </div>

    {pricingTabs.map((tab, index) => <div key={tab.id} role="tabpanel" id={`pricing-panel-${tab.id}`} aria-labelledby={`pricing-tab-${tab.id}`} hidden={index !== active} className="pricing__panel">
      <div className="pricing__cards">
        {tab.plans.map((plan, planIndex) => <article key={plan.name} className={`pricing-card${plan.popular ? " pricing-card--popular" : ""}`} style={{ "--card-index": planIndex } as React.CSSProperties}>
          {plan.popular && <span className="pricing-card__badge"><AlyoxaMark className="pricing-card__badge-mark" />Most popular</span>}
          <div className="pricing-card__head">
            <span className="pricing-card__tag">{String(planIndex + 1).padStart(2, "0")} · {plan.tag}</span>
            <Title className="pricing-card__name">{plan.name}</Title>
          </div>
          <p className="pricing-card__price"><strong><Price usd={plan.price} from={plan.from} /></strong><span>{plan.billing === "month" ? "/ month" : "one-time"}</span></p>
          <p className="pricing-card__pitch">{plan.pitch}</p>
          <ul className="pricing-card__features">
            {plan.features.map((feature) => <li key={feature}><Check size={15} strokeWidth={2} aria-hidden="true" />{feature}</li>)}
          </ul>
          <Link className="pricing-card__cta" href={contactFor(`${tab.label}: ${plan.name}`)}><span>{plan.cta}</span><span className="pricing-card__cta-arrow" aria-hidden="true"><ArrowUpRight size={18} strokeWidth={1.6} /></span></Link>
        </article>)}
      </div>
      <p className="pricing__note">{tab.note}</p>
    </div>)}
  </div>;
}
