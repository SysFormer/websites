import React from "react";
import styles from "./PageHero.module.css";

interface PageHeroProps {
  label: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

/** Shared hero for inner pages. `children` renders the action row. */
export const PageHero: React.FC<PageHeroProps> = ({ label, title, subtitle, children }) => (
  <section className={styles.hero}>
    <div className={styles.grid} aria-hidden="true" />
    <div className={`container ${styles.inner}`}>
      <p className="eyebrow">{label}</p>
      <h1 className={styles.title}>{title}</h1>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      {children && <div className={styles.actions}>{children}</div>}
    </div>
  </section>
);
