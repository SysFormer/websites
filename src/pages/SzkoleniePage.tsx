import React from "react";
import { Navbar, Footer } from "@components/layout";
import { Training } from "@components/home/Training";
import { Team } from "@components/home/Team";
import { PageHero } from "@components/shared/PageHero";
import { ContactCta } from "@components/shared/ContactCta";
import { TileSection } from "@components/shared/TileSection";
import { ArrowRightIcon } from "@components/shared/Icons";
import { useContent } from "../hooks/useContent";
import { CALENDLY_URL } from "../constants/links";

export const SzkoleniePage: React.FC = () => {
  const { content } = useContent();
  const { HERO, CTA } = content.TRAINING_PAGE;

  return (
    <>
      <Navbar />
      <main>
        <PageHero label={HERO.LABEL} title={HERO.TITLE} subtitle={HERO.SUBTITLE}>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
            {HERO.BUTTON_PRIMARY}
            <ArrowRightIcon />
          </a>
          <a href="#szkolenie" className="btn btn--ghost">
            {HERO.BUTTON_SECONDARY}
          </a>
        </PageHero>

        <Training />
        <TileSection
          id="warianty"
          copy={content.TRAINING_COMPONENT.VARIANTS}
          items={content.TRAINING_COMPONENT.VARIANTS.ITEMS}
        />
        <Team />

        <ContactCta title={CTA.TITLE} description={CTA.DESCRIPTION} button={CTA.BUTTON_PRIMARY} />
      </main>
      <Footer />
    </>
  );
};
