import React from "react";
import { useContent } from "../../hooks/useContent";
import { Reveal } from "../shared/Reveal";
import styles from "./Team.module.css";

export const Team: React.FC = () => {
  const { content } = useContent();

  return (
    <section id="team" className="section section--sunken">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">{content.TEAM_COMPONENT.TITLE}</h2>
          <p className="section-lead">{content.TEAM_COMPONENT.DESCRIPTION}</p>
        </div>
        <ul className={styles.grid}>
          {content.TEAM_MEMBERS.map((member, index) => (
            <Reveal as="li" key={member.name} delay={index * 70} className={styles.member}>
              <img src={member.image} alt={member.name} className={styles.photo} loading="lazy" />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};
