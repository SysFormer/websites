import type { SiteContent } from '../i18n/types';

const en: SiteContent = {
  CONTACT: {
    email: "contact@sysformer.com",
    phone: "+48 692 311 723",
    phoneLink: "tel:+48692311723",
    emailLink: "mailto:contact@sysformer.com",
    address: "Warsaw, Poland",
    linkedin: "https://www.linkedin.com/company/sysflow-one",
  },

  TRAINING_PRICE: 12000,

  TEAM_MEMBERS: [
    {
      name: "Michał Kurdziel",
      role: "CEO & Founder",
      image: `${import.meta.env.BASE_URL}image/team/kurdziel.webp`,
    },
    {
      name: "Ricardo Ribeiro",
      role: "Automation Manager",
      image: `${import.meta.env.BASE_URL}image/team/ribeiro.webp`,
    },
    {
      name: "Mateusz Król",
      role: "Automation Specialist",
      image: `${import.meta.env.BASE_URL}image/team/mateusz.webp`,
    },
    {
      name: "Łukasz Corn",
      role: "Senior DevSecOps",
      image: `${import.meta.env.BASE_URL}image/team/lukasz.webp`,
    },
    {
      name: "Artur Spychalla",
      role: "DevOps",
      image: `${import.meta.env.BASE_URL}image/team/artur.webp`,
    },
  ],

  TRAINING_FEATURES: [
    "Practical approach – minimum theory",
    "Post-training support – access to the team for two weeks after completion",
    "2 Case study consultations – 1.5h dedicated to your company's specific challenges",
    "Group chat – ongoing answers to questions during the program",
    "Self-study materials",
  ],

  AGENDA_ITEMS: [
    {
      number: "01",
      title: "Introduction to AI World",
      description:
        "Understanding current capabilities of Artificial Intelligence and its application in business – from LLMs to image generation.",
    },
    {
      number: "02",
      title: "Workspace Organization",
      description:
        "Ergonomics, digital minimalism, and folder structures – the foundation of efficiency.",
    },
    {
      number: "03",
      title: "Efficiency Tools",
      description:
        "Methods supporting deep work and attention management in a world of distractions.",
    },
    {
      number: "04",
      title: "Global Keyboard Shortcuts",
      description:
        "Configuration and practical applications that save hours weekly.",
    },
    {
      number: "05",
      title: "Recommended Tool Stack",
      description:
        "A set of applications we use daily and that have proven themselves in practice.",
    },
    {
      number: "06",
      title: "Automations",
      description:
        "Make, Zapier, and other no-code platforms to automate repetitive tasks.",
    },
    {
      number: "07",
      title: "Databases",
      description:
        "Practical work with Airtable, Notion, and other information management systems.",
    },
    {
      number: "08",
      title: "Privacy and Security",
      description:
        "Company data protection, online anonymity, and safeguards against threats.",
    },
    {
      number: "09",
      title: "Case Study Consultations",
      description:
        "Dedicated 1.5h to solving specific challenges in your organization.",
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
      role: "FP&A Analyst",
      image: `${import.meta.env.BASE_URL}image/krystian-czarnecki-photo.jpeg`,
    },
  ],

  CASE_STUDIES: [
    {
      slug: "columbus-energy",
      client: "Columbus Energy",
      url: "https://columbusenergy.pl/",
      industry: "Renewable energy",
      country: "Poland",
      scope: "Process automation, AI agents, training, AI policy, monitoring",
      title: "Automations and AI agents that give teams back thousands of working hours",
      summary: "For Columbus Energy we automate processes, deploy AI agents and train teams, from the management board to engineering. The result: thousands of hours of repetitive work taken off people's desks.",
      heroStat: { number: "Thousands", label: "of working hours saved by automations and AI agents" },
      results: [
        { number: "90", label: "employees working with AI every day" },
        { number: "4", label: "departments with dedicated training: management, legal, accounting, IT" },
        { number: "17", label: "people in the IT team trained to work with AI in engineering" },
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
            description: "We mapped how each team works and automated the repetitive tasks that took the most time.",
          },
          {
            title: "AI agents",
            description: "We deployed AI agents that take over repetitive tasks and support teams in their daily work.",
          },
          {
            title: "Role-based training",
            description: "Separate sessions for management, legal, accounting and the IT team (developers, PMs, QA, data engineers), each built around that team's real work.",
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
          { lead: "Thousands of working hours saved", text: "automations and AI agents took over repetitive tasks" },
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
      LABEL: "Sysformer · AI automation for business",
      TITLE: "Your team loses hours on repetitive tasks.",
      TITLE_HIGHLIGHT: "We automate that in weeks, not months.",
      SUBTITLE: "We help companies of 10-3000 people automate documentation, customer service, and back-office processes. Scalable approach — from a quick MVP in a few weeks to comprehensive enterprise implementations.",
      BUTTON_PRIMARY: "Free 30-min consultation",
      BUTTON_SECONDARY: "AI for Business newsletter",
      PROOF: ["No obligations", "Walk away with a concrete plan", "100% free"],
      FLOW: {
        TAG: "Example workflow",
        TITLE: "Supplier invoice approval",
        STEPS: [
          { label: "Invoice lands in the inbox", tool: "E-mail" },
          { label: "AI extracts data and line items", tool: "OCR + LLM" },
          { label: "Matched against the purchase order", tool: "ERP" },
          { label: "One-click approval", tool: "Slack" },
          { label: "Posted and archived", tool: "Accounting" },
        ],
        RUNNING: "Running",
        DONE: "Completed",
        FOOTER: "No manual data re-entry",
      },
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
      TITLE: "Why Sysformer?",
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
    SOLUTIONS: {
      EYEBROW: "Services",
      TITLE: "Our solutions",
      DESCRIPTION: "We've been there too — and we found the answer in technology and smart automation. We dedicated time to analyzing tools, tested them in practice, and kept only those that genuinely simplify work. We organize processes, connect systems, introduce AI where it makes sense — effectively building a coherent, functioning work ecosystem. The result? Less chaos, faster decisions, and more time for key tasks.",
      SUBHEADING: "How can we help?",
      CARDS: {
        TRAINING: {
          TAG: "Training program",
          TITLE: "Training",
          DESCRIPTION: "Comprehensive educational program on work optimization, automation, security & privacy, and AI",
          LINK: "Learn more",
          URL: "/training",
        },
        FLOWONE: {
          TAG: "Implementation",
          TITLE: "FlowOne SYSTEM",
          DESCRIPTION: "Implementation of an advanced system for data management and business process automation using low-code tools.",
          LINK: "Learn more",
          URL: "/implementations",
        },
      },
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
      LABEL: "Sysformer / Training",
      TITLE: "Transform the Way Your Team Works",
      SUBTITLE: "Comprehensive training program: 8 meetings that will equip your team with practical knowledge and tools for immediate application.",
      BUTTON_PRIMARY: "Book a Meeting",
      BUTTON_SECONDARY: "Training",
    },
    CTA: {
      TITLE: "Book training for your team",
      DESCRIPTION: "Contact us to discuss the details of the program and tailor it to your company's needs.",
      BUTTON_PRIMARY: "Book a Meeting",
    },
  },

  IMPLEMENTATIONS_PAGE: {
    HERO: {
      LABEL: "Sysformer / FlowOne",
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

  FLOW_ONE_COMPONENT: {
    TITLE: "FlowOne SYSTEM: Intelligent Data Center",
    DESCRIPTION: "FlowOne SYSTEM is a comprehensive solution that centralizes data from all company systems and automates key processes. We use AI technologies and Low-Code/No-Code platforms to deliver a system perfectly tailored to your company.",
    GOAL: {
      TITLE: "Implementation Goal",
      DESCRIPTION: "Streamlining work by automating repetitive tasks and centralizing data in one intuitive system. No more jumping between dozens of applications – everything in one place.",
      BILLING: "Billing model: FTE/success fee",
    },
    PROCESS_TITLE: "FlowOne SYSTEM Implementation Process",
    AREAS: {
      TITLE: "Sample Automation Areas",
      SUBTITLE: "FlowOne SYSTEM can be adapted to almost any business process. Here are the most frequently automated areas:",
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
    TITLE: "Training: Transform How Your Team Works",
    DESCRIPTION: "Our comprehensive training consists of 8 meetings that will equip your team with practical knowledge and tools for immediate application. Each meeting lasts 60 minutes and ends with concrete implementation tips. The goal is a significant effect after each meeting.",
    FEATURES_TITLE: "What distinguishes our training?",
    PRICE: {
      TITLE: "Cost",
      VALUE: 12000,
      NOTE: "Some presented applications are paid – the decision to purchase them belongs to the participants.",
    },
    AGENDA: {
      TITLE: "Training Agenda",
      SUBTITLE: "We adapt the program to the specifics of your company, but the standard agenda covers the following modules:",
    },
  },

  TEAM_COMPONENT: {
    TITLE: "Sysformer Team",
    DESCRIPTION: "Behind the company's success are experienced specialists with a passion for optimization and automation.",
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
