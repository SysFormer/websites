import React from "react";
import { Link } from "react-router-dom";
import { useContent } from "../../hooks/useContent";
import type { SectionCopy, Tile } from "../../i18n/types";
import { Reveal } from "./Reveal";
import { ArrowRightIcon } from "./Icons";
import styles from "./TileSection.module.css";

interface TileSectionProps {
  id?: string;
  copy: SectionCopy;
  items: Tile[];
  /** Tiles per row on wide screens; a short last row stretches to fill it */
  columns?: 2 | 3 | 4;
  sunken?: boolean;
  /** Label of the link in tiles that point at a service page */
  more?: string;
  children?: React.ReactNode;
}

/** Section heading followed by a grid of titled tiles */
export const TileSection: React.FC<TileSectionProps> = ({
  id,
  copy,
  items,
  columns = 3,
  sunken = false,
  more,
  children,
}) => {
  const { content } = useContent();
  const { URLS } = content.NAV;

  return (
    <section id={id} className={sunken ? "section section--sunken" : "section"}>
      <div className="container">
        <div className="section-head">
          {copy.EYEBROW && <p className="eyebrow">{copy.EYEBROW}</p>}
          <h2 className="section-title">{copy.TITLE}</h2>
          {copy.LEAD && <p className="section-lead">{copy.LEAD}</p>}
        </div>

        <ul className={`${styles.grid} ${styles[`cols${columns}`]} ${sunken ? styles.onSunken : ""}`}>
          {items.map((item, index) => (
            <Reveal as="li" key={item.title} delay={(index % columns) * 70} className={styles.item}>
              {item.meta && <p className={styles.meta}>{item.meta}</p>}
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.link && more && (
                <Link to={`/${URLS[item.link]}`} className={styles.more}>
                  {more}
                  <ArrowRightIcon size={16} />
                </Link>
              )}
            </Reveal>
          ))}
        </ul>

        {children && <div className={styles.footer}>{children}</div>}
      </div>
    </section>
  );
};
