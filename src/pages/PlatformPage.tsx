import React from "react";
import { Link } from "react-router-dom";
import { Navbar, Footer } from "@components/layout";
import { Team } from "@components/home/Team";
import { PageHero } from "@components/shared/PageHero";
import { ContactCta } from "@components/shared/ContactCta";
import { TileSection } from "@components/shared/TileSection";
import { Reveal } from "@components/shared/Reveal";
import { ArrowRightIcon } from "@components/shared/Icons";
import { useContent } from "../hooks/useContent";
import { CALENDLY_URL } from "../constants/links";
import styles from "./PlatformPage.module.css";

/** People who run the platform service */
const PLATFORM_TEAM = ["Łukasz Corn", "Artur Spychalla"];

export const PlatformPage: React.FC = () => {
  const { content } = useContent();
  const { HERO, SCOPE, OFFERS, TOGETHER, TEAM_TITLE, TEAM_LEAD, CTA } = content.PLATFORM_PAGE;
  const [areaLabel, doLabel, resultLabel] = SCOPE.COLUMNS;

  return (
    <>
      <Navbar />
      <main>
        <PageHero label={HERO.LABEL} title={HERO.TITLE} subtitle={HERO.SUBTITLE}>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
            {HERO.BUTTON_PRIMARY}
            <ArrowRightIcon />
          </a>
          <a href="#zakres" className="btn btn--ghost">
            {HERO.BUTTON_SECONDARY}
          </a>
        </PageHero>

        <section id="zakres" className="section">
          <div className="container">
            <div className="section-head">
              {SCOPE.EYEBROW && <p className="eyebrow">{SCOPE.EYEBROW}</p>}
              <h2 className="section-title">{SCOPE.TITLE}</h2>
              {SCOPE.LEAD && <p className="section-lead">{SCOPE.LEAD}</p>}
            </div>
            <table className={styles.scope}>
              <thead>
                <tr>
                  <th scope="col">{areaLabel}</th>
                  <th scope="col">{doLabel}</th>
                  <th scope="col">{resultLabel}</th>
                </tr>
              </thead>
              <tbody>
                {SCOPE.ROWS.map(([area, work, result]) => (
                  <tr key={area}>
                    <th scope="row">{area}</th>
                    <td data-label={doLabel}>{work}</td>
                    <td data-label={resultLabel}>{result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <TileSection id="bezpieczenstwo" copy={content.SECURITY} items={content.SECURITY.ITEMS} sunken />

        <TileSection id="jak-zaczac" copy={OFFERS} items={OFFERS.ITEMS} />

        <section className="section">
          <div className="container">
            <Reveal className={styles.together}>
              <h2 className="section-title">{TOGETHER.TITLE}</h2>
              <div>
                <p>{TOGETHER.TEXT}</p>
                <Link to={`/${content.NAV.URLS.IMPLEMENTATIONS}`} className="btn btn--ghost">
                  {TOGETHER.LINK}
                  <ArrowRightIcon />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <Team only={PLATFORM_TEAM} title={TEAM_TITLE} lead={TEAM_LEAD} />

        <ContactCta title={CTA.TITLE} description={CTA.DESCRIPTION} button={CTA.BUTTON_PRIMARY} />
      </main>
      <Footer />
    </>
  );
};
