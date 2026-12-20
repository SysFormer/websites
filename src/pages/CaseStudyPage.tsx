import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Navbar, Footer } from "@components/layout";
import { ContactCta } from "@components/shared/ContactCta";
import { ArrowLeftIcon, CheckIcon } from "@components/shared/Icons";
import { Reveal } from "@components/shared/Reveal";
import { TestimonialCard } from "@components/home/Testimonials";
import { useContent } from "../hooks/useContent";
import styles from "./CaseStudyPage.module.css";

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams();
  const { content } = useContent();
  const copy = content.CASE_STUDY_PAGE;
  const study = content.CASE_STUDIES.find((item) => item.slug === slug);

  useEffect(() => {
    if (!study) return;
    const previous = document.title;
    document.title = `${study.title} | Sysformer`;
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
  const facts = [
    { label: copy.CLIENT, value: study.client, url: study.url },
    { label: copy.INDUSTRY, value: study.industry },
    { label: copy.SCOPE, value: study.scope },
  ];

  return (
    <>
      <Navbar />
      <main>
        <header className={styles.hero}>
          <div className={styles.heroGrid} aria-hidden="true" />
          <div className={`container ${styles.heroInner}`}>
            {backLink}
            <p className="eyebrow">{copy.EYEBROW}</p>
            <h1 className={styles.title}>{study.title}</h1>
            <p className={styles.intro}>{study.intro}</p>

            <dl className={styles.facts}>
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>
                    {fact.url ? (
                      <a href={fact.url} target="_blank" rel="noopener noreferrer">
                        {fact.value}
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <section className={styles.resultsBand} aria-label={copy.RESULTS}>
          <dl className={`container ${styles.results}`}>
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
              <div className={styles.blockContent}>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.items && (
                  <ul className="check-list">
                    {section.items.map((item) => (
                      <li key={item}>
                        <CheckIcon />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}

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
