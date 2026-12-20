import React from "react";
import { Link } from "react-router-dom";
import { useContent } from "../../hooks/useContent";
import { Reveal } from "../shared/Reveal";
import { ArrowRightIcon } from "../shared/Icons";
import styles from "./Deliverables.module.css";

interface DeliverablesProps {
  /** Links to the implementation and training pages, shown on the home page */
  withLinks?: boolean;
  sunken?: boolean;
}

/** The six things every project is built from */
export const Deliverables: React.FC<DeliverablesProps> = ({ withLinks = false, sunken = false }) => {
  const { content } = useContent();
  const copy = content.DELIVERABLES;
  const { URLS } = content.NAV;

  return (
    <section id="oferta" className={sunken ? "section section--sunken" : "section"}>
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{copy.EYEBROW}</p>
          <h2 className="section-title">{copy.TITLE}</h2>
          <p className="section-lead">{copy.LEAD}</p>
        </div>

        <ol className={sunken ? `${styles.grid} ${styles.onSunken}` : styles.grid}>
          {copy.ITEMS.map((item, index) => (
            <Reveal as="li" key={item.title} delay={(index % 3) * 70} className={styles.item}>
              <span className="num">{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </ol>

        {withLinks && (
          <div className={styles.links}>
            <Link to={`/${URLS.IMPLEMENTATIONS}`} className="btn btn--primary">
              {copy.LINK_IMPLEMENTATIONS}
              <ArrowRightIcon />
            </Link>
            <Link to={`/${URLS.TRAINING}`} className="btn btn--ghost">
              {copy.LINK_TRAINING}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
