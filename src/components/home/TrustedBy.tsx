import React from "react";
import { useContent } from "../../hooks/useContent";
import { asset } from "../../constants/links";
import styles from "./TrustedBy.module.css";

interface Client {
  name: string;
  url: string;
  /** Without a logo file the name is set as a text wordmark */
  logo?: string;
  /** Rendered logo height in px — tuned per mark so they read at equal optical size */
  height?: number;
  /** Keep the mark's own colours instead of flattening it to ink (for tile logos that are a filled shape) */
  fullColor?: boolean;
  /** Not shown until the client approves being listed */
  hidden?: boolean;
}

const CLIENTS: Client[] = [
  {
    name: "Columbus Energy",
    logo: asset("image/clients/columbus-energy.svg"),
    url: "https://columbusenergy.pl/",
    height: 53,
    fullColor: true,
    // Waiting for the client's sign-off; remove this line to show the logo
    hidden: true,
  },
  {
    name: "Oxide",
    logo: asset("image/clients/oxide.svg"),
    url: "https://oxide.pl/",
    height: 31,
  },
  {
    name: "Cookie3",
    logo: asset("image/clients/cookie3.svg"),
    url: "https://www.cookie3.com/",
    height: 31,
  },
  {
    name: "Web3 Software",
    logo: asset("image/clients/web3software.webp"),
    url: "https://web3software.dev/",
    height: 29,
  },
];

export const TrustedBy: React.FC = () => {
  const { content } = useContent();

  return (
    <section className={styles.section} aria-label={content.TRUSTED_BY.TITLE}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.title}>{content.TRUSTED_BY.TITLE}</p>
        <ul className={styles.list}>
          {CLIENTS.filter((client) => !client.hidden).map((client) => (
            <li key={client.name}>
              <a
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                className={client.fullColor ? `${styles.client} ${styles.fullColor}` : styles.client}
              >
                {client.logo ? (
                  <img src={client.logo} alt={client.name} style={{ height: client.height }} />
                ) : (
                  <span className={styles.wordmark}>{client.name}</span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
