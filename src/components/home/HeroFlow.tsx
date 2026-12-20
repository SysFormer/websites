import React, { useEffect, useState } from "react";
import { useContent } from "../../hooks/useContent";
import { CheckIcon } from "../shared/Icons";
import styles from "./HeroFlow.module.css";

const STEP_MS = 1150;
const HOLD_MS = 3200;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Hero illustration: an example automation run ticking through its steps on a loop.
 * `done` counts finished steps; the step at index `done` is the one in progress.
 */
export const HeroFlow: React.FC = () => {
  const { content } = useContent();
  const flow = content.HOME_PAGE.HERO.FLOW;
  const total = flow.STEPS.length;
  const [animate] = useState(() => !prefersReducedMotion());
  const [done, setDone] = useState(animate ? 0 : total);

  useEffect(() => {
    if (!animate) return;
    const finished = done >= total;
    const timer = window.setTimeout(
      () => setDone(finished ? 0 : done + 1),
      finished ? HOLD_MS : STEP_MS
    );
    return () => window.clearTimeout(timer);
  }, [animate, done, total]);

  const finished = done >= total;

  return (
    <div className={styles.panel} aria-hidden="true">
      <div className={styles.header}>
        <div>
          <p className={styles.tag}>{flow.TAG}</p>
          <p className={styles.title}>{flow.TITLE}</p>
        </div>
        <span className={`${styles.status} ${finished ? styles.statusDone : ""}`}>
          <i />
          {finished ? flow.DONE : flow.RUNNING}
        </span>
      </div>

      <ol className={styles.steps}>
        {flow.STEPS.map((step, index) => {
          const state = index < done ? styles.done : index === done ? styles.running : "";
          return (
            <li key={step.label} className={`${styles.step} ${state}`}>
              <span className={styles.node}>
                <CheckIcon size={12} />
              </span>
              <span className={styles.label}>{step.label}</span>
              <span className={styles.tool}>{step.tool}</span>
            </li>
          );
        })}
      </ol>

      <div className={`${styles.footer} ${finished ? styles.footerDone : ""}`}>
        <span className={styles.progress}>
          <span style={{ transform: `scaleX(${Math.min(done, total) / total})` }} />
        </span>
        <span className={styles.footerText}>{flow.FOOTER}</span>
      </div>
    </div>
  );
};
