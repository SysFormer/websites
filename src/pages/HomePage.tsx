import React from "react";
import { Navbar, Footer } from "@components/layout";
import { TrustedBy } from "@components/home/TrustedBy";
import { CaseStudies } from "@components/home/CaseStudies";
import { Deliverables } from "@components/home/Deliverables";
import { Testimonials } from "@components/home/Testimonials";
import { Newsletter } from "@components/home/Newsletter";
import { ContactForm } from "@components/home/ContactForm";
import { ContactCta } from "@components/shared/ContactCta";
import { TileSection } from "@components/shared/TileSection";
import { HowWeWork } from "@components/home/ImplementationProcess";
import { Reveal } from "@components/shared/Reveal";
import {
  ArrowRightIcon,
  BoardIcon,
  BuildingIcon,
  CheckIcon,
  CodeIcon,
} from "@components/shared/Icons";
import { Link } from "react-router-dom";
import { useContent } from "../hooks/useContent";
import { CALENDLY_URL } from "../constants/links";
import type { AudienceIcon } from "../i18n/types";
import styles from "./HomePage.module.css";

const AUDIENCE_ICONS: Record<AudienceIcon, React.FC> = {
  board: BoardIcon,
  code: CodeIcon,
  building: BuildingIcon,
};

export const HomePage: React.FC = () => {
  const { content } = useContent();
  const { HERO, SERVICES, PLATFORM_BAND, FOR_WHO, WHY_US, CONTACT, CTA } = content.HOME_PAGE;

  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <p className="eyebrow">{HERO.LABEL}</p>
              <h1 className={styles.heroTitle}>
                <span className={styles.heroProblem}>{HERO.TITLE}</span> {HERO.TITLE_HIGHLIGHT}
              </h1>
              <p className={styles.heroSubtitle}>{HERO.SUBTITLE}</p>
              <div className={styles.heroActions}>
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                  {HERO.BUTTON_PRIMARY}
                  <ArrowRightIcon />
                </a>
                <a href="#uslugi" className="btn btn--ghost">
                  {HERO.BUTTON_SECONDARY}
                </a>
              </div>
              <ul className={styles.heroProof}>
                {HERO.PROOF.map((item) => (
                  <li key={item}>
                    <CheckIcon size={16} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <TrustedBy />

        <TileSection id="uslugi" copy={SERVICES} items={SERVICES.ITEMS} more={SERVICES.MORE} sunken />

        <CaseStudies />

        <Testimonials />

        {/* DLA KOGO */}
        <section id="dla-kogo" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{FOR_WHO.EYEBROW}</p>
              <h2 className="section-title">{FOR_WHO.TITLE}</h2>
            </div>
            <div className={styles.audienceGrid}>
              {FOR_WHO.CARDS.map((card, index) => {
                const Icon = AUDIENCE_ICONS[card.icon];
                return (
                  <Reveal key={card.title} delay={index * 90} className={styles.audienceCard}>
                    <span className={styles.audienceIcon}>
                      <Icon />
                    </span>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* DLACZEGO MY */}
        <section id="dlaczego-my" className="section section--sunken">
          <div className={`container ${styles.whyLayout}`}>
            <div className={`section-head ${styles.whyHead}`}>
              <p className="eyebrow">{WHY_US.EYEBROW}</p>
              <h2 className="section-title">{WHY_US.TITLE}</h2>
            </div>
            <ol className={styles.whyGrid}>
              {WHY_US.CARDS.map((card, index) => (
                <Reveal as="li" key={card.title} delay={index * 70} className={styles.whyCard}>
                  <span className="num">{index + 1}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <TileSection id="platforma" copy={PLATFORM_BAND} items={PLATFORM_BAND.ITEMS} columns={4}>
          <Link to={`/${content.NAV.URLS.PLATFORM}`} className="btn btn--primary">
            {PLATFORM_BAND.LINK}
            <ArrowRightIcon />
          </Link>
        </TileSection>

        <TileSection id="bezpieczenstwo" copy={content.SECURITY} items={content.SECURITY.ITEMS} sunken />

        <HowWeWork sunken={false} />

        <Deliverables withLinks sunken />

        <Newsletter />

        <ContactForm />

        <ContactCta
          eyebrow={CONTACT.EYEBROW}
          title={CONTACT.TITLE}
          description={CONTACT.SUBTITLE}
          benefits={CONTACT.BENEFITS}
          button={CTA.BUTTON_PRIMARY}
        />
      </main>

      {/* MOBILE STICKY CTA */}
      <div className={styles.mobileStickyCta}>
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--block">
          {content.MOBILE_CTA}
          <ArrowRightIcon />
        </a>
      </div>

      <Footer />
    </>
  );
};
