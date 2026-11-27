import { ArrowUpRight, Check, Map } from "lucide-react";
import { pricing, invoiceEnquiry } from "@/data/pricing";

export default function PricingSection() {
  return (
    <section className="section ph-pricing" aria-labelledby="pricing-heading">
      <div className="wrap">
        <span className="eyebrow">INDIVIDUAL AI AGENTS & PRICING</span>
        <h2 id="pricing-heading">Choose an agent. Start with clear terms.</h2>
        <p>
          All prices, bundles and features below are proposed for early access.
          Final scope, enabled channels, applicable taxes and payment terms are
          confirmed in writing before subscription.
        </p>
        <div className="ph-prices">
          {pricing.map(item => (
            <article className="ph-price" key={item.id}>
              <span className="price-status">PROPOSED / EARLY ACCESS</span>
              <h3>{item.title}</h3>
              <strong>{item.price}</strong>
              <p className="price-unit">{item.unit}</p>
              <p>{item.targetFit}</p>
              <a className="text-link" href={invoiceEnquiry(item.title)}>
                Request early access <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>

        <div className="launch-bundle" aria-labelledby="bundle-heading">
          <div>
            <span className="eyebrow">SUPPLY CHAIN LAUNCH PROMOTION · PROPOSED</span>
            <h3 id="bundle-heading">Three agents. One supply-chain subscription.</h3>
            <p>
              Subscribe to the Supply Chain Management Agent at the proposed
              $500–$800/month and receive both the Sales Agent and Accounting
              Agent at no extra subscription fee.
            </p>
          </div>
          <ul aria-label="Agents included in the proposed bundle">
            <li><Check size={17} /> Supply Chain Management Agent</li>
            <li><Check size={17} /> Sales Agent included</li>
            <li><Check size={17} /> Accounting Agent included</li>
          </ul>
        </div>

        <div className="roadmap-note">
          <Map size={22} aria-hidden="true" />
          <div>
            <h3>Integrations on the roadmap—not yet live</h3>
            <p>
              QuickBooks, Xero and Stripe integrations are planned, not currently
              live. Early customers are invited to help prioritize the rollout.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
