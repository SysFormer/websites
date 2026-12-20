import React from "react";
import { Link } from "react-router-dom";
import { Navbar, Footer } from "@components/layout";
import { HeroFlow } from "@components/home/HeroFlow";
import { TrustedBy } from "@components/home/TrustedBy";
import { CaseStudies } from "@components/home/CaseStudies";
import { Testimonials } from "@components/home/Testimonials";
import { Newsletter } from "@components/home/Newsletter";
import { ContactCta } from "@components/shared/ContactCta";
import { Reveal } from "@components/shared/Reveal";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BoardIcon,
  BuildingIcon,
  CheckIcon,
  CodeIcon,
} from "@components/shared/Icons";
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
  const { HERO, FOR_WHO, WHY_US, SOLUTIONS, CONTACT, CTA } = content.HOME_PAGE;

  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className={styles.hero}>
          <div className={styles.heroGrid} aria-hidden="true" />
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
                <a href="#newsletter" className="btn btn--ghost">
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

            <div className={styles.heroVisual}>
              <HeroFlow />
            </div>
          </div>
        </section>

        <TrustedBy />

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
                  <span className={styles.whyIndex}>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* OFERTA */}
        <section id="oferta" className="section">
          <div className="container">
            <div className={styles.solutionsHead}>
              <div className="section-head">
                <p className="eyebrow">{SOLUTIONS.EYEBROW}</p>
                <h2 className="section-title">{SOLUTIONS.TITLE}</h2>
              </div>
              <p className={styles.solutionsLead}>{SOLUTIONS.DESCRIPTION}</p>
            </div>

            <h3 className={styles.solutionsSubheading}>{SOLUTIONS.SUBHEADING}</h3>
            <div className={styles.solutionsGrid}>
              {[SOLUTIONS.CARDS.TRAINING, SOLUTIONS.CARDS.FLOWONE].map((card, index) => (
                <Reveal key={card.URL} delay={index * 90}>
                  <Link to={card.URL} className={styles.solutionCard}>
                    <span className={styles.solutionTop}>
                      <span className={styles.solutionTag}>{card.TAG}</span>
                      <span className={styles.solutionArrow}>
                        <ArrowUpRightIcon size={20} />
                      </span>
                    </span>
                    <span className={styles.solutionTitle}>{card.TITLE}</span>
                    <span className={styles.solutionDescription}>{card.DESCRIPTION}</span>
                    <span className={styles.solutionLink}>{card.LINK}</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Newsletter />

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
