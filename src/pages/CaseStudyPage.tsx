import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Navbar, Footer } from "@components/layout";
import { ContactCta } from "@components/shared/ContactCta";
import { ArrowLeftIcon } from "@components/shared/Icons";
import { Reveal } from "@components/shared/Reveal";
import { TestimonialCard } from "@components/home/Testimonials";
import { useContent } from "../hooks/useContent";
import styles from "./CaseStudyPage.module.css";

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams();
  const { content } = useContent();
  const copy = content.CASE_STUDY_PAGE;
  const study = content.CASE_STUDIES.find((item) => item.slug === slug && !item.draft);

  useEffect(() => {
    if (!study) return;
    const previous = document.title;
    document.title = `${study.client} — case study | SysFormers`;
    return () => {
      document.title = previous;
    };
  }, [study]);

  const backLink = (
    <Link to="/" state={{ scrollTo: "case-studies" }} className={styles.back}>
      <ArrowLeftIcon size={16} />
      {copy.BACK}
    </Link>
  );

  if (!study) {
    return (
      <>
        <Navbar />
        <main className={styles.notFound}>
          <div className="container">
            <h1 className="section-title">{copy.NOT_FOUND}</h1>
            {backLink}
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const testimonial = content.TESTIMONIALS.find((item) => item.author === study.testimonialAuthor);

  return (
    <>
      <Navbar />
      <main>
        <header className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            {backLink}
            <p className="eyebrow">
              {study.url ? (
                <a href={study.url} target="_blank" rel="noopener noreferrer" className={styles.clientLink}>
                  {study.client}
                </a>
              ) : (
                study.client
              )}
              {[study.industry, study.country].filter(Boolean).map((item) => ` · ${item}`)}
            </p>
            <h1 className={styles.title}>{study.title}</h1>
            <p className={styles.lead}>{study.summary}</p>
          </div>
        </header>

        <section className="container" aria-label={copy.RESULTS}>
          <div className={styles.heroStat}>
            <p
              className={`${styles.heroStatNumber} ${
                !/\d/.test(study.heroStat.number)
                  ? styles.heroStatWord
                  : study.heroStat.number.length >= 5
                    ? styles.heroStatLong
                    : ""
              }`}
            >
              {study.heroStat.number}
            </p>
            <p className={styles.heroStatLabel}>{study.heroStat.label}</p>
          </div>
          <dl className={styles.results}>
            {study.results.map((result) => (
              <div key={result.label} className={styles.result}>
                <dt>{result.number}</dt>
                <dd>{result.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className={`container ${styles.body}`}>
          {study.sections.map((section) => (
            <Reveal as="section" key={section.title} className={styles.block}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className={styles.prose}>
                  {paragraph}
                </p>
              ))}
            </Reveal>
          ))}

          {study.steps && (
            <Reveal as="section" className={styles.block}>
              <h2>{study.steps.title}</h2>
              <ol className={styles.steps}>
                {study.steps.items.map((step, index) => (
                  <li key={step.title}>
                    <span className="num">{index + 1}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          )}

          {study.outcomes && (
            <Reveal as="section" className={styles.block}>
              <h2>{study.outcomes.title}</h2>
              <ul className={styles.outcomes}>
                {study.outcomes.items.map((item) => (
                  <li key={item.text}>
                    {item.lead && <strong>{item.lead}: </strong>}
                    {item.text}
                  </li>
                ))}
              </ul>
              {study.outcomes.closing && <p className={styles.prose}>{study.outcomes.closing}</p>}
            </Reveal>
          )}

          {testimonial && (
            <Reveal className={styles.testimonial}>
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          )}
        </div>

        <ContactCta
          title={copy.CTA_TITLE}
          description={copy.CTA_DESCRIPTION}
          button={content.HOME_PAGE.CTA.BUTTON_PRIMARY}
        />
      </main>
      <Footer />
    </>
  );
};
