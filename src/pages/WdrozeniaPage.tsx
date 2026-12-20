import React from "react";
import { Navbar, Footer } from "@components/layout";
import { Deliverables } from "@components/home/Deliverables";
import { ImplementationProcess } from "@components/home/ImplementationProcess";
import { WhyChoose } from "@components/home/WhyChoose";
import { Team } from "@components/home/Team";
import { PageHero } from "@components/shared/PageHero";
import { ContactCta } from "@components/shared/ContactCta";
import { ArrowRightIcon } from "@components/shared/Icons";
import { useContent } from "../hooks/useContent";
import { CALENDLY_URL } from "../constants/links";

export const WdrozeniaPage: React.FC = () => {
  const { content } = useContent();
  const { HERO, CTA } = content.IMPLEMENTATIONS_PAGE;

  return (
    <>
      <Navbar />
      <main>
        <PageHero label={HERO.LABEL} title={HERO.TITLE} subtitle={HERO.SUBTITLE}>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
            {HERO.BUTTON_PRIMARY}
            <ArrowRightIcon />
          </a>
          <a href="#proces" className="btn btn--ghost">
            {HERO.BUTTON_SECONDARY}
          </a>
        </PageHero>

        <Deliverables />
        <ImplementationProcess />
        <WhyChoose />
        <Team />

        <ContactCta title={CTA.TITLE} description={CTA.DESCRIPTION} button={CTA.BUTTON_PRIMARY} />
      </main>
      <Footer />
    </>
  );
};
