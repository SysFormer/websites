import type { SiteContent } from '../i18n/types';

const en: SiteContent = {
  META: {
    TITLE: "SysFormers — AI Automation for Business | Fast, without corporate overhead",
  },

  LANGUAGE_SWITCH: {
    TARGET_CODE: "PL",
    LABEL: "Przełącz na polski",
  },

  CONTACT: {
    email: "kontakt@sysformer.com",
    phone: "+48 789 794 353",
    phoneLink: "tel:+48789794353",
    emailLink: "mailto:kontakt@sysformer.com",
    address: "Kraków, Poland",
    linkedin: "https://www.linkedin.com/company/sysflow-one",
  },

  TEAM_MEMBERS: [
    {
      name: "Michał Kurdziel",
      role: "CEO & Founder",
      image: `${import.meta.env.BASE_URL}image/team/kurdziel.webp`,
      bio: "Founder of SysFormers with over 20 years in IT, from developer to CEO. Sets the architecture direction and turns clients' business processes into automation projects.",
      more: "Runs AI training and workshops for management boards and teams. On client engagements he leads IT teams: roadmap, priorities, standardised hosting and monitoring. He wants clients to be self-sufficient after a rollout, not dependent on a vendor.",
    },
    {
      name: "Ricardo Ribeiro",
      role: "Automation Manager",
      image: `${import.meta.env.BASE_URL}image/team/ribeiro.webp`,
      bio: "Leads automation and AI agent rollouts from requirements to production. Builds voice, email and helpdesk agents.",
      more: "Automates finance, accounting and legal processes and builds reports and dashboards for business departments. He starts by talking to the client's team: finding quick wins and estimating how much time can be won back. Tests new models and tools before they reach projects.",
    },
    {
      name: "Mateusz Król",
      role: "Automation Specialist",
      image: `${import.meta.env.BASE_URL}image/team/mateusz.webp`,
      bio: "Builds web applications that replace manual work on data. Gathers requirements from business users and shows progress in demos.",
      more: "Built, among others, an application for automatic sales rankings and contests for a marketing department, replacing graphics assembled by hand from BI data.",
    },
    {
      name: "Łukasz Corn",
      role: "Senior DevSecOps",
      image: `${import.meta.env.BASE_URL}image/team/lukasz.webp`,
      bio: "Designs cloud infrastructure and its security: GCP, Kubernetes, isolated dev, stage and prod environments.",
      more: "Builds infrastructure as code (OpenTofu/Terraform, GitOps with Argo CD), runs security audits and sets up central logging and metrics. Supports migrations of legacy systems to the cluster and designs on-premise infrastructure for AI models.",
    },
    {
      name: "Artur Spychalla",
      role: "DevOps",
      image: `${import.meta.env.BASE_URL}image/team/artur.webp`,
      bio: "Responsible for monitoring and Kubernetes deployments. Rolls out the observability stack: Grafana, Loki, Prometheus and tracing.",
      more: "Helps development teams with containerisation and their first production deployments, and collects logs from applications running outside the cluster too. Looks after application access control, backups and post-rollout documentation.",
    },
  ],

  TRAINING_FEATURES: [
    "Separate sessions per department – examples from the work of legal, accounting, operations or IT",
    "Demos on your own systems – email, documents, CRM and ticketing instead of slides",
    "A short session that ends with 2–3 tasks to put into practice right away",
    "Ready-to-use materials – instructions, templates and a meeting summary",
    "Security from the first minute – a human approves every AI action",
    "What comes next – implementation workshops and automations built together with the team",
  ],

  AGENDA_ITEMS: [
    {
      number: "01",
      title: "Why AI at work",
      description:
        "We level up the team and show what AI can do beyond chat: working on the company's data, files and systems.",
    },
    {
      number: "02",
      title: "Setup and your own profile",
      description:
        "We set up the app, a quick-launch shortcut and a standing context about your role and tasks, so you don't repeat it in every prompt.",
    },
    {
      number: "03",
      title: "Connecting company tools",
      description:
        "We connect email, calendar, documents and ticketing, then ask for the status of things across several sources at once.",
    },
    {
      number: "04",
      title: "Models and human control",
      description:
        "We pick the model for the task and turn on manual approval of actions. Nothing goes out to people unread.",
    },
    {
      number: "05",
      title: "Dashboards, reports, documents",
      description:
        "We turn the team's data into a dashboard or report and share it inside the organization.",
    },
    {
      number: "06",
      title: "Procedures and recurring tasks",
      description:
        "Repetitive work becomes saved procedures, morning briefings and weekly reviews that run on their own.",
    },
    {
      number: "07",
      title: "Security and sensitive data",
      description:
        "Working with a CRM and portals that have no integration, sharing rules, sensitive data and checking AI results.",
    },
    {
      number: "08",
      title: "Context in files",
      description:
        "Module for technical teams: a living project context kept in files, linked with notes, email and meeting transcripts.",
    },
    {
      number: "09",
      title: "Shortcuts and computer automation",
      description:
        "Optional module: launcher, global shortcuts, clipboard manager and OCR that save seconds on every action.",
    },
  ],

  PROCESS_STEPS: [
    {
      title: "Audit and Analysis",
      description:
        "We diagnose current systems, identify processes for automation, and prioritize based on best ROI.",
    },
    {
      title: "Data Migration",
      description:
        "Data transfer from existing systems to a unified platform - creating a single source of truth for your company data.",
    },
    {
      title: "Process Automation",
      description:
        "Implementation of automation according to priorities – starting with actions bringing the most value added.",
    },
    {
      title: "Iterative Improvement",
      description:
        "Continuous system refinement based on feedback until it reaches full functionality meeting company needs.",
    },
    {
      title: "Knowledge Transfer",
      description:
        "We train the team, explain operating mechanisms – you gain autonomy in system development.",
    },
  ],

  AUTOMATION_AREAS: [
    {
      title: "Finance and Accounting",
      description:
        "Automatic tracking of costs and revenues from crypto wallets, fintechs (Revolut, Wise, Zen). Real-time asset value monitoring. Generating financial reports without manual work.",
    },
    {
      title: "HR Management",
      description:
        "Central employee database, automation of onboarding processes, leave and time tracking. All HR information in one place.",
    },
    {
      title: "Document Workflow",
      description:
        "Automatic document circulation, electronic approval flows, intelligent archiving. No more lost documents or unclear status.",
    },
    {
      title: "Reporting and Analytics",
      description:
        "Visualization of key business metrics, automated dashboards, alerts on significant events. Make decisions based on current data.",
    },
    {
      title: "Sales and Marketing Processes",
      description:
        "Automation of sales activities, CRM integration with other systems, tracking leads and conversions. Maximize sales team efficiency.",
    },
    {
      title: "Custom Integrations",
      description:
        "Every company is different – we can automate practically any repetitive process in your organization. Ask about possibilities!",
    },
  ],

  WHY_CHOOSE_ITEMS: [
    {
      title: "Practical Experience",
      description: "we implement working systems that make life easier",
    },
    {
      title: "Education",
      description: "we don't just implement, we teach",
    },
    {
      title: "Latest Technologies",
      description: "AI, Low-Code/No-Code",
    },
    {
      title: "Iterative Approach",
      description: "system grows with the company",
    },
  ],

  TESTIMONIALS: [
    {
      content: "I highly recommend working with Sysformer. Work with the team proceeds in a very good, partnership atmosphere, while maintaining a high level of professionalism. Major value lies in their approach focused on real organizational needs, focusing on organizing and simplifying processes rather than imposing a single 'ready-made' solution. Thanks to implemented automations and AI-based solutions, we managed to improve many key operational, financial, and business areas at Cookie3.",
      author: "Wojtek Mrówka",
      role: "Chief Operating Officer",
      company: "Cookie3",
      image: `${import.meta.env.BASE_URL}image/goryla-wojtek-mrowka.jpeg`,
    },
    {
      content: "I would like to thank you for the opportunity to work with you. You have tremendous knowledge, which I deeply admire. The way you handle everything and automate it is just amazing! I really appreciate that you had the patience and explained everything so we could understand as much as possible ourselves and develop these systems independently, which got me a bit hooked on automations. I hope we will have the opportunity to work together again in the future!",
      author: "Krystian Czarnecki",
      role: "FP&A Analyst, Cookie3",
      image: `${import.meta.env.BASE_URL}image/krystian-czarnecki-photo.jpeg`,
    },
  ],

  CASE_STUDIES: [
    {
      slug: "columbus-energy",
      // Waiting for the client's sign-off; remove this line to publish
      draft: true,
      client: "Columbus Energy",
      url: "https://columbusenergy.pl/",
      industry: "Renewable energy",
      country: "Poland",
      scope: "Process automation, AI agents, training, AI policy, monitoring",
      title: "Dozens of automations and AI agents that save over 2,000 working hours a month",
      summary: "For Columbus Energy we automate processes, deploy AI agents and train teams, from the management board to engineering. The result: over 2,000 hours of repetitive work taken off people's desks every month.",
      heroStat: { number: "2000+", label: "working hours saved every month by automations and AI agents" },
      results: [
        { number: "600", label: "hours a month saved by optimizing IT systems alone" },
        { number: "Dozens", label: "of automations in production" },
        { number: "90", label: "employees working with AI every day" },
        { number: "4", label: "departments with dedicated training: management, legal, accounting, IT" },
      ],
      sections: [
        {
          title: "The client",
          paragraphs: [
            "Columbus Energy is a publicly listed Polish energy company working in solar PV, energy storage and energy management. We started with process automation. Since then the work has grown to cover AI agents, training for every department and rolling AI out across the whole organization.",
          ],
        },
      ],
      steps: {
        title: "How we help",
        items: [
          {
            title: "Process automation",
            description: "We mapped how each team works and put dozens of automations of repetitive tasks into production. Optimizing IT systems alone saves 600 working hours a month.",
          },
          {
            title: "AI agents",
            description: "We deployed AI agents that take over repetitive tasks and support teams in their daily work.",
          },
          {
            title: "Role-based training",
            description: "Separate sessions for management, legal, accounting and the 17-person IT team (developers, PMs, QA, data engineers), each built around that team's real work.",
          },
          {
            title: "Clear rules",
            description: "Together with IT leadership we wrote the company's AI usage policy, so teams know what they can use AI for and how.",
          },
          {
            title: "Monitoring",
            description: "The deployed automations and agents are monitored, so it is clear they are running and problems show up right away.",
          },
        ],
      },
      outcomes: {
        title: "Results",
        items: [
          { lead: "Over 2,000 working hours saved every month", text: "dozens of automations and AI agents took over repetitive tasks" },
          { lead: "AI in daily work", text: "90 employees use it every day, from the management board to engineering" },
          { lead: "Self-sufficient teams", text: "departments move from training to their own daily workflows, starting with accounting" },
          { lead: "Clear rules", text: "an AI usage policy agreed with IT leadership" },
          { lead: "Monitoring in place", text: "automations and agents under constant watch" },
        ],
        closing: "We now apply the same approach (automation, AI agents, role-based training, clear rules, monitoring) at other large companies.",
      },
    },
    {
      slug: "cookie3",
      client: "Cookie3",
      logo: `${import.meta.env.BASE_URL}image/clients/cookie3.svg`,
      url: "https://www.cookie3.com/",
      industry: "Web3 analytics",
      scope: "Finance, Business Development, documentation",
      title: "Cookie3 — automating finance and BD in Web3",
      summary: "We automated finance and BD processes — from 5 systems down to 2, saving hundreds of hours annually.",
      heroStat: { number: "100+", label: "hours saved / month" },
      results: [
        { number: "5 → 2", label: "systems" },
        { number: "100+", label: "hours saved / month" },
        { number: "1", label: "single source of truth" },
      ],
      sections: [
        {
          title: "The client",
          paragraphs: [
            "Cookie3 is a Web3 analytics platform helping blockchain projects understand their users.",
          ],
        },
        {
          title: "The challenge",
          paragraphs: [
            "Rapid growth meant chaos in processes — growing documentation, scattered systems, manual tasks eating up team time.",
          ],
        },
      ],
      outcomes: {
        title: "What we did",
        items: [
          { text: "Automated financial processes — from invoicing to reporting" },
          { text: "Streamlined Business Development workflow" },
          { text: "Organized documentation and information flow" },
          { text: "Integrated systems: from 5 tools down to 2" },
        ],
      },
      testimonialAuthor: "Wojtek Mrówka",
    },
  ],

  CASE_STUDY_PAGE: {
    EYEBROW: "Case study",
    BACK: "Back to home",
    CLIENT: "Client",
    INDUSTRY: "Industry",
    SCOPE: "Scope",
    RESULTS: "Results",
    CTA_TITLE: "Want similar results?",
    CTA_DESCRIPTION: "Book a free consultation — in 30 minutes we'll assess the automation potential in your company.",
    NOT_FOUND: "We couldn't find that case study.",
  },

  HOME_PAGE: {
    HERO: {
      LABEL: "AI automation for business",
      TITLE: "Your team loses hours on repetitive tasks.",
      TITLE_HIGHLIGHT: "We automate that in weeks, not months.",
      SUBTITLE: "We help companies of 10-3000 people automate documentation, customer service, and back-office processes. Scalable approach — from a quick MVP in a few weeks to comprehensive enterprise implementations.",
      BUTTON_PRIMARY: "Free 30-min consultation",
      BUTTON_SECONDARY: "Write to us",
      PROOF: ["2000+ working hours saved for clients every month", "100+ hours a month at Cookie3", "Dozens of automations in production"],
    },
    FOR_WHO: {
      EYEBROW: "Who it's for",
      TITLE: "Who is AI automation for?",
      CARDS: [
        {
          icon: "board",
          title: "For executives looking to cut costs",
          description: "Your team is growing but the budget isn't? Automation lets you scale operations without proportional cost increases. Instead of hiring — automate.",
        },
        {
          icon: "code",
          title: "For technical leaders",
          description: "You have ideas for automation but lack the hands to implement them? We join your team, transfer knowledge, and leave a solution you can maintain on your own.",
        },
        {
          icon: "building",
          title: "For companies of 10-3000 people",
          description: "Too big for manual processes, too small for your own AI team? We're an agile partner — no corporate overhead, with startup speed and enterprise experience.",
        },
      ],
    },
    WHY_US: {
      EYEBROW: "Why us",
      TITLE: "Why SysFormers?",
      CARDS: [
        {
          title: "Startup speed, enterprise experience",
          description: "Small, agile team = no corporate bureaucracy. From first meeting to working MVP in 6 weeks, not 6 months.",
        },
        {
          title: "Competitive pricing",
          description: "We don't have a 200-person overhead to cover. You pay for value, not office buildings and middle management.",
        },
        {
          title: "Tech-agnostic",
          description: "GPT-4, Claude, Llama, custom models — we match technology to the problem, not the other way around. No vendor lock-in.",
        },
        {
          title: "Partner, not vendor",
          description: "We transfer knowledge, document everything, train your team. After implementation, you're independent.",
        },
      ],
    },
    CASE_STUDIES: {
      EYEBROW: "Case studies",
      TITLE: "Results you can measure",
      READ_MORE: "Read the case study",
      CTA: "Want similar results? Let's talk",
    },
    NEWSLETTER: {
      EYEBROW: "Newsletter",
      TITLE: "AI for Business — weekly",
      INTRO: "A practical newsletter without buzzwords. Every week:",
      BENEFITS: [
        "AI tools worth knowing (we test them so you don't have to)",
        "Real-world case studies",
        "Actionable tips to implement starting Monday",
      ],
      COMMUNITY: "Join the community of AI leaders.",
      PLACEHOLDER: "Your business email",
      BUTTON: "Subscribe for free",
      DISCLAIMER: "Zero spam. Unsubscribe in one click.",
    },
    CONTACT_FORM: {
      EYEBROW: "Contact form",
      TITLE: "Tell us what you want to automate",
      LEAD: "Prefer writing to booking a call? Leave a few sentences and we'll reply within one business day.",
      NAME: "Full name",
      EMAIL: "Work email",
      COMPANY: "Company",
      MESSAGE: "What is your enquiry about?",
      MESSAGE_PLACEHOLDER: "E.g. two people spend half their time copying data from emails into our system…",
      SUBMIT: "Send message",
      SENDING: "Sending…",
      PRIVACY: "We use the details you send only to reply to your enquiry.",
      CAPTCHA_PENDING: "Please wait a moment for the spam check.",
      SUCCESS_TITLE: "Thank you, your message has arrived.",
      SUCCESS_TEXT: "We'll reply to the email address you gave within one business day.",
      ERROR: "The message could not be sent. Please try again or write to",
    },
    TESTIMONIALS: {
      EYEBROW: "Testimonials",
      TITLE: "What our clients say",
    },
    CONTACT: {
      EYEBROW: "Contact",
      TITLE: "Book a free consultation",
      SUBTITLE: "30 minutes, zero obligations. You'll walk away with:",
      BENEFITS: [
        "An assessment of automation potential in your company",
        "2-3 concrete ideas for implementation",
        "An estimated timeline for execution",
      ],
    },
    CTA: {
      TITLE: "Contact Us",
      DESCRIPTION: "Schedule a free consultation and find out how we can help your company.",
      BUTTON_PRIMARY: "Book a Meeting",
    },
  },

  NAV: {
    HOME: "Home",
    TRAINING: "Training",
    IMPLEMENTATIONS: "Implementations",
    CASE_STUDIES: "Case studies",
    TEAM: "Team",
    CONTACT: "Contact",
    URLS: {
      TRAINING: "training",
      IMPLEMENTATIONS: "implementations",
    },
  },

  TRAINING_PAGE: {
    HERO: {
      LABEL: "SysFormers / Training",
      TITLE: "AI training shaped around your team's work",
      SUBTITLE: "Short, practical sessions for specific departments. We work on your tools and tasks, and the team leaves with a working setup and a list of first use cases.",
      BUTTON_PRIMARY: "Book a Meeting",
      BUTTON_SECONDARY: "See the program",
    },
    CTA: {
      TITLE: "Book training for your team",
      DESCRIPTION: "Contact us to discuss the details of the program and tailor it to your company's needs.",
      BUTTON_PRIMARY: "Book a Meeting",
    },
  },

  IMPLEMENTATIONS_PAGE: {
    HERO: {
      LABEL: "SysFormers / Implementations",
      TITLE: "Automation and Data Management Systems",
      SUBTITLE: "Comprehensive implementation of automation systems. From audit, through data migration, to full automation of processes in your company.",
      BUTTON_PRIMARY: "Book a Meeting",
      BUTTON_SECONDARY: "See Process",
    },
    CTA: {
      TITLE: "Start transforming your company",
      DESCRIPTION: "Schedule a free consultation and find out how we can automate processes in your organization.",
      BUTTON_PRIMARY: "Book a Meeting",
    },
  },

  PROBLEMS_COMPONENT: {
    TITLE: "Does your company struggle with...",
  },

  DELIVERABLES: {
    EYEBROW: "Services",
    TITLE: "What we deliver",
    LEAD: "Every engagement is built from the same six parts, in the proportions your company needs.",
    ITEMS: [
      {
        title: "AI agents",
        description: "Text and voice agents that take over repetitive tasks and work inside your systems, not next to them.",
      },
      {
        title: "Monitoring",
        description: "Every automation and agent is monitored: you can see it is running and you know right away when something needs attention.",
      },
      {
        title: "A new way of working",
        description: "Role-based training and hands-on work with teams, so AI becomes a daily habit and doesn't stay on slides.",
      },
      {
        title: "Security",
        description: "An AI usage policy, managed access and clear rules for working with company data.",
      },
      {
        title: "Optimization",
        description: "We tidy up and speed up the processes you already run. Optimizing IT systems alone saves one client 600 working hours a month.",
      },
      {
        title: "MCP servers",
        description: "We build MCP servers that connect AI models to your systems and data, so agents get safe, controlled access.",
      },
    ],
    LINK_IMPLEMENTATIONS: "See how we implement",
    LINK_TRAINING: "Training for teams",
  },

  IMPLEMENTATION: {
    PROCESS_TITLE: "Implementation process",
    AREAS: {
      TITLE: "Sample automation areas",
      SUBTITLE: "Automation can be adapted to almost any business process. These are the areas we automate most often:",
    },
  },

  WHY_CHOOSE_COMPONENT: {
    TITLE: "Why Choose Us?",
    PHILOSOPHY: {
      TITLE: "Our Philosophy",
      DESCRIPTION: "We believe technology should serve people, not the other way around. That's why we design intuitive systems that genuinely save time and reduce frustration.",
    },
  },

  TRAINING_COMPONENT: {
    TITLE: "What the training looks like",
    DESCRIPTION: "We train department by department. Management, legal, accounting, operations and IT get the same foundations, but examples from their own work. A session takes 60–75 minutes and ends with 2–3 concrete tasks to put into practice. After 1–2 weeks we come back to the questions and cases the team collected along the way.",
    FEATURES_TITLE: "What distinguishes our training?",
    BOOK: {
      TITLE: "We shape the program around your team",
      DESCRIPTION: "In a 30-minute call we agree who we train and on what. You leave with a ready training plan.",
      BUTTON: "Book a meeting",
    },
    AGENDA: {
      TITLE: "Training program",
      SUBTITLE: "We pick the scope for each department. Modules 1–7 are the core of every training; 8 and 9 are added where they make sense.",
    },
  },

  TEAM_COMPONENT: {
    TITLE: "SysFormers Team",
    DESCRIPTION: "Behind the company's success are experienced specialists with a passion for optimization and automation.",
    SHOW_MORE: "Show more",
    SHOW_LESS: "Show less",
  },

  CTA_COMPONENT: {
    TITLE: "Start Your Transformation Today",
    DESCRIPTION: "Is your company ready for the next level of efficiency? Whether you are interested in comprehensive team training or implementing an advanced automation system – we are here to help.",
    STEPS_TITLE: "Next Steps:",
    STEPS: [
      { BOLD: "Book a free consultation", TEXT: "let's talk about your needs" },
      { BOLD: "Receive a personalized proposal", TEXT: "tailored to your company" },
      { BOLD: "Start the transformation", TEXT: "start saving time now" },
    ],
    BUTTON_PRIMARY: "Book a Meeting",
    BUTTON_SECONDARY: "Call Us",
  },

  FOOTER: {
    PRIVACY_POLICY: null,
    TERMS: null,
    PRIVACY_URL: null,
    TERMS_URL: null,
    COPYRIGHT: "All rights reserved.",
  },

  TRUSTED_BY: {
    TITLE: "Trusted By",
  },

  NEWSLETTER_STATUS: {
    LOADING: "Subscribing...",
    SUCCESS: "Subscribed!",
    ERROR: "Error — please try again",
  },

  MOBILE_CTA: "Free consultation",
};

export default en;
