import React from "react";
import { useContent } from "../../hooks/useContent";
import { Reveal } from "../shared/Reveal";
import styles from "./WhyChoose.module.css";

export const WhyChoose: React.FC = () => {
  const { content } = useContent();
  const copy = content.WHY_CHOOSE_COMPONENT;

  return (
    <section className="section">
      <div className={`container ${styles.layout}`}>
        <div>
          <h2 className={`section-title ${styles.title}`}>{copy.TITLE}</h2>
          <ol className={styles.list}>
            {content.WHY_CHOOSE_ITEMS.map((item, index) => (
              <Reveal as="li" key={item.title} className={styles.item}>
                <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className={styles.philosophy}>
          <h3>{copy.PHILOSOPHY.TITLE}</h3>
          <p>{copy.PHILOSOPHY.DESCRIPTION}</p>
        </Reveal>
      </div>
    </section>
  );
};
