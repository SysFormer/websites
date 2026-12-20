import React from "react";
import { useContent } from "../../hooks/useContent";
import type { Testimonial } from "../../i18n/types";
import { Reveal } from "../shared/Reveal";
import styles from "./Testimonials.module.css";

export const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <figure className={styles.card}>
    <blockquote className={styles.quote}>{testimonial.content}</blockquote>
    <figcaption className={styles.author}>
      {testimonial.image && (
        <img src={testimonial.image} alt="" className={styles.avatar} loading="lazy" width={48} height={48} />
      )}
      <span>
        <span className={styles.name}>{testimonial.author}</span>
        <span className={styles.role}>
          {testimonial.role}
          {testimonial.company && (
            <>
              {", "}
              {testimonial.companyUrl ? (
                <a href={testimonial.companyUrl} target="_blank" rel="noopener noreferrer">
                  {testimonial.company}
                </a>
              ) : (
                testimonial.company
              )}
            </>
          )}
        </span>
      </span>
    </figcaption>
  </figure>
);

export const Testimonials: React.FC = () => {
  const { content } = useContent();

  return (
    <section className="section section--sunken">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{content.HOME_PAGE.TESTIMONIALS.EYEBROW}</p>
          <h2 className="section-title">{content.HOME_PAGE.TESTIMONIALS.TITLE}</h2>
        </div>

        <div className={styles.grid}>
          {content.TESTIMONIALS.map((testimonial, index) => (
            <Reveal key={testimonial.author} delay={index * 90}>
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
