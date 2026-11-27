import PricingSection from "@/components/PricingSection";
/**
 * AI agent hub (/services) and individual agent pages (/services/:id).
 * Each agent has proposed pricing, target fit, deliverables and launch terms.
 */
import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { assets } from "@/data/brand";
import {
  getCategory,
  getService,
  serviceCategories,
  servicesByCategory,
  type CatalogService,
  type ServiceCategory,
} from "@/data/serviceCatalog";

function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
}) {
  return (
    <section
      className="page-hero"
      style={{ backgroundImage: `url(${assets.hero})` }}
      aria-labelledby="page-heading"
    >
      <div className="page-hero-content wrap">
        <span className="eyebrow">
          <i /> {eyebrow}
        </span>
        <h1 id="page-heading" className="page-heading">
          {title}
        </h1>
        <p className="page-intro">{intro}</p>
      </div>
    </section>
  );
}

function CategoryBand({ category }: { category: ServiceCategory }) {
  const services = servicesByCategory(category.id);
  return (
    <section
      className="cat-band"
      id={category.id}
      aria-labelledby={`cat-${category.id}`}
    >
      <div
        className="cat-band-bg"
        style={{ backgroundImage: `url(${category.image})` }}
        aria-hidden="true"
      />
      <div className="wrap cat-band-inner">
        <div className="cat-band-head">
          <div>
            <span className="eyebrow light">
              <i /> FINELYBD AI AGENT CATALOG
            </span>
            <h2 id={`cat-${category.id}`}>{category.title}</h2>
            <p className="cat-tagline">{category.tagline}</p>
          </div>
          <span className="cat-count">{services.length} individual agents</span>
        </div>
        <p className="cat-description">{category.description}</p>
        <div className="cat-services">
          {services.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: CatalogService }) {
  const Icon = service.icon;
  return (
    <Link href={`/services/${service.id}`} className="svc-card">
      <div className="svc-card-top">
        <span className={`icon-box ${service.color}`} aria-hidden="true">
          <Icon size={22} strokeWidth={1.7} />
        </span>
        <span className="service-number">{service.number}</span>
      </div>
      <h3>{service.title}</h3>
      <strong className="agent-price">{service.monthlyPrice}</strong>
      <span className="agent-price-status">{service.priceStatus}</span>
      <p>{service.tagline}</p>
      <span className="agent-target">{service.targetFit}</span>
      <span className="service-card-link">
        View capabilities <ArrowUpRight size={16} />
      </span>
    </Link>
  );
}

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="INDIVIDUAL AI AGENTS"
        title={
          <>
            Four agents.
            <br />
            <span>One focused partner.</span>
          </>
        }
        intro="Customer support, sales, accounting and supply-chain communication—choose the work you want an AI agent to handle. All prices and features are proposed for early access."
      />
      <div className="supporting-content">
        {serviceCategories.map(category => (
          <CategoryBand key={category.id} category={category} />
        ))}
      </div>
      <PricingSection />
      <section className="section content-section">
        <div className="wrap detail-card">
          <div>
            <span className="eyebrow">
              <i /> START WITH A WORKFLOW
            </span>
            <h2>Not sure which agent fits?</h2>
            <p>
              Tell us where inquiries, bookings, bookkeeping or supplier
              follow-ups are slowing you down. We will help you compare the
              proposed agents and confirm the right early-access scope.
            </p>
          </div>
          <Link className="btn btn-primary" href="/contact">
            Discuss your workflow <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

export function ServiceDetailPage({ params }: { params: { id: string } }) {
  const service = getService(params.id);
  if (!service) {
    return (
      <section className="section content-section">
        <div className="wrap detail-card">
          <div>
            <span className="eyebrow">
              <i /> SERVICE NOT FOUND
            </span>
            <h2>We could not find that AI agent.</h2>
            <p>
              It may have been renamed or moved. Browse the four current agents
              to find what you need.
            </p>
          </div>
          <Link className="btn btn-primary" href="/services">
            View all services <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    );
  }
  const category = getCategory(service.category)!;
  const siblings = servicesByCategory(service.category);
  const Icon = service.icon;
  const idx = siblings.findIndex(s => s.id === service.id);
  const prev = siblings[(idx - 1 + siblings.length) % siblings.length];
  const next = siblings[(idx + 1) % siblings.length];

  return (
    <>
      <section
        className="svc-hero"
        style={{ backgroundImage: `url(${category.image})` }}
        aria-labelledby="service-heading"
      >
        <div className="svc-hero-overlay">
          <div className="wrap svc-hero-content">
            <nav className="svc-breadcrumb" aria-label="Breadcrumb">
              <Link href="/services">Services</Link>
              <span aria-hidden="true">/</span>
              <a href={`/services#${category.id}`}>{category.short}</a>
            </nav>
            <div className="svc-hero-title">
              <span
                className={`icon-box xl ${service.color}`}
                aria-hidden="true"
              >
                <Icon size={34} strokeWidth={1.6} />
              </span>
              <div>
                <span className="eyebrow light">
                  SERVICE {service.number} — {service.label.toUpperCase()}
                </span>
                <h1 id="service-heading">{service.title}</h1>
                <p className="svc-tagline">{service.tagline}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="supporting-content">
        <section className="section content-section">
          <div className="wrap svc-layout">
            <div className="svc-main">
              <span className="eyebrow">
                <i /> ABOUT THIS SERVICE
              </span>
              <p className="svc-description">{service.description}</p>

              <h2 className="svc-subheading">
                <Sparkles size={20} /> In practice
              </h2>
              <div className="example-grid">
                {service.examples.map(example => (
                  <div key={example} className="example-item">
                    <Compass size={17} />
                    <span>{example}</span>
                  </div>
                ))}
              </div>

              <h2 className="svc-subheading">
                <Check size={20} /> What this can include
              </h2>
              <ul className="cap-list">
                {service.capabilities.map(capability => (
                  <li key={capability}>
                    <Check size={15} />
                    {capability}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="svc-aside">
              <div className="commit-card">
                <span className="agent-detail-label">PROPOSED EARLY-ACCESS PRICE</span>
                <strong className="agent-detail-price">{service.monthlyPrice}</strong>
                <p className="agent-detail-status">{service.priceStatus}</p>
                <h3>
                  <ShieldCheck size={20} /> Launch commitments
                </h3>
                <ul>
                  {service.commitments.map(commitment => (
                    <li key={commitment}>
                      <Check size={15} />
                      {commitment}
                    </li>
                  ))}
                </ul>
                <Link
                  className="btn btn-primary btn-block"
                  href={`/contact?service=${service.id}`}
                >
                  Request early access <ArrowUpRight size={17} />
                </Link>
                <p className="small-note">
                  Initial enquiries are free. Proposed pricing, enabled features
                  and subscription scope are confirmed before work begins.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section className="section content-section svc-more">
          <div className="wrap">
            <span className="eyebrow">
              <i /> MORE FROM {category.title.toUpperCase()}
            </span>
            <div className="svc-more-grid">
              <Link href={`/services/${prev.id}`} className="svc-more-card">
                <ArrowLeft size={17} />
                <div>
                  <span className="small-note">Previous service</span>
                  <strong>{prev.title}</strong>
                </div>
              </Link>
              <Link href={`/services/${next.id}`} className="svc-more-card">
                <div>
                  <span className="small-note">Next service</span>
                  <strong>{next.title}</strong>
                </div>
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
