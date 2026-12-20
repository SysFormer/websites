import React from "react";
import { useContent } from "@hooks/useContent";
import { useLanguage } from "../../i18n/context";
import { CheckIcon } from "../shared/Icons";
import { Reveal } from "../shared/Reveal";
import styles from "./Training.module.css";

const NUMBER_LOCALE = { pl: "pl-PL", en: "en-US" } as const;
const CURRENCY = "PLN";

export const Training: React.FC = () => {
  const { content } = useContent();
  const { locale } = useLanguage();
  const copy = content.TRAINING_COMPONENT;

  return (
    <>
      <section id="szkolenie" className="section">
        <div className={`container ${styles.intro}`}>
          <div>
            <div className="section-head">
              <h2 className="section-title">{copy.TITLE}</h2>
              <p className="section-lead">{copy.DESCRIPTION}</p>
            </div>

            <h3 className={styles.featuresTitle}>{copy.FEATURES_TITLE}</h3>
            <ul className="check-list">
              {content.TRAINING_FEATURES.map((feature) => (
                <li key={feature}>
                  <CheckIcon />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <Reveal className={styles.priceBox}>
            <p className={styles.priceLabel}>{copy.PRICE.TITLE}</p>
            <p className={styles.price}>
              {copy.PRICE.VALUE.toLocaleString(NUMBER_LOCALE[locale])} <span>{CURRENCY}</span>
            </p>
            <p className={styles.priceNote}>{copy.PRICE.NOTE}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--sunken">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">{copy.AGENDA.TITLE}</h2>
            <p className="section-lead">{copy.AGENDA.SUBTITLE}</p>
          </div>

          <ol className={styles.agenda}>
            {content.AGENDA_ITEMS.map((item, index) => (
              <Reveal as="li" key={item.number} delay={(index % 3) * 70} className={styles.agendaItem}>
                <span className={styles.agendaNumber}>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
};
