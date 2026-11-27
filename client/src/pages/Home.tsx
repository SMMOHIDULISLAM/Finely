import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Compass,
  Fingerprint,
  Leaf,
  Play,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { Link } from "wouter";
import { assets } from "@/data/brand";
import { allServices } from "@/data/serviceCatalog";
import WeatherStrip from "@/components/WeatherStrip";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <img
          className="hero-image"
          src={assets.hero}
          alt="Abstract neural network of glowing connected nodes across a deep blue field"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="wrap hero-inner">
          <div className="hero-content">
            <span className="hero-badge">
              <span className="pulse-dot" /> INTELLIGENCE, WITH A HUMAN PURPOSE
            </span>
            <h1 id="hero-title">
              AI for a<br />
              better <span>humanity.</span>
            </h1>
            <p>
              FinelyBD is focused on one thing: practical AI agents for customer
              support, sales, accounting and supply-chain communication. Choose
              the work your business needs done, then start with clear
              early-access terms.
            </p>
            <div className="hero-buttons">
              <Link href="/services" className="btn btn-mint">
                Explore our solutions <ArrowUpRight size={19} />
              </Link>
              <a href="#approach" className="btn btn-hero-outline">
                <span className="play-circle">
                  <Play size={12} fill="currentColor" />
                </span>{" "}
                Discover our approach
              </a>
            </div>
            <div className="hero-proof">
              <span>
                <Check size={14} /> Human-centered
              </span>
              <span>
                <Check size={14} /> Data-driven
              </span>
              <span>
                <Check size={14} /> Built for your business
              </span>
            </div>
          </div>
          <div className="hero-caption">
            <span className="caption-icon">
              <Sparkles size={18} />
            </span>
            <div>
              <strong>Human expertise. Intelligent possibilities.</strong>
              <span>A thoughtful approach to a smarter tomorrow.</span>
            </div>
          </div>
          <a
            href="#services"
            className="scroll-cue"
            aria-label="Scroll to our services"
          >
            <ArrowDown size={14} />
            <span>SCROLL TO EXPLORE</span>
          </a>
        </div>
      </section>
      <WeatherStrip />

      <div className="purpose-strip">
        <div className="wrap purpose-inner">
          <span className="purpose-intro">
            One vision.
            <br />
            <strong>Meaningful progress.</strong>
          </span>
          <span>
            <UsersRound /> Empowering people
          </span>
          <span>
            <ChartSymbol /> Strengthening businesses
          </span>
          <span>
            <Fingerprint /> Responsible intelligence
          </span>
          <span>
            <Leaf /> A better tomorrow
          </span>
        </div>
      </div>

      <section id="services" className="section services-section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <i /> INDIVIDUAL AI AGENTS
              </span>
              <h2>
                One focus.
                <br />
                <span className="muted-heading">Four agents for real work.</span>
              </h2>
            </div>
            <div className="heading-aside">
              <p>
                Start with the workflow that costs you time or missed
                opportunities. All prices and features are proposed for early
                access and confirmed before subscription.
              </p>
              <Link href="/services" className="text-link">
                Compare agents and pricing <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
          <div className="agent-home-grid">
            {allServices.map(service => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.id}
                  href={`/services/${service.id}`}
                  className="agent-home-card"
                >
                  <div className="agent-home-top">
                    <Icon size={25} strokeWidth={1.7} aria-hidden="true" />
                    <span>{service.number}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <strong>{service.monthlyPrice}</strong>
                  <p>{service.tagline}</p>
                  <span className="service-card-link">
                    View agent <ArrowUpRight size={16} />
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="agent-bundle-note">
            <Check size={19} aria-hidden="true" />
            <p>
              <strong>Proposed Supply Chain Launch Promotion:</strong> the
              Supply Chain Management Agent includes both the Sales Agent and
              Accounting Agent at no extra subscription fee.
            </p>
          </div>
        </div>
      </section>

      <section id="approach" className="section approach-section">
        <div className="wrap approach-layout">
          <div className="approach-art">
            <img
              src={assets.humanity}
              alt="Intelligent business tools overlooking a greener connected city"
              loading="lazy"
              width="1672"
              height="941"
            />
            <div className="art-note">
              <Leaf size={23} />
              <div>
                <strong>Technology serves people.</strong>
                <span>That’s where we begin.</span>
              </div>
            </div>
            <span className="image-index">THE FINELYBD PHILOSOPHY / 01</span>
          </div>
          <div className="approach-copy">
            <span className="eyebrow">
              <i /> THE HUMAN SIDE OF INTELLIGENCE
            </span>
            <h2>
              Better technology.
              <br />
              <span className="green-heading">A better tomorrow.</span>
            </h2>
            <p>
              We believe progress means more than doing things faster. It means
              making business more transparent, decisions more informed, and
              opportunities more accessible.
            </p>
            <p>
              Across Bangladesh and emerging markets, FinelyBD brings practical
              AI agents to customer conversations and everyday operations—with
              a forward-looking, people-first perspective.
            </p>
            <div className="approach-values">
              <span>
                <Check size={15} /> Expertise that understands your context
              </span>
              <span>
                <Check size={15} /> Insight that supports confident decisions
              </span>
              <span>
                <Check size={15} /> Progress that puts people first
              </span>
            </div>
            <Link href="/about" className="text-link">
              Get to know FinelyBD <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="process-section section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <i /> HOW WE MOVE FORWARD
              </span>
              <h2>Your goals. Our starting point.</h2>
            </div>
            <span className="process-intro">
              A conversation, not a one-size-fits-all solution.
            </span>
          </div>
          <div className="process-steps">
            <div>
              <span className="step-number">01</span>
              <Compass size={24} />
              <h3>Understand</h3>
              <p>
                We start with your business, your challenges, and what you want
                to achieve.
              </p>
            </div>
            <div>
              <span className="step-number">02</span>
              <Sparkles size={24} />
              <h3>Shape the solution</h3>
              <p>
                We define a practical agent scope around your workflow, volumes
                and priorities.
              </p>
            </div>
            <div>
              <span className="step-number">03</span>
              <ArrowUpRight size={26} />
              <h3>Move forward, together</h3>
              <p>
                Agree the scope, expectations, and proposed subscription terms
                before work begins.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="wrap cta-content">
          <div>
            <span className="eyebrow">LET’S BUILD WHAT’S NEXT</span>
            <h2>
              Your next chapter.
              <br />A little smarter.
            </h2>
            <p>Tell us about your business. Let’s explore what’s possible.</p>
          </div>
          <div className="cta-action">
            <Link href="/contact" className="btn btn-mint">
              Start a conversation <ArrowUpRight size={20} />
            </Link>
            <span>Initial enquiries are free. No commitment.</span>
          </div>
        </div>
      </section>
      <section className="mobile-teaser">
        <div className="wrap mobile-teaser-inner">
          <div className="mobile-teaser-copy">
            <span className="mini-icon">
              <Sparkles size={19} />
            </span>
            <div>
              <strong>FinelyBD, wherever you are.</strong>
              <p>The same thoughtful experience, on every screen.</p>
            </div>
          </div>
          <Link href="/mobile-app" className="text-link">
            Explore FinelyBD on mobile <ChevronRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

function ChartSymbol() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="21"
      height="21"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M4 20V12m6 8V8m6 12V4m5 16H2" />
      <path d="m3 7 6-4 5 1 6-3" />
    </svg>
  );
}
