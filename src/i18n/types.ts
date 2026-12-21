export type Locale = 'pl' | 'en';

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  /** Two or three sentences, always visible */
  bio?: string;
  /** Shown after "show more" */
  more?: string;
}

export interface AgendaItem {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface AutomationArea {
  title: string;
  description: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
}

export type AudienceIcon = 'board' | 'code' | 'building';

export interface CaseStudySection {
  title: string;
  paragraphs: string[];
}

export interface Stat {
  number: string;
  label: string;
}

export interface CaseStudy {
  slug: string;
  /** Not published yet: no card on the home page and no page under /case-studies */
  draft?: boolean;
  client: string;
  /** Optional client logo; the client name is shown as text without it */
  logo?: string;
  url?: string;
  industry: string;
  country?: string;
  scope: string;
  title: string;
  /** Lead paragraph, also used on the home page card */
  summary: string;
  /** The one number the case study is remembered by */
  heroStat: Stat;
  results: Stat[];
  sections: CaseStudySection[];
  /** Numbered process, e.g. how the rollout went */
  steps?: {
    title: string;
    items: Array<{ title: string; description: string }>;
  };
  /** Outcome list; `lead` is rendered bold in front of `text` */
  outcomes?: {
    title: string;
    items: Array<{ lead?: string; text: string }>;
    closing?: string;
  };
  /** Matches Testimonial.author to show the client's quote on the case study page */
  testimonialAuthor?: string;
}

export interface Testimonial {
  content: string;
  author: string;
  role: string;
  company?: string;
  companyUrl?: string;
  image: string;
}

export interface SiteContent {
  META: {
    /** Browser tab title */
    TITLE: string;
  };
  LANGUAGE_SWITCH: {
    /** Code shown on the button, i.e. the language it switches to */
    TARGET_CODE: string;
    LABEL: string;
  };
  CONTACT: {
    email: string;
    phone: string;
    phoneLink: string;
    emailLink: string;
    address: string;
    linkedin: string;
  };


  TEAM_MEMBERS: TeamMember[];
  TRAINING_FEATURES: string[];
  AGENDA_ITEMS: AgendaItem[];
  PROCESS_STEPS: ProcessStep[];
  AUTOMATION_AREAS: AutomationArea[];
  WHY_CHOOSE_ITEMS: WhyChooseItem[];
  TESTIMONIALS: Testimonial[];

  CASE_STUDIES: CaseStudy[];

  CASE_STUDY_PAGE: {
    EYEBROW: string;
    BACK: string;
    CLIENT: string;
    INDUSTRY: string;
    SCOPE: string;
    RESULTS: string;
    CTA_TITLE: string;
    CTA_DESCRIPTION: string;
    NOT_FOUND: string;
  };

  HOME_PAGE: {
    HERO: {
      LABEL: string;
      TITLE: string;
      TITLE_HIGHLIGHT: string;
      SUBTITLE: string;
      BUTTON_PRIMARY: string;
      BUTTON_SECONDARY: string;
      PROOF: string[];
    };
    FOR_WHO: {
      EYEBROW: string;
      TITLE: string;
      CARDS: Array<{
        icon: AudienceIcon;
        title: string;
        description: string;
      }>;
    };
    WHY_US: {
      EYEBROW: string;
      TITLE: string;
      CARDS: Array<{
        title: string;
        description: string;
      }>;
    };
    CASE_STUDIES: {
      EYEBROW: string;
      TITLE: string;
      READ_MORE: string;
      CTA: string;
    };
    NEWSLETTER: {
      EYEBROW: string;
      TITLE: string;
      INTRO: string;
      BENEFITS: string[];
      COMMUNITY: string;
      PLACEHOLDER: string;
      BUTTON: string;
      DISCLAIMER: string;
    };
    TESTIMONIALS: {
      EYEBROW: string;
      TITLE: string;
    };
    CONTACT_FORM: {
      EYEBROW: string;
      TITLE: string;
      LEAD: string;
      NAME: string;
      EMAIL: string;
      COMPANY: string;
      MESSAGE: string;
      MESSAGE_PLACEHOLDER: string;
      SUBMIT: string;
      SENDING: string;
      PRIVACY: string;
      PRIVACY_LINK?: string;
      CAPTCHA_PENDING: string;
      SUCCESS_TITLE: string;
      SUCCESS_TEXT: string;
      ERROR: string;
    };
    CONTACT: {
      EYEBROW: string;
      TITLE: string;
      SUBTITLE: string;
      BENEFITS: string[];
    };
    CTA: {
      TITLE: string;
      DESCRIPTION: string;
      BUTTON_PRIMARY: string;
    };
  };

  NAV: {
    HOME: string;
    TRAINING: string;
    IMPLEMENTATIONS: string;
    CASE_STUDIES: string;
    TEAM: string;
    CONTACT: string;
    URLS: {
      TRAINING: string;
      IMPLEMENTATIONS: string;
    };
  };

  TRAINING_PAGE: {
    HERO: {
      LABEL: string;
      TITLE: string;
      SUBTITLE: string;
      BUTTON_PRIMARY: string;
      BUTTON_SECONDARY: string;
    };
    CTA: {
      TITLE: string;
      DESCRIPTION: string;
      BUTTON_PRIMARY: string;
    };
  };

  IMPLEMENTATIONS_PAGE: {
    HERO: {
      LABEL: string;
      TITLE: string;
      SUBTITLE: string;
      BUTTON_PRIMARY: string;
      BUTTON_SECONDARY: string;
    };
    CTA: {
      TITLE: string;
      DESCRIPTION: string;
      BUTTON_PRIMARY: string;
    };
  };

  PROBLEMS_COMPONENT: {
    TITLE: string;
  };

  DELIVERABLES: {
    EYEBROW: string;
    TITLE: string;
    LEAD: string;
    ITEMS: Array<{ title: string; description: string }>;
    LINK_IMPLEMENTATIONS: string;
    LINK_TRAINING: string;
  };

  IMPLEMENTATION: {
    PROCESS_TITLE: string;
    AREAS: {
      TITLE: string;
      SUBTITLE: string;
    };
  };

  WHY_CHOOSE_COMPONENT: {
    TITLE: string;
    PHILOSOPHY: {
      TITLE: string;
      DESCRIPTION: string;
    };
  };

  TRAINING_COMPONENT: {
    TITLE: string;
    DESCRIPTION: string;
    FEATURES_TITLE: string;
    BOOK: {
      TITLE: string;
      DESCRIPTION: string;
      BUTTON: string;
    };
    AGENDA: {
      TITLE: string;
      SUBTITLE: string;
    };
  };

  TEAM_COMPONENT: {
    TITLE: string;
    DESCRIPTION: string;
    SHOW_MORE: string;
    SHOW_LESS: string;
  };

  CTA_COMPONENT: {
    TITLE: string;
    DESCRIPTION: string;
    STEPS_TITLE: string;
    STEPS: Array<{
      BOLD: string;
      TEXT: string;
    }>;
    BUTTON_PRIMARY: string;
    BUTTON_SECONDARY: string;
  };

  // Keys for strings that were hardcoded in PL components
  FOOTER: {
    PRIVACY_POLICY: string | null;
    TERMS: string | null;
    PRIVACY_URL: string | null;
    TERMS_URL: string | null;
    COPYRIGHT: string;
  };

  TRUSTED_BY: {
    TITLE: string;
  };

  NEWSLETTER_STATUS: {
    LOADING: string;
    SUCCESS: string;
    ERROR: string;
  };

  MOBILE_CTA: string;
}
