import React from "react";
import { Navbar, Footer } from "@components/layout";
import { AutomationAreas, HowWeWork } from "@components/home/ImplementationProcess";
import { Team } from "@components/home/Team";
import { PageHero } from "@components/shared/PageHero";
import { ContactCta } from "@components/shared/ContactCta";
import { TileSection } from "@components/shared/TileSection";
import { Reveal } from "@components/shared/Reveal";
import { ArrowRightIcon } from "@components/shared/Icons";
import { useContent } from "../hooks/useContent";
import { CALENDLY_URL } from "../constants/links";
import styles from "./WdrozeniaPage.module.css";

export const WdrozeniaPage: React.FC = () => {
  const { content } = useContent();
  const { HERO, ELEMENTS, MCP, CTA } = content.IMPLEMENTATIONS_PAGE;

  return (
    <>
      <Navbar />
      <main>
        <PageHero label={HERO.LABEL} title={HERO.TITLE} subtitle={HERO.SUBTITLE}>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
            {HERO.BUTTON_PRIMARY}
            <ArrowRightIcon />
          </a>
          <a href="#jak-pracujemy" className="btn btn--ghost">
            {HERO.BUTTON_SECONDARY}
          </a>
        </PageHero>

        <TileSection id="zakres" copy={ELEMENTS} items={ELEMENTS.ITEMS} more={content.HOME_PAGE.SERVICES.MORE} />

        <section id="mcp" className="section section--sunken">
          <div className={`container ${styles.mcp}`}>
            <div>
              <p className="eyebrow">{MCP.EYEBROW}</p>
              <h2 className="section-title">{MCP.TITLE}</h2>
            </div>
            <Reveal className={styles.mcpText}>
              {MCP.PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>
          </div>
        </section>

        <AutomationAreas />
        <HowWeWork />
        <TileSection id="bezpieczenstwo" copy={content.SECURITY} items={content.SECURITY.ITEMS} />
        <Team />

        <ContactCta title={CTA.TITLE} description={CTA.DESCRIPTION} button={CTA.BUTTON_PRIMARY} />
      </main>
      <Footer />
    </>
  );
};
