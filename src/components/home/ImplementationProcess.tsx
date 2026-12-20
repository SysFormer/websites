import React from "react";
import { useContent } from "../../hooks/useContent";
import { Reveal } from "../shared/Reveal";
import styles from "./ImplementationProcess.module.css";

export const ImplementationProcess: React.FC = () => {
  const { content } = useContent();
  const copy = content.IMPLEMENTATION;

  return (
    <>
      <section id="proces" className="section section--sunken">
        <div className={`container ${styles.process}`}>
          <h2 className={`section-title ${styles.processTitle}`}>{copy.PROCESS_TITLE}</h2>
          <ol className={styles.steps}>
            {content.PROCESS_STEPS.map((step, index) => (
              <Reveal as="li" key={step.title} className={styles.step}>
                <span className="num">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">{copy.AREAS.TITLE}</h2>
            <p className="section-lead">{copy.AREAS.SUBTITLE}</p>
          </div>
          <ul className={styles.areas}>
            {content.AUTOMATION_AREAS.map((area, index) => (
              <Reveal as="li" key={area.title} delay={(index % 3) * 70} className={styles.area}>
                <span className="num">{index + 1}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};
