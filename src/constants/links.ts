export const CALENDLY_URL = 'https://calendly.com/michal-kurdziel';
export const NEWSLETTER_ENDPOINT = 'https://buttondown.com/api/emails/embed-subscribe/sysflow';
/** Make.com webhook that verifies the Turnstile token and stores the enquiry. */
export const CONTACT_FORM_ENDPOINT = 'https://hook.eu1.make.com/cu4mikkqoegvm0b6lekfubsybk7sz6x6';
/** Public Turnstile sitekey (widget "SysFormers - formularz kontaktowy"); the secret lives only in Make. */
export const TURNSTILE_SITEKEY = '0x4AAAAAAG6IJyQvqGkRlApv';
export const CASE_STUDIES_PATH = 'case-studies';
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
