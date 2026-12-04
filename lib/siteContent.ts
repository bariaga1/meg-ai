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
      "Took over technical delivery for a consumer-tech client and a telecom client that were at risk after earlier quality problems. Both renewed.",
    source: "Medallia",
    extras: [
      { metric: "2", unit: "at-risk enterprise accounts turned around" },
      { metric: "25+", unit: "point lift in client NPS" },
    ],
    detail: {
      challenge:
        "Two enterprise accounts, a consumer-tech client and a telecom client, were already at risk when he joined the team. Earlier quality incidents had cost their trust, and the telecom client also felt ignored.",
      action:
        "Every project and ad hoc request after that shipped without rework. The telecom client, who had felt ignored, got updates before they had to ask for them.",
      result:
        "Trust came back slowly. Client NPS rose 25+ points, and both accounts renewed, worth $5M+.",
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
      "For clients like Apple, Comcast, T-Mobile and Ford, from the first discovery call to launch. Every one landed on time or early.",
    source: "Medallia",
    detail: {
      challenge:
        "Fortune 100 clients across tech, telecom, insurance and automotive, including Apple, Comcast, T-Mobile, Anthem and Ford (North America and Europe). Projects ran from a few weeks to three-month rollouts, often several in parallel.",
      action:
        "Ran each project from discovery to launch with a team of 4–6, often several at once. Led the Comcast and Apple projects, brought in Product and Engineering when the platform fell short, and trained client teams to use what we built.",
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
      "Each client's data arrived differently, so each one got its own pipeline. The output fed live dashboards, customer alerts and the client's CRM.",
    source: "Medallia",
    detail: {
      challenge:
        "Customer data came from many sources: scheduled secure flat-file transfers and SQL databases carrying point-of-sale and commerce data, website analytics, Google reviews and Facebook feedback.",
      action:
        "Designed each client's pipelines around how their data showed up, whether that was scheduled SFTP files or a SQL database, then shaped it for dashboards, alerts and CRM sync.",
      result:
        "10M+ records flowing into 100+ Medallia, Tableau and Power BI dashboards, used by 2,000+ people per account.",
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
    unit: "less manual feedback review",
    story:
      "Helped build a model that read customer feedback and flagged the comments that needed attention, with 84% accuracy.",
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
    text: "I wanted stronger software engineering fundamentals, and I got curious about how applied AI really works. After some programming coursework, I started building my own projects. I use AI to move faster, but I test what it writes and make sure I understand it before I keep it.",
  },
  {
    label: "What's next for me",
    text: "I'm looking for a role that keeps me close to both the clients and the technical work. I still start by figuring out what people need. What's changed is that I can now build a working first version myself instead of stopping at the spec.",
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
      "Implemented Medallia's customer experience platform for Fortune 100 clients, and stayed their go-to person for years after launch.",
    bullets: [
      {
        lead: "Implementations.",
        body: "Owned each project from the REST API and SFTP integrations through QA, UAT and launch.",
      },
      {
        lead: "SSO and permissions.",
        body: "Set up SSO and role-based access across complex client org charts, so each of the 2,000+ users per account saw the data for their role.",
      },
      {
        lead: "Sentiment model.",
        body: "Helped replace word-based scoring with a context-aware model that flagged customer comments needing attention with 84% accuracy and cut manual review by 40%.",
      },
      {
        lead: "AI-assisted refactoring.",
        body: "Used AI to refactor old custom modules that had slowed down as client data grew. Load times came back down and development sped up, with unit tests confirming every client feature still worked.",
      },
      {
        lead: "Dashboards.",
        body: "Built and maintained 100+ Medallia, Tableau and Power BI dashboards that refreshed automatically every day.",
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
      "Built reporting and tools for a California refinery, working with its engineering, compliance and operations teams to keep the site in compliance.",
    bullets: [
      {
        lead: "Predictive maintenance.",
        body: "Led predictive maintenance using OSI PI sensor data, which improved safety and saved millions in downtime.",
      },
      {
        lead: "Workforce compliance.",
        body: "Built an application used by up to 750 craft workers and contractors that helped avoid $500K+ in overtime penalties over two years.",
      },
      {
        lead: "Self-service reporting.",
        body: "Led OSI PI trainings and one-on-one sessions that taught site engineers to set up their own live data feeds from refinery instruments and build calculations on top of them.",
      },
    ],
  },
  {
    dates: "February 2015 – August 2017",
    company: "Nasdaq / Calypso",
    title: "Infrastructure Quality Engineer",
    location: "San Francisco - CA",
    summary:
      "Tested and maintained enterprise trading platforms and the third-party market data feeds they depended on.",
    bullets: [
      {
        lead: "Market data integrations.",
        body: "Led validation and integration of the Bloomberg and Reuters interfaces.",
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
