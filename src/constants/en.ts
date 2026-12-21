import type { SiteContent } from '../i18n/types';

const en: SiteContent = {
  META: {
    TITLE: "SysFormers — AI Automation for Enterprise | AI agents, platform, training",
  },

  LANGUAGE_SWITCH: {
    TARGET_CODE: "PL",
    LABEL: "Przełącz na polski",
  },

  CONTACT: {
    email: "contact@sysformer.com",
    phone: "+48 789 794 353",
    phoneLink: "tel:+48789794353",
    emailLink: "mailto:contact@sysformer.com",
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
      service: "Platform & DevSecOps",
      image: `${import.meta.env.BASE_URL}image/team/lukasz.webp`,
      bio: "Designs cloud infrastructure and its security: GCP, Kubernetes, isolated dev, stage and prod environments.",
      more: "Builds infrastructure as code (OpenTofu/Terraform, GitOps with Argo CD), runs security audits and sets up central logging and metrics. Supports migrations of legacy systems to the cluster and designs on-premise infrastructure for AI models.",
    },
    {
      name: "Artur Spychalla",
      role: "DevOps",
      service: "Platform & DevSecOps",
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
        "Add-on on request: launcher, global shortcuts, clipboard manager and OCR that save seconds on every action.",
    },
  ],

  AUTOMATION_AREAS: [
    {
      title: "Legal",
      description: "Correspondence from scan to a ticket with a deadline: document type, case number and deadline recognised, register updated. A lawyer approves the result.",
    },
    {
      title: "Finance and accounting",
      description: "Checking bank statements, handling invoices and moving data between the CRM and the accounting system without a spreadsheet in between.",
    },
    {
      title: "Sales and marketing",
      description: "Sales rankings, reports and contests calculated from warehouse data, without assembling them by hand.",
    },
    {
      title: "Customer service",
      description: "Email and helpdesk agents that draft replies and open tickets. Every reply is validated before it goes out.",
    },
    {
      title: "Documents from data",
      description: "Applications, protocols and summaries generated from structured data in your systems instead of being re-typed by hand.",
    },
    {
      title: "Reports and dashboards",
      description: "Dashboards for the board and departments built from data already in your systems.",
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
      LABEL: "AI Automation for Enterprise",
      TITLE: "AI agents on your company's systems.",
      TITLE_HIGHLIGHT: "With access control and audit.",
      SUBTITLE: "For companies of 80+ people. We build custom MCP servers for your CRM and ERP, automate departmental work, set up a secure platform and train your people. One team from process inventory to production.",
      BUTTON_PRIMARY: "Book a 30-minute call",
      BUTTON_SECONDARY: "See our services",
      PROOF: [
        "100+ hours a month recovered at Cookie3",
        "MCP servers with company sign-in and an audit log",
        "Deploys by commit, with every application monitored",
      ],
    },

    SERVICES: {
      EYEBROW: "Services",
      TITLE: "Three services, one team",
      LEAD: "An AI agent without company sign-in, logs and a controlled rollout won't get past the security team. That's why the same team handles AI rollouts, the platform and training.",
      ITEMS: [
        {
          title: "Enterprise AI Implementations",
          description: "Custom MCP servers for CRM and ERP, agents for departments, system integrations, agent monitoring and team training. We start with a process inventory with estimated hours.",
          link: "IMPLEMENTATIONS",
        },
        {
          title: "Platform & DevSecOps",
          description: "Kubernetes, CI/CD with security checks, monitoring and readiness for GDPR and NIS2. Deploys by commit, no logging in to servers.",
          link: "PLATFORM",
        },
        {
          title: "AI Training",
          description: "Sessions for leadership, workshops for departments on their own processes and training for IT teams: coding agents, MCP servers, deployment standards.",
          link: "TRAINING",
        },
      ],
      MORE: "Details",
    },

    PLATFORM_BAND: {
      EYEBROW: "Platform & DevSecOps",
      TITLE: "A platform where AI can run safely",
      LEAD: "Agents and applications need what the rest of your systems need: reproducible environments, access control and monitoring.",
      ITEMS: [
        {
          title: "Production cluster",
          description: "Kubernetes for dev, stage and prod, infrastructure as code.",
        },
        {
          title: "CI/CD",
          description: "A pipeline with tests, code analysis and dependency checks. Deploy by commit.",
        },
        {
          title: "Monitoring",
          description: "Metrics, logs, request tracing and alerts. You see a problem before a user reports it.",
        },
        {
          title: "Application security",
          description: "SSO, separated environments and access, secret rotation, penetration tests.",
        },
      ],
      LINK: "See the platform scope",
    },
    FOR_WHO: {
      EYEBROW: "Who it's for",
      TITLE: "For companies of 80+ people with their own systems and IT team",
      CARDS: [
        {
          icon: "board",
          title: "Board and COO",
          description: "You want to know how many hours the company loses to manual work and what can be recovered in a quarter. You get a list of processes with estimates and an order of rollout.",
        },
        {
          icon: "code",
          title: "CTO and IT director",
          description: "You have ideas for AI, but the team is firefighting. We add people who build the platform, roll out agents and leave documentation and a trained team behind.",
        },
        {
          icon: "building",
          title: "Department heads",
          description: "Legal, finance, sales, customer service. Each department gets its own use case and a tool it uses from the first week.",
        },
      ],
    },
    WHY_US: {
      EYEBROW: "Why us",
      TITLE: "Why SysFormers?",
      CARDS: [
        {
          title: "Startup speed, enterprise experience",
          description: "A small team without corporate bureaucracy. The first rollouts run in production 2–6 weeks after the process inventory.",
        },
        {
          title: "Competitive pricing",
          description: "We don't have a 200-person overhead to cover. You pay for value, not office buildings and middle management.",
        },
        {
          title: "Tech-agnostic",
          description: "Models from Anthropic, OpenAI, Google and open source, chosen for the problem. No vendor lock-in.",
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
    SERVICES: "Services",
    TRAINING: "AI Training",
    IMPLEMENTATIONS: "Enterprise AI Implementations",
    PLATFORM: "Platform & DevSecOps",
    CASE_STUDIES: "Case studies",
    TEAM: "Team",
    CONTACT: "Contact",
    URLS: {
      IMPLEMENTATIONS: "implementations",
      PLATFORM: "platform-devsecops",
      TRAINING: "training",
    },
  },

  SECURITY: {
    EYEBROW: "Security and compliance",
    TITLE: "The standard we apply with every client",
    LEAD: "Before an agent gets access to company data, we put the same five rules in place.",
    ITEMS: [
      {
        title: "Read-only first",
        description: "At the start the agent can only read. We enable writes after the client approves, one operation at a time.",
      },
      {
        title: "Company sign-in",
        description: "Sign-in through company SSO. The agent sees as much as the user asking it.",
      },
      {
        title: "Masking and audit log",
        description: "Sensitive data is masked and every query goes to an audit log.",
      },
      {
        title: "A person approves",
        description: "The agent prepares, the decision stays with the employee.",
      },
      {
        title: "Data in the EU",
        description: "GDPR-compliant work and readiness for NIS2 requirements.",
      },
    ],
  },

  HOW_WE_WORK: {
    EYEBROW: "How we work",
    TITLE: "Four stages, a decision after each",
    STEPS: [
      {
        title: "Inventory",
        duration: "2–4 weeks",
        description: "A list of processes with estimates: how much time they take today, how much can be recovered, at what effort.",
      },
      {
        title: "Quick wins",
        duration: "2–6 weeks",
        description: "Two or three rollouts with the fastest return, running in production.",
      },
      {
        title: "Platform and agents",
        duration: "a quarter",
        description: "AI access to company systems, a deployment standard, monitoring, security.",
      },
      {
        title: "Handover or ongoing care",
        duration: "",
        description: "Documentation and a trained team, or a subscription.",
      },
    ],
    NOTE: "After each stage you decide whether we go on.",
  },

  TRAINING_PAGE: {
    HERO: {
      LABEL: "SysFormers / Services",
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
      LABEL: "SysFormers / Services",
      TITLE: "Enterprise AI Implementations",
      SUBTITLE: "AI agents that work on data from your CRM, ERP and operational systems, within each employee's permissions. From process inventory, through production and monitoring, to a trained team.",
      BUTTON_PRIMARY: "Book a 30-minute call",
      BUTTON_SECONDARY: "How we work",
    },
    ELEMENTS: {
      EYEBROW: "Scope",
      TITLE: "What you get",
      LEAD: "The six parts every rollout is built from. Custom MCP servers come first: without access to data, an agent is just a chat.",
      ITEMS: [
        {
          title: "Custom MCP servers",
          description: "The agent reads data from your CRM, ERP and operational systems within the permissions of the employee asking. An MCP gateway with roles, rate limits, masking of sensitive data and an audit log.",
        },
        {
          title: "Agents for departments",
          description: "Legal, finance, sales, customer service: a text or voice agent does the repetitive work, a person approves the result.",
        },
        {
          title: "Process inventory",
          description: "A list of processes with estimated hours, effort and an order of rollout.",
        },
        {
          title: "System integrations",
          description: "Connections between systems instead of spreadsheets and manual re-typing.",
        },
        {
          title: "Agent monitoring",
          description: "Calls, costs and errors of every agent in one place.",
        },
        {
          title: "Team training",
          description: "We train directors and the departments that will work with the agents, each on examples from their own work. Without it a rollout reaches production but not everyday work.",
          link: "TRAINING",
        },
      ],
    },
    MCP: {
      EYEBROW: "MCP servers",
      TITLE: "Your systems have an interface for people. We add one for agents.",
      PARAGRAPHS: [
        "MCP (Model Context Protocol) is the standard through which an AI model reads data from a company's systems. We build MCP servers through which the model reads CRM and ERP data exactly as far as the employee's permissions allow.",
        "Read-only to start, with company sign-in and every query logged. Reports that used to take hours are ready in minutes, and a person verifies the result.",
      ],
    },
    CTA: {
      TITLE: "Let's start with a process inventory",
      DESCRIPTION: "In a 30-minute call we'll agree which processes to look at first and how access to your systems works.",
      BUTTON_PRIMARY: "Book a call",
    },
  },

  PLATFORM_PAGE: {
    HERO: {
      LABEL: "SysFormers / Services",
      TITLE: "Platform & DevSecOps",
      SUBTITLE: "A platform where applications and AI agents run safely: Kubernetes, CI/CD with security checks, monitoring and readiness for GDPR and NIS2. Deploy by commit, no logging in to servers.",
      BUTTON_PRIMARY: "Book a 30-minute call",
      BUTTON_SECONDARY: "See the scope",
    },
    SCOPE: {
      EYEBROW: "Scope",
      TITLE: "What we do and what you have at the end",
      COLUMNS: ["Area", "What we do", "What you have at the end"],
      ROWS: [
        [
          "Production cluster",
          "Kubernetes for dev, stage and prod, infrastructure as code",
          "Environments reproducible from the repository",
        ],
        [
          "CI/CD",
          "A pipeline with tests, code analysis, a bill of materials and dependency checks",
          "Deploy by commit, no logging in to servers",
        ],
        [
          "Containers and migrations",
          "Moving applications off virtual machines, migrations between clouds and into an EU region",
          "One way to run everything, old machines switched off",
        ],
        [
          "Monitoring",
          "Metrics, logs, request tracing, alerts; dashboards for IT and the business",
          "You see a problem before a user reports it",
        ],
        [
          "Application security",
          "SSO, separated environments and access, secret rotation, penetration tests",
          "Named access and a full audit trail",
        ],
        [
          "Compliance",
          "Readiness for GDPR and NIS2: logs, incident reporting, procedures",
          "Documentation ready for an audit",
        ],
        [
          "Performance",
          "Diagnosis on monitoring data, then optimization",
          "A measurable drop in response times",
        ],
        ["Team training", "Docker, Kubernetes, working with the pipeline", "Developers deploy on their own"],
      ],
    },
    OFFERS: {
      EYEBROW: "How to start",
      TITLE: "Three ways to work with us",
      LEAD: "Most clients start with a review: afterwards you know what to fix first and what it costs.",
      ITEMS: [
        {
          title: "Platform and security review",
          meta: "2–3 weeks, fixed price",
          description: "The state of infrastructure, deployments, monitoring and application security. You get a report with risks and a plan.",
        },
        {
          title: "Platform build",
          meta: "2–4 months",
          description: "Production cluster, CI/CD, monitoring, migration of the first applications and team training.",
        },
        {
          title: "Platform care",
          meta: "Monthly subscription",
          description: "Maintenance, security reviews, further migrations and incident response.",
        },
      ],
    },
    TOGETHER: {
      TITLE: "Platform and AI go together",
      TEXT: "An agent without company sign-in, logs and a controlled rollout won't get past the security team. That's why the same team builds the platform and the AI agents.",
      LINK: "Enterprise AI Implementations",
    },
    TEAM_TITLE: "Who does it",
    TEAM_LEAD: "The platform is run by our DevSecOps and DevOps engineers with experience in cloud, Kubernetes and monitoring.",
    CTA: {
      TITLE: "Start with a platform review",
      DESCRIPTION: "In a 30-minute call we'll agree what the review covers and when we can start.",
      BUTTON_PRIMARY: "Book a call",
    },
  },

  DELIVERABLES: {
    EYEBROW: "Services",
    TITLE: "What we deliver",
    LEAD: "Every engagement is built from the same six parts, in the proportions your company needs.",
    ITEMS: [
      {
        title: "MCP servers",
        description: "We build MCP servers that connect AI models to your systems and data: with company sign-in, roles and an audit log.",
      },
      {
        title: "AI agents",
        description: "Text and voice agents that take over repetitive tasks and work inside your systems, not next to them.",
      },
      {
        title: "Platform",
        description: "Kubernetes, CI/CD with security checks and one deployment standard, so agents and applications run in production, not on a laptop.",
      },
      {
        title: "Monitoring",
        description: "Every automation and agent is monitored: you can see it is running and you know right away when something needs attention.",
      },
      {
        title: "Security",
        description: "SSO, separated environments and access, an audit log and an AI usage policy.",
      },
      {
        title: "Training",
        description: "Role-based training and hands-on work with teams, so AI becomes a daily habit and doesn't stay on slides.",
      },
    ],
    LINK_IMPLEMENTATIONS: "See how we implement",
    LINK_TRAINING: "Training for teams",
  },

  IMPLEMENTATION: {
    AREAS: {
      TITLE: "Automation areas",
      SUBTITLE: "These are the departments we most often start with:",
    },
  },

  TRAINING_COMPONENT: {
    TITLE: "What the training looks like",
    DESCRIPTION: "We train department by department. Management, legal, accounting, operations and IT get the same foundations, but examples from their own work. A session takes 60–75 minutes and ends with 2–3 concrete tasks to put into practice. After 1–2 weeks we come back to the questions and cases the team collected along the way.",
    FEATURES_TITLE: "What distinguishes our training?",

    VARIANTS: {
      EYEBROW: "Variants",
      TITLE: "Three training variants",
      ITEMS: [
        {
          title: "For leadership",
          description: "What AI changes in how departments work, how to measure the return and which security rules to put in place. The board leaves with a list of first use cases.",
        },
        {
          title: "For a department",
          description: "A workshop on the department's own process: legal, accounting, sales, customer service. It ends with a setup the team uses from the next day.",
        },
        {
          title: "For the IT team",
          description: "Coding agents, MCP servers and a deployment standard: how to build AI-based solutions and ship them to production.",
        },
      ],
    },
    BOOK: {
      TITLE: "We shape the program around your team",
      DESCRIPTION: "In a 30-minute call we agree who we train and on what. You leave with a ready training plan.",
      BUTTON: "Book a meeting",
    },
    AGENDA: {
      TITLE: "Training program",
      SUBTITLE: "We pick the scope for each department. Modules 1–7 are the core of every training, module 8 is added for technical teams, and 9 only on request.",
    },
  },

  TEAM_COMPONENT: {
    TITLE: "SysFormers Team",
    DESCRIPTION: "Behind the company's success are experienced specialists with a passion for optimization and automation.",
    SHOW_MORE: "Show more",
    SHOW_LESS: "Show less",
  },

  FOOTER: {
    PRIVACY_POLICY: "Privacy policy (PL)",
    TERMS: "Terms (PL)",
    PRIVACY_URL: "/polityka-prywatnosci?lang=pl",
    TERMS_URL: "/regulamin?lang=pl",
    COPYRIGHT: "All rights reserved.",
    SERVICES: "Services",
    COMPANY: "SysFormers sp. z o.o., ul. Jana Kantego Federowicza 35/21, 30-392 Kraków, Poland. District Court for Kraków-Śródmieście in Kraków, 11th Commercial Division of the National Court Register. KRS 0000878291, NIP (VAT ID) 6762590859, REGON 387919341, share capital PLN 10,000.",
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
