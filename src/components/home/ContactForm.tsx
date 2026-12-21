import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useContent } from "../../hooks/useContent";
import { useLanguage } from "../../i18n/context";
import { CONTACT_FORM_ENDPOINT, TURNSTILE_SITEKEY } from "../../constants/links";
import { Turnstile, type TurnstileHandle } from "../shared/Turnstile";
import { ArrowRightIcon, CheckIcon } from "../shared/Icons";
import styles from "./ContactForm.module.css";

type Status = "idle" | "sending" | "success" | "error";

const EMPTY = { name: "", email: "", company: "", message: "" };
const TURNSTILE_ACTION = "contact";

export const ContactForm: React.FC = () => {
  const { content } = useContent();
  const { locale } = useLanguage();
  const copy = content.HOME_PAGE.CONTACT_FORM;
  const [fields, setFields] = useState(EMPTY);
  const [honeypot, setHoneypot] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const turnstile = useRef<TurnstileHandle>(null);

  const update = (key: keyof typeof EMPTY) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields((current) => ({ ...current, [key]: event.target.value }));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!token || status === "sending") return;
    if (honeypot) {
      setStatus("success");
      return;
    }
    setStatus("sending");
    try {
      // Form-encoded body keeps this a "simple" CORS request, so the webhook needs no preflight.
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        body: new URLSearchParams({
          ...fields,
          locale,
          page: window.location.href,
          "cf-turnstile-response": token,
        }),
      });
      if (!response.ok) throw new Error(`contact form ${response.status}`);
      setFields(EMPTY);
      setStatus("success");
    } catch {
      setStatus("error");
      turnstile.current?.reset();
    }
  };

  return (
    <section id="formularz" className="section section--sunken">
      <div className={`container ${styles.wrapper}`}>
        <div className={styles.copy}>
          <p className="eyebrow">{copy.EYEBROW}</p>
          <h2 className="section-title">{copy.TITLE}</h2>
          <p className="section-lead">{copy.LEAD}</p>
        </div>

        <div className={styles.card}>
          {status === "success" ? (
            <div className={styles.success} role="status">
              <span className={styles.successIcon}>
                <CheckIcon size={22} />
              </span>
              <h3>{copy.SUCCESS_TITLE}</h3>
              <p>{copy.SUCCESS_TEXT}</p>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.row}>
                <label className={styles.field}>
                  <span>{copy.NAME}</span>
                  <input value={fields.name} onChange={update("name")} autoComplete="name" maxLength={120} required />
                </label>
                <label className={styles.field}>
                  <span>{copy.EMAIL}</span>
                  <input
                    type="email"
                    value={fields.email}
                    onChange={update("email")}
                    autoComplete="email"
                    maxLength={160}
                    required
                  />
                </label>
              </div>
              <label className={styles.field}>
                <span>{copy.COMPANY}</span>
                <input value={fields.company} onChange={update("company")} autoComplete="organization" maxLength={160} />
              </label>
              <label className={styles.field}>
                <span>{copy.MESSAGE}</span>
                <textarea
                  value={fields.message}
                  onChange={update("message")}
                  placeholder={copy.MESSAGE_PLACEHOLDER}
                  rows={5}
                  maxLength={4000}
                  required
                />
              </label>

              {/* Bots fill every field; people never see this one. */}
              <input
                className={styles.honeypot}
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />

              <Turnstile
                ref={turnstile}
                sitekey={TURNSTILE_SITEKEY}
                action={TURNSTILE_ACTION}
                language={locale}
                onToken={setToken}
              />

              <p className={styles.privacy}>
                {copy.PRIVACY}
                {copy.PRIVACY_LINK && (
                  <>
                    {" "}
                    <Link to="/polityka-prywatnosci">{copy.PRIVACY_LINK}</Link>.
                  </>
                )}
              </p>

              {status === "error" && (
                <p className={styles.error} role="alert">
                  {copy.ERROR} <a href={content.CONTACT.emailLink}>{content.CONTACT.email}</a>.
                </p>
              )}

              <button type="submit" className="btn btn--primary" disabled={!token || status === "sending"}>
                {status === "sending" ? copy.SENDING : copy.SUBMIT}
                <ArrowRightIcon />
              </button>
              {!token && status !== "sending" && <p className={styles.hint}>{copy.CAPTCHA_PENDING}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
