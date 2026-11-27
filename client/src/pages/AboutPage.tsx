import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { assets, leaders } from "@/data/brand";

function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
}) {
  return (
    <section
      className="page-hero"
      style={{ backgroundImage: `url(${assets.hero})` }}
      aria-labelledby="page-heading"
    >
      <div className="page-hero-content wrap">
        <span className="eyebrow"><i /> {eyebrow}</span>
        <h1 id="page-heading" className="page-heading">{title}</h1>
        <p className="page-intro">{intro}</p>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT FINELYBD"
        title={<>Intelligence that<br /><span>keeps people in view.</span></>}
        intro="We build focused AI agents for everyday business work, with practical scope, clear proposed terms and a human-centered view of progress."
      />
      <div className="supporting-content">
        <section className="section content-section" aria-labelledby="mission-heading">
          <div className="wrap split-layout">
            <div>
              <span className="eyebrow"><i /> OUR MISSION</span>
              <h2 id="mission-heading" className="section-heading">
                Technology should make better decisions feel more human.
              </h2>
            </div>
            <div>
              <p>
                FinelyBD exists to make useful AI more accessible. We pair
                technical discipline with a willingness to listen, so each agent
                serves real people and a clearly defined operating workflow.
              </p>
              <p>
                Our human-centered mission is simple: support meaningful
                progress without losing sight of the people who carry it forward.
              </p>
            </div>
          </div>
        </section>

        <section className="section humanity-section" aria-labelledby="humanity-heading">
          <div className="wrap split-layout">
            <div className="detail-card">
              <span className="eyebrow"><i /> THE HUMAN SIDE OF INTELLIGENCE</span>
              <h2 id="humanity-heading">Clarity creates room for possibility.</h2>
              <p>
                From a customer reply to a supplier reorder, good automation
                should leave people with more time and understanding, not more
                mystery.
              </p>
              <div className="capabilities">
                <span><Check size={15} /> Context before recommendation</span>
                <span><Check size={15} /> Responsible use of information</span>
                <span><Check size={15} /> Progress that can be explained</span>
              </div>
            </div>
            <figure className="humanity-visual">
              <img
                src={assets.humanity}
                alt="A connected city landscape representing technology in service of people"
                loading="lazy"
              />
              <figcaption>Human purpose, intelligent possibility.</figcaption>
            </figure>
          </div>
        </section>

        <section id="leadership" className="section content-section" aria-labelledby="leadership-heading">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow"><i /> LEADERSHIP</span>
                <h2 id="leadership-heading">People behind the perspective.</h2>
              </div>
              <p>
                Leadership grounded in governance, execution, and the practical
                application of AI to everyday business work.
              </p>
            </div>
            <div className="leadership-grid">
              {leaders.map(leader => (
                <article className="leader-card" key={leader.name}>
                  <div className="leader-initials" aria-hidden="true">{leader.initials}</div>
                  <span className="small-note">{leader.role}</span>
                  <h3>{leader.name}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
