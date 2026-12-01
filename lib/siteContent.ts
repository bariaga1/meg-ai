/** Static copy for the personal shell. The highlight stories also feed Meg (see lib/loadChunks.ts). */

export type SiteHighlight = {
  /** Stable id. Meg's story section is "story-<id>"; the Ask Meg button sends it. */
  id: string;
  /** The headline number, e.g. "$5M+". Counted up from zero on screen. */
  metric: string;
  /** What the number measures, read right after it. */
  unit: string;
  /** One sentence on how it happened. */
  story: string;
  /** Where it happened. */
  source: string;
  /** Supporting numbers, shown only in the large feature box. */
  extras?: { metric: string; unit: string }[];
  /** The full story, shown when the box is opened. */
  detail: {
    challenge: string;
    action: string;
    result: string;
    tags: string[];
    /** Sent to Meg by the box's "Ask Meg" button. */
    ask: string;
    /** Extra words people might use for this story, to help Meg's keyword search find it. */
    keywords: string[];
  };
};

/** Ordered by impact; the first one is shown as the large feature box. */
export const SITE_HIGHLIGHTS: SiteHighlight[] = [
  {
    id: "renewals",
    metric: "$5M+",
    unit: "in renewals secured",
    story:
      "Led technical delivery for two at-risk enterprise accounts, resolving delivery issues, getting ahead of risk, and keeping client stakeholders in the loop before they had to ask.",
    source: "Medallia",
    extras: [
      { metric: "2", unit: "at-risk enterprise accounts turned around" },
      { metric: "25+", unit: "point lift in client NPS" },
    ],
    detail: {
      challenge:
        "Two enterprise accounts, a consumer-tech client and a telecom client, were already at risk when he joined the team. Earlier quality incidents had cost their trust, and the telecom client also felt ignored.",
      action:
        "Made quality non-negotiable, delivering a continuous run of projects and ad hoc requests with no rework, and kept the telecom client informed before they had to ask.",
      result:
        "Trust was rebuilt over time, client NPS rose 25+ points, and both accounts renewed for $5M+.",
      tags: ["Client recovery", "Quality assurance", "Stakeholder communication"],
      ask: "How did he turn around the at-risk accounts?",
      keywords: ["renewals", "renewed", "at-risk", "accounts", "turnaround", "turn around", "rescue", "saved", "trust", "NPS", "quality", "client recovery", "churn"],
    },
  },
  {
    id: "implementations",
    metric: "25+",
    unit: "Fortune 100 implementations",
    story:
      "Delivered end to end, from discovery and data integration through launch, consistently on time or ahead of schedule.",
    source: "Medallia",
    detail: {
      challenge:
        "Fortune 100 clients across tech, telecom, insurance and automotive, including Apple, Comcast, T-Mobile, Anthem and Ford (North America and Europe). Projects ran from a few weeks to three-month rollouts, often several in parallel.",
      action:
        "Owned the work from discovery through design, configuration, data integration, testing and launch on lean teams of 4–6, led projects for Comcast and Apple, worked with Product and Engineering to close gaps, and trained client teams.",
      result: "25+ launches, each delivered on time or early.",
      tags: ["Implementation", "Discovery", "Data integration", "UAT"],
      ask: "What did his implementations involve?",
      keywords: ["implementations", "implementation", "Fortune 100", "clients", "Apple", "Comcast", "T-Mobile", "Anthem", "Ford", "industries", "rollouts", "launches", "project size", "team size", "parallel", "concurrent", "multiple projects"],
    },
  },
  {
    id: "pipelines",
    metric: "10M+",
    unit: "customer records in real time",
    story:
      "Built CX data pipelines tailored to how each client's data arrived, feeding live dashboards, customer alerts, and CRM integrations.",
    source: "Medallia",
    detail: {
      challenge:
        "Customer data came from many sources: scheduled secure flat-file transfers and SQL databases carrying point-of-sale and commerce data, website analytics, Google reviews and Facebook feedback.",
      action:
        "Built a different set of pipelines for each client, designed around how their upstream data was delivered, and shaped it for downstream use: real-time dashboards, customer alerts and CRM integrations.",
      result:
        "10M+ records powering real-time analytics across 100+ Medallia, Tableau and Power BI dashboards, giving 2,000+ users per account live data to base their decisions on.",
      tags: ["Data pipelines", "SQL", "Power BI", "CRM integration"],
      ask: "How did he build the 10M-record pipelines?",
      keywords: ["pipelines", "pipeline", "data sources", "10M", "records", "record", "flat files", "SFTP", "SQL", "ETL", "ingestion", "point of sale", "commerce", "reviews", "CRM", "real time", "alerts", "dashboards", "web dashboards", "analytics", "Power BI", "Tableau"],
    },
  },
  {
    id: "compliance-app",
    metric: "$500K+",
    unit: "in penalties avoided",
    story:
      "Built a workforce compliance app for up to 750 union craft workers and contractors that checked skills and hours before job sign-up.",
    source: "Marathon Petroleum",
    detail: {
      challenge:
        "Each season brought a wave of contractors into the refinery who signed up for extra work based on their skills and certifications. There was no reliable way to track who qualified or how many hours they had worked, which risked overtime violations.",
      action:
        "Built a web app that checked each worker and their skills against SQL tables before they could sign up. Worker names came in automatically from the badge-in system. When someone wanted to sign up for a skill, it was added only after it was validated against proof from their agency or certification, then documented in those tables. Extra-work hours were tracked there too, so sign-ups were blocked once someone hit their limit. Supervisors managed it day to day.",
      result:
        "Served up to 750 workers and contractors and avoided about $250K a year in penalties, $500K+ over two years.",
      tags: ["Web app", "SQL", "Compliance automation"],
      ask: "Tell me about the workforce compliance app",
      keywords: ["workforce compliance app", "compliance", "overtime", "contractors", "union", "craft workers", "badge", "certifications", "hours", "refinery", "sign-up", "penalties", "tracking"],
    },
  },
  {
    id: "sentiment-model",
    metric: "40%",
    unit: "less manual review, risks caught sooner",
    story:
      "Helped build a sentiment model that sorted customer feedback with 84% accuracy, so Customer Success could spot shifts without reading every comment.",
    source: "Medallia",
    detail: {
      challenge:
        "Customer Success had more feedback than anyone could read, coming from surveys, social media and other sources, so shifts in sentiment and unhappy customers surfaced late.",
      action:
        "Brought the feedback together, cleaned and structured the text, and partnered with an ML engineer to compare two approaches: TF-IDF, which weights individual words, and pretrained text embeddings, which capture what a whole comment means. Embeddings read tone, slang and context better, so they fed a logistic regression model that labeled feedback positive, negative or neutral. He also built a self-service dashboard where teams could track sentiment over time, drill into recurring themes and read the comments behind a trend.",
      result:
        "Customer comments that needed attention were flagged with 84% accuracy, and manual feedback review dropped by 40%.",
      tags: ["NLP", "Text embeddings", "Model evaluation", "Self-service dashboards"],
      ask: "How did the sentiment model work?",
      keywords: ["sentiment model", "sentiment analysis", "sentiment", "classifier", "classification", "NLP", "TF-IDF", "embeddings", "logistic regression", "machine learning", "ML engineer", "feedback", "survey comments", "social media", "positive", "negative", "neutral", "tone", "slang", "themes", "trends", "self-service dashboard"],
    },
  },
];

