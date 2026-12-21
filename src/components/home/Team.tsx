import React, { useId, useState } from "react";
import { Link } from "react-router-dom";
import { useContent } from "../../hooks/useContent";
import type { TeamMember } from "../../i18n/types";
import { Reveal } from "../shared/Reveal";
import styles from "./Team.module.css";

interface MemberCardProps {
  member: TeamMember;
  delay: number;
  showMore: string;
  showLess: string;
  serviceUrl: string;
}

const MemberCard: React.FC<MemberCardProps> = ({ member, delay, showMore, showLess, serviceUrl }) => {
  const [open, setOpen] = useState(false);
  const moreId = useId();

  return (
    <Reveal as="li" delay={delay} className={styles.member}>
      <img src={member.image} alt={member.name} className={styles.photo} loading="lazy" />
      <h3>{member.name}</h3>
      <p className={styles.role}>{member.role}</p>
      {member.service && (
        <Link to={serviceUrl} className={styles.service}>
          {member.service}
        </Link>
      )}
      {member.bio && <p className={styles.bio}>{member.bio}</p>}
      {member.more && (
        <>
          <p id={moreId} className={styles.bio} hidden={!open}>
            {member.more}
          </p>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={moreId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? showLess : showMore}
          </button>
        </>
      )}
    </Reveal>
  );
};

interface TeamProps {
  /** Names to show; everyone when left out */
  only?: string[];
  title?: string;
  lead?: string;
}

export const Team: React.FC<TeamProps> = ({ only, title, lead }) => {
  const { content } = useContent();
  const copy = content.TEAM_COMPONENT;
  const members = only
    ? content.TEAM_MEMBERS.filter((member) => only.includes(member.name))
    : content.TEAM_MEMBERS;

  return (
    <section id="team" className="section section--sunken">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">{title ?? copy.TITLE}</h2>
          <p className="section-lead">{lead ?? copy.DESCRIPTION}</p>
        </div>
        <ul className={styles.grid}>
          {members.map((member, index) => (
            <MemberCard
              key={member.name}
              member={member}
              delay={index * 70}
              showMore={copy.SHOW_MORE}
              showLess={copy.SHOW_LESS}
              serviceUrl={`/${content.NAV.URLS.PLATFORM}`}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};
