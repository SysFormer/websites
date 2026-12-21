import React from "react";
import { useContent } from "../../hooks/useContent";
import { Reveal } from "../shared/Reveal";
import styles from "./ImplementationProcess.module.css";

/** Departments we most often automate first */
export const AutomationAreas: React.FC = () => {
  const { content } = useContent();
  const copy = content.IMPLEMENTATION;

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">{copy.AREAS.TITLE}</h2>
          <p className="section-lead">{copy.AREAS.SUBTITLE}</p>
        </div>
        <ul className={styles.areas}>
          {content.AUTOMATION_AREAS.map((area, index) => (
            <Reveal as="li" key={area.title} delay={(index % 3) * 70} className={styles.area}>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

/** The four stages of an engagement, with a decision after each */
export const HowWeWork: React.FC<{ sunken?: boolean }> = ({ sunken = true }) => {
  const { content } = useContent();
  const copy = content.HOW_WE_WORK;

  return (
    <section id="jak-pracujemy" className={sunken ? "section section--sunken" : "section"}>
      <div className={`container ${styles.process}`}>
        <div className={styles.processTitle}>
          {copy.EYEBROW && <p className="eyebrow">{copy.EYEBROW}</p>}
          <h2 className="section-title">{copy.TITLE}</h2>
        </div>
        <div>
          <ol className={styles.steps}>
            {copy.STEPS.map((step, index) => (
              <Reveal as="li" key={step.title} className={styles.step}>
                <span className="num">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  {step.duration && <p className={styles.duration}>{step.duration}</p>}
                  <p>{step.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <p className={styles.note}>{copy.NOTE}</p>
        </div>
      </div>
    </section>
  );
};
