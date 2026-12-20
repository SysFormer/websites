import React, { useState } from "react";
import { useContent } from "../../hooks/useContent";
import { NEWSLETTER_ENDPOINT } from "../../constants/links";
import { CheckIcon } from "../shared/Icons";
import styles from "./Newsletter.module.css";

type Status = "idle" | "loading" | "success";

/**
 * Posts to Buttondown through a hidden form + iframe: the embed endpoint has no CORS
 * headers, so a fetch() can't read the response. Success is therefore optimistic.
 */
const subscribe = (email: string, onDone: () => void) => {
  const iframe = document.createElement("iframe");
  iframe.name = "buttondown-iframe";
  iframe.style.display = "none";

  const form = document.createElement("form");
  form.method = "POST";
  form.action = NEWSLETTER_ENDPOINT;
  form.target = iframe.name;
  form.style.display = "none";

  Object.entries({ email, tag: "website" }).forEach(([name, value]) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.appendChild(input);
  });

  document.body.append(iframe, form);
  form.submit();

  window.setTimeout(() => {
    form.remove();
    iframe.remove();
    onDone();
  }, 1500);
};

export const Newsletter: React.FC = () => {
  const { content } = useContent();
  const copy = content.HOME_PAGE.NEWSLETTER;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("loading");
    subscribe(email, () => {
      setStatus("success");
      setEmail("");
      window.setTimeout(() => setStatus("idle"), 5000);
    });
  };

  const buttonLabel =
    status === "loading"
      ? content.NEWSLETTER_STATUS.LOADING
      : status === "success"
        ? content.NEWSLETTER_STATUS.SUCCESS
        : copy.BUTTON;

  return (
    <section id="newsletter" className="section">
      <div className={`container ${styles.wrapper}`}>
        <div className={styles.copy}>
          <p className="eyebrow">{copy.EYEBROW}</p>
          <h2 className="section-title">{copy.TITLE}</h2>
          <p className="section-lead">{copy.INTRO}</p>
          <ul className="check-list">
            {copy.BENEFITS.map((benefit) => (
              <li key={benefit}>
                <CheckIcon />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.formCard}>
          <p className={styles.community}>{copy.COMMUNITY}</p>
          <form onSubmit={handleSubmit} className={styles.form}>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={copy.PLACEHOLDER}
              aria-label={copy.PLACEHOLDER}
              autoComplete="email"
              required
            />
            <button type="submit" className="btn btn--primary" disabled={status === "loading"}>
              {status === "success" && <CheckIcon size={18} />}
              {buttonLabel}
            </button>
          </form>
          <p className={styles.disclaimer}>{copy.DISCLAIMER}</p>
        </div>
      </div>
    </section>
  );
};