/** The About section's two forward-looking cards. */
export const SITE_ABOUT_CARDS = [
  {
    label: "Lately",
    text: "It started with wanting stronger software engineering fundamentals. That grew into curiosity about what's really happening under the hood of applied AI. So I took what I learned from programming coursework and turned it into my own projects. AI helps me move faster, but I test everything, make sure I understand what it's doing, and keep the judgment calls my own. Now I keep learning the same way, by building.",
  },
  {
    label: "What's next for me",
    text: "Putting what I've been learning to work on real problems. Understanding what people need is still where I start. What's new is how much more I can do from there myself: prototype an idea quickly, test it until it holds up, and explain clearly how it works. I'm excited to keep growing that.",
  },
] as const;

export type ExperienceRole = {
  dates: string;
  company: string;
  title: string;
  location: string;
  summary: string;
  bullets: { lead: string; body: string }[];
};

export const SITE_EXPERIENCE: ExperienceRole[] = [
  {
    dates: "July 2021 – October 2025",
    company: "Medallia",
    title: "Senior Technical Consultant, Professional Services",
    location: "Remote - CA",
    summary:
      "Led enterprise CX platform implementations for Fortune 100 clients, and became the person they relied on to get things right, from the first discovery call through years of growth after launch.",
    bullets: [
      {
        lead: "Full lifecycle delivery.",
        body: "Owned implementations from REST API and SFTP integrations to real-time customer alerts, through QA, UAT, and launch.",
      },
      {
        lead: "Access at scale.",
        body: "Configured SSO and role-based access across complex client org hierarchies, so 2,000+ users per account each saw the data relevant to their role.",
      },
      {
        lead: "Applied AI.",
        body: "Helped build a context-aware sentiment model that replaced word-based scoring, flagging customer comments that needed attention with 84% accuracy and cutting manual review by 40%.",
      },
      {
        lead: "AI-assisted refactoring.",
        body: "Used AI to refactor aging custom modules that had slowed as client data grew, getting load times back down and cutting development time, with unit tests to keep every client feature working.",
      },
      {
        lead: "Reporting at scale.",
        body: "Built and maintained 100+ dashboards across Medallia, Tableau, and Power BI with automated daily reporting.",
      },
      {
        lead: "Mentorship.",
        body: "Mentored new consultants and offshore analysts, and built reusable templates that made each implementation smoother than the last.",
      },
    ],
  },
  {
    dates: "September 2017 – December 2020",
    company: "Marathon Petroleum",
    title: "Senior Business Analyst",
    location: "Hybrid / Oakland - CA",
    summary:
      "Partnered with refinery engineering, compliance, and operations teams to build the reporting and tools that kept a California refinery aligned with regulatory priorities.",
    bullets: [
      {
        lead: "Predictive maintenance.",
        body: "Led predictive maintenance using OSI PI sensor data, improving safety and generating multimillion-dollar savings in reduced downtime.",
      },
      {
        lead: "Workforce compliance.",
        body: "Built an application used by up to 750 craft workers and contractors that helped avoid $500K+ in overtime penalties over two years.",
      },
      {
        lead: "Self-service reporting.",
        body: "Trained refinery engineers to build their own calculated PI nodes for ad hoc reporting, replacing one-on-one requests to analysts.",
      },
    ],
  },
  {
    dates: "February 2015 – August 2017",
    company: "Nasdaq / Calypso",
    title: "Infrastructure Quality Engineer",
    location: "San Francisco - CA",
    summary:
      "Validated and maintained enterprise trading platforms and integrated third-party financial systems so market data flowed in accurately and on time.",
    bullets: [
      {
        lead: "Market data integrations.",
        body: "Led validation and integration of Bloomberg and Reuters interfaces, the feeds traders relied on every day.",
      },
      {
        lead: "Test automation.",
        body: "Increased BDD automation coverage and cut regression defects by about 30%.",
      },
      {
        lead: "Front Office QA.",
        body: "Earlier as Front Office QA (July 2014 – January 2015), used SQL to reconcile trade data and validate pricing logic across order management and risk modules.",
      },
    ],
  },
  {
    dates: "January 2014 – June 2014",
    company: "Saama",
    title: "Associate Consultant / Data Analyst Intern",
    location: "San Jose - CA",
    summary:
      "Selected for an international Business Intelligence training program in India covering data architecture, ETL, and visualization.",
    bullets: [
      {
        lead: "ETL and models.",
        body: "Designed relational data models and Informatica pipelines to consolidate structured sources.",
      },
      {
        lead: "Reporting layers.",
        body: "Built Tableau dashboards and SAP BusinessObjects semantic layers for self-service reporting.",
      },
    ],
  },
];
