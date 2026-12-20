import React from "react";
import { Link } from "react-router-dom";
import { useContent } from "../../hooks/useContent";
import { CALENDLY_URL, CASE_STUDIES_PATH } from "../../constants/links";
import { ArrowRightIcon } from "../shared/Icons";
import { Reveal } from "../shared/Reveal";
import styles from "./CaseStudies.module.css";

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
          {content.CASE_STUDIES.map((study) => (
            <Reveal as="article" key={study.slug} className={styles.card}>
              <div className={styles.body}>
                <div className={styles.meta}>
                  {study.logo ? (
                    <img src={study.logo} alt={study.client} className={styles.logo} />
                  ) : (
                    <span className={styles.client}>{study.client}</span>
                  )}
                  <span className={styles.industry}>{study.industry}</span>
                </div>
                <h3 className={styles.title}>{study.title}</h3>
                <p className={styles.summary}>{study.summary}</p>
                <Link to={`/${CASE_STUDIES_PATH}/${study.slug}`} className="text-link">
                  {copy.READ_MORE}
                  <ArrowRightIcon />
                </Link>
              </div>

              <dl className={styles.results}>
                {study.results.map((result) => (
                  <div key={result.label} className={styles.result}>
                    <dt>{result.number}</dt>
                    <dd>{result.label}</dd>
                  </div>
                ))}
              </dl>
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
