import React from "react";
import { useContent } from "../../hooks/useContent";
import { CALENDLY_URL } from "../../constants/links";
import { ArrowRightIcon, CheckIcon } from "./Icons";
import styles from "./ContactCta.module.css";

interface ContactCtaProps {
  title: string;
  description?: string;
  benefits?: string[];
  eyebrow?: string;
  button: string;
}

/** Closing call-to-action panel; anchors the "Kontakt" nav item on every page. */
export const ContactCta: React.FC<ContactCtaProps> = ({ title, description, benefits, eyebrow, button }) => {
  const { content } = useContent();

  return (
    <section id="kontakt" className={styles.section}>
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.copy}>
            {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
            <h2 className={styles.title}>{title}</h2>
            {description && <p className={styles.description}>{description}</p>}
          </div>

          <div className={styles.side}>
            {benefits && (
              <ul className={styles.benefits}>
                {benefits.map((benefit) => (
                  <li key={benefit}>
                    <CheckIcon size={18} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className={styles.buttons}>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn--ink">
                {button}
                <ArrowRightIcon />
              </a>
              <a href={content.CONTACT.phoneLink} className="btn btn--on-accent">
                {content.CONTACT.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
