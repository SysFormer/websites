import React from "react";
import { Link } from "react-router-dom";
import { useContent } from "../../hooks/useContent";
import { CALENDLY_URL, CASE_STUDIES_PATH } from "../../constants/links";
import { ArrowRightIcon } from "../shared/Icons";
import { Reveal } from "../shared/Reveal";
import styles from "./CaseStudies.module.css";

/** Words ("Thousands") and long figures ("2000+") need a smaller size to fit the tile */
const statSize = (value: string, word: string, long: string) =>
  !/\d/.test(value) ? word : value.length >= 5 ? long : "";

export const CaseStudies: React.FC = () => {
  const { content } = useContent();
  const copy = content.HOME_PAGE.CASE_STUDIES;

  return (
    <section id="case-studies" className="section">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{copy.EYEBROW}</p>
          <h2 className="section-title">{copy.TITLE}</h2>
        </div>

        <div className={styles.list}>
          {content.CASE_STUDIES.filter((study) => !study.draft).map((study) => (
            <Reveal as="article" key={study.slug} className={styles.card}>
              <Link to={`/${CASE_STUDIES_PATH}/${study.slug}`} className={styles.stat}>
                <span className={`${styles.statNumber} ${statSize(study.heroStat.number, styles.statWord, styles.statLong)}`}>
                  {study.heroStat.number}
                </span>
                <span className={styles.statLabel}>{study.heroStat.label}</span>
              </Link>

              <div className={styles.body}>
                <p className="eyebrow">
                  {[study.client, study.industry, study.country].filter(Boolean).join(" · ")}
                </p>
                <h3 className={styles.title}>{study.title}</h3>
                <p className={styles.summary}>{study.summary}</p>
                <Link to={`/${CASE_STUDIES_PATH}/${study.slug}`} className="text-link">
                  {copy.READ_MORE}
                  <ArrowRightIcon />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <div className={styles.cta}>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
            {copy.CTA}
            <ArrowRightIcon />
          </a>
        </div>
      </div>
    </section>
  );
};
