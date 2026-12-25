// ───────────────────────────────────────────────────────────────
// Single content source — all data drawn from Muhammad Saad's resume.
// No invented metrics, testimonials, or projects.
// ───────────────────────────────────────────────────────────────

export const person = {
  name: "Muhammad Saad",
  initials: "MS",
  role: "AI / Machine Learning Engineer",
  shortRole: "ML Engineer",
  location: "Rawalpindi, Pakistan",
  email: "meizsaad732@gmail.com",
  level: "Final-year CS student",
  resume: "/Muhammad_Saad_Resume.pdf",
  status: "Open to AI/ML roles & collaborations",
  social: {
    linkedin: "https://linkedin.com/in/muhammadsaad732",
    github: "https://github.com/msaad732",
  },
  positioning:
    "I build LLM agents, ML models and data tools. Latest: a live Solana tracker and a wallet analytics dashboard, both built for clients.",
  intro: [
    "I build AI systems that stay grounded in real data and hold up in production.",
    "I focus on retrieval quality, reliable pipelines, and clean APIs.",
  ],
} as const

export const heroStats = [
  { value: "5", label: "AI, ML and data projects shipped" },
  { value: "351k+", label: "Records moved through ETL pipelines" },
  { value: "End-to-end", label: "Ownership from data to deployment" },
] as const

export const heroCapabilities = [
  {
    label: "AI / LLM stack",
    value: "LLaMA-3 · RAG · LangGraph · LangChain · ChromaDB",
  },
  {
    label: "ML & data",
    value: "scikit-learn · pandas · NumPy · ETL · EDA",
  },
  {
    label: "Backend & delivery",
    value: "FastAPI · Flask · Docker · GitHub Actions",
  },
] as const

export const productionDomains = [
  "AI AGENTS",
  "CLIMATE",
  "SPACE DATA",
  "ENERGY",
] as const

// ── Selected work ──────────────────────────────────────────────
export type Project = {
  id: string
  index: string
  name: string
  category: string
  problem: string
  built: string
  role: string
  tech: string[]
  challenge: string
  result: string
  featured?: boolean
  demo?: string
  repo?: string
  video?: string
  poster?: string
}

export const projects: Project[] = [
  {
    id: "scholar-agent",
    index: "01",
    name: "Scholar Agent: AI Research Assistant",
    category: "Agentic RAG research tool",
    featured: true,
    problem:
      "Researchers drown in papers, and LLM answers aren't grounded in real sources.",
    built:
      "An agentic RAG assistant where a LangGraph ReAct agent orchestrates four tools (knowledge-base search, arxiv fetch, cross-paper compare, and metric extraction), grounding every answer in retrieved chunks with citations.",
    role: "Designed the agent, retrieval pipeline, and deployment end-to-end.",
    tech: ["Python", "LangGraph", "LangChain", "ChromaDB", "Groq (LLaMA-3)", "Streamlit", "Docker"],
    challenge:
      "Made retrieval precise: academic-aware chunking by section structure, cross-encoder reranking, and per-session isolated knowledge bases.",
    result:
      "Grounded, cited answers plus a one-click 'review my paper' critique flow. Unit-tested with pytest, CI on GitHub Actions, deployed on Hugging Face.",
    demo: "https://scholar-agent-ai-research.streamlit.app/",
    repo: "https://github.com/msaad732/ScholarAgent-AI-Research-Paper-Agent",
  },
  {
    id: "neo-classifier",
    index: "02",
    name: "NEO Hazard Classifier & NLP Chatbot",
    category: "NASA Space Apps · ML + NLP",
    problem:
      "Near-earth-object data is dense and hard for non-experts to query.",
    built:
      "A Gradient Boosting classifier trained on 10,000+ near-earth-object records (11 features incl. velocity and miss distance), wired behind a natural-language chatbot.",
    role: "Built the model and the conversational interface.",
    tech: ["Python", "scikit-learn", "Groq API", "NLP"],
    challenge:
      "Beat a logistic-regression baseline while keeping the model queryable in plain language.",
    result:
      "79% accuracy predicting hazardous objects, with conversational access to complex NEO data via the Groq API.",
    demo: "https://neo-hazard-classifier-nlp-chatbot.vercel.app/",
    repo: "https://github.com/msaad732/NEO-Hazard-Classifier-NLP-Chatbot",
  },
  {
    id: "meme-coin-tracker",
    index: "03",
    name: "Solana Meme Coin Tracker",
    category: "Client project · Live data pipeline",
    problem:
      "Meme coin data changes within seconds, and a client needed every tracked coin logged the same way so it could be analysed later.",
    built:
      "A Streamlit dashboard that logs every tracked Solana coin and refreshes the data every 30 seconds, computing over 30 features per tick. A connected Telegram listener brings in coin signals, and any coin can be added by pasting its token address.",
    role: "Built the data pipeline, the feature calculations, the MySQL storage and the dashboard.",
    tech: ["Python", "Streamlit", "MySQL", "SQLAlchemy", "Telegram"],
    challenge:
      "Keeping a growing log of many coins fresh on a 30 second cycle, while letting new coins join from Telegram signals or a pasted address without restarting anything.",
    result:
      "A live dashboard with three views: all coins, Telegram signals, and track-a-coin by address. Delivered to the client.",
    video: "/videos/meme-coin-tracker.mp4",
    poster: "/videos/meme-coin-tracker-poster.jpg",
  },
  {
    id: "gmgn-whale-dashboard",
    index: "04",
    name: "GMGN Whale Intelligence Dashboard",
    category: "Client project · Scraping and analytics",
    problem:
      "Working out how the wallets holding a token entered, and what they made, means opening each wallet by hand.",
    built:
      "A Streamlit dashboard where you paste a token address. Playwright opens GMGN in a browser and loads the token's holders, the app calculates each wallet's PnL and entry prices, then shows the results in a table and saves them to a database.",
    role: "Built the scraper, the PnL and entry price calculations, the storage and the dashboard.",
    tech: ["Python", "Playwright", "Streamlit", "SQLAlchemy", "SQLite"],
    challenge:
      "GMGN sits behind anti-bot protection, so the scraper works from a saved browser session and reads the site's network responses instead of parsing page HTML.",
    result:
      "Holder wallets, PnL and entry prices in one sortable table, stored for later analysis. Client work, so the source code is private.",
    video: "/videos/gmgn-whale-dashboard.mp4",
    poster: "/videos/gmgn-whale-dashboard-poster.jpg",
  },
]

// ── Seen on LinkedIn ───────────────────────────────────────────
// Add the real post URLs. A card only shows once its url is filled in.
export const linkedinPosts = [
  {
    title: "Solana Meme Coin Tracker",
    note: "Demo of the live tracker I built for a client.",
    url: "",
  },
  {
    title: "GMGN Whale Intelligence Dashboard",
    note: "Demo of the wallet analytics dashboard I built for a client.",
    url: "",
  },
] as const

// ── Capabilities ───────────────────────────────────────────────
export type Capability = {
  id: string
  title: string
  summary: string
  builds: string[]
  tech: string[]
  example: string
  ownership: string
}

export const capabilities: Capability[] = [
  {
    id: "llm-agents",
    title: "LLM & Agentic Systems",
    summary:
      "Agents and RAG pipelines that stay grounded in real sources.",
    builds: [
      "ReAct agents with tool orchestration",
      "RAG with reranking and citations",
      "Prompt engineering and token streaming",
    ],
    tech: ["LLaMA-3", "LangGraph", "LangChain", "RAG", "Groq API"],
    example: "Scholar Agent, AI research assistant",
    ownership: "Owns retrieval quality end-to-end",
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    summary:
      "Models trained, evaluated, and put behind real interfaces.",
    builds: [
      "Classification and gradient boosting",
      "Feature engineering and EDA",
      "Model evaluation against baselines",
    ],
    tech: ["scikit-learn", "pandas", "NumPy", "Python"],
    example: "NEO hazard classifier (79% accuracy)",
    ownership: "Owns the pipeline from data to metric",
  },
  {
    id: "nlp-speech",
    title: "NLP & Speech",
    summary:
      "Language and voice interfaces over complex data.",
    builds: [
      "Speech-to-text with Whisper",
      "Embeddings and sentence-transformers",
      "Conversational query interfaces",
    ],
    tech: ["Whisper", "embeddings", "sentence-transformers", "NLP"],
    example: "Voice-driven multilingual tutor",
    ownership: "Wires models into usable products",
  },
  {
    id: "backend",
    title: "Backend & APIs",
    summary:
      "Python backends that serve models in real time.",
    builds: [
      "REST APIs with FastAPI and Flask",
      "Real-time inference endpoints",
      "Rate limiting and session isolation",
    ],
    tech: ["FastAPI", "Flask", "REST APIs", "Python"],
    example: "Real-time voice & text query backend",
    ownership: "Keeps inference off the API hot path",
  },
  {
    id: "data-engineering",
    title: "Data Engineering",
    summary:
      "Pipelines and analytics that stay trustworthy at scale.",
    builds: [
      "ETL pipelines in Python and SQL",
      "Schema joins, cleaning, and validation",
      "Dashboards and KPI reporting",
    ],
    tech: ["PostgreSQL", "MySQL", "SQLAlchemy", "Playwright", "Power BI", "Looker Studio"],
    example: "351,684-record ETL at 99.5% completeness",
    ownership: "Owns data quality end-to-end",
  },
  {
    id: "delivery",
    title: "MLOps & Delivery",
    summary:
      "Ship models safely with tests, CI, and containers.",
    builds: [
      "Docker-based deployments",
      "GitHub Actions CI/CD",
      "pytest and production monitoring",
    ],
    tech: ["Docker", "GitHub Actions", "pytest", "Hugging Face", "Azure"],
    example: "CI-tested agent deployed on Hugging Face",
    ownership: "Owns deploy and monitoring paths",
  },
]

// ── Experience ─────────────────────────────────────────────────
export type Role = {
  company: string
  position: string
  start: string
  end: string | null
  period: string
  location: string
  overview: string
  responsibilities: string[]
  tech: string[]
}

export const experience: Role[] = [
  {
    company: "Pulse Energy Systems",
    position: "Machine Learning Intern",
    start: "2026-07",
    end: null,
    period: "Jul 2026 - Present",
    location: "Remote · Grid-load forecasting",
    overview:
      "Built the monitoring layer for a grid-load forecasting engine: 25 regime-gated models across 5 US RTOs.",
    responsibilities: [
      "Built non-blocking prediction logging via an in-memory buffer with background Parquet flush, keeping monitoring off the API hot path.",
      "Implemented live per-slot MAPE and PI coverage against a frozen benchmark.",
      "Added PSI-based weather/regime drift detection and a rule-based alerting engine feeding the dashboard.",
    ],
    tech: ["Python", "Parquet", "ML Monitoring", "Time Series"],
  },
  {
    company: "insite.life",
    position: "Product Builder Intern",
    start: "2026-06",
    end: null,
    period: "Jun 2026 - Present",
    location: "Remote · UK-registered startup",
    overview:
      "Early product testing and workflow mapping for a UK-registered startup.",
    responsibilities: [
      "Test early product features and map user workflows, surfacing technical edge cases.",
      "Translate product structures into engineering requirements.",
    ],
    tech: ["Product", "QA", "Workflows"],
  },
  {
    company: "Excelerate",
    position: "Data Analyst Intern",
    start: "2025-07",
    end: "2025-08",
    period: "Jul - Aug 2025",
    location: "Remote · Data analytics",
    overview:
      "ETL and dashboarding over large learner datasets.",
    responsibilities: [
      "Architected a PostgreSQL ETL pipeline in Python/SQL over 6 datasets (351,684 records), reaching 99.5% completeness via SQL JOINs.",
      "Led a team building an interactive Looker Studio dashboard over 113,000+ applications.",
    ],
    tech: ["Python", "SQL", "PostgreSQL", "Looker Studio"],
  },
]

// ── Process ────────────────────────────────────────────────────
export const processSteps = [
  {
    no: "01",
    title: "Understand the problem",
    body: "Find the real question and define what 'good' looks like in metrics.",
  },
  {
    no: "02",
    title: "Get the data right",
    body: "Collect, clean, and explore. Data quality comes first.",
  },
  {
    no: "03",
    title: "Design the approach",
    body: "Choose models, retrieval, and evaluation up front.",
  },
  {
    no: "04",
    title: "Build the system",
    body: "Train models and wire them behind clean APIs.",
  },
  {
    no: "05",
    title: "Evaluate & harden",
    body: "Test against baselines, edge cases, and failure paths.",
  },
  {
    no: "06",
    title: "Ship & monitor",
    body: "Deploy with CI, then watch drift and metrics.",
  },
] as const

// ── Experiments / additional work ──────────────────────────────
export const experiments = [
  {
    name: "EcoLearn-AI",
    kind: "Multilingual climate PWA",
    body: "A 4-language AI tutoring app with a LLaMA-3 chatbot tutor, voice-driven Recycle Assistant, and gamified quizzes, pairing Groq Whisper speech-to-text with LLaMA-3 inference behind a Flask/FastAPI backend on Azure.",
    tech: ["FastAPI", "LLaMA-3", "Whisper", "Azure"],
    link: "https://ecolearn-ai.netlify.app/",
  },
  {
    name: "Learner Engagement Dashboard",
    kind: "Analytics build",
    body: "An interactive Looker Studio dashboard over 113,000+ applications, mapping engagement and demographic KPIs to support enrollment forecasting, fed by a PostgreSQL ETL pipeline.",
    tech: ["Looker Studio", "PostgreSQL", "SQL", "Python"],
    link: "https://docs.google.com/presentation/d/1JZvhMvBJzdHQUfD8BB6munRK0GIvLXv1CyANCiWjUgg/edit?usp=sharing",
  },
] as const

// ── Education ──────────────────────────────────────────────────
export const education = [
  {
    degree: "B.S. Computer Science",
    school: "University of Engineering & Technology (UET) Taxila",
    period: "2023 - 2027 (expected) · CGPA 3.48",
  },
  {
    degree: "Aspire Leadership Program",
    school: "Harvard Business School · McKinsey Forward Program",
    period: "Selective programs",
  },
] as const

// ── Proof strip ────────────────────────────────────────────────
export const proof = [
  {
    label: "Domains shipped",
    value: "AI Agents · Climate · Space Data · Energy · Analytics",
  },
  {
    label: "AI / LLM breadth",
    value: "LLaMA-3 · RAG · LangGraph · LangChain · Whisper · ChromaDB",
  },
  {
    label: "Tools & platforms",
    value: "FastAPI · Docker · Hugging Face · Azure · GitHub Actions",
  },
  {
    label: "Honors",
    value: "Harvard CS50 Puzzle Day 10/10 · Huawei ICT National Finalist",
  },
] as const

// ── Services (for hire) ────────────────────────────────────────
export type Service = {
  no: string
  title: string
  outcome: string
  deliverables: string[]
  tech: string[]
}

export const services: Service[] = [
  {
    no: "01",
    title: "AI Agents & RAG Systems",
    outcome:
      "A grounded assistant over your own documents that cites every answer, so your team can verify instead of trust.",
    deliverables: [
      "Deployed agent with a documented API",
      "Custom retrieval pipeline tuned to your data",
      "Source citations on every response",
    ],
    tech: ["LangGraph", "LangChain", "ChromaDB", "LLaMA-3"],
  },
  {
    no: "02",
    title: "Machine Learning & Data Pipelines",
    outcome:
      "Models and ETL pipelines that turn raw, messy data into something you can act on, evaluated against real baselines.",
    deliverables: [
      "Trained model with an evaluation report",
      "ETL pipeline and clean data schema",
      "Dashboard or API to access results",
    ],
    tech: ["scikit-learn", "PostgreSQL", "pandas", "Looker Studio"],
  },
  {
    no: "03",
    title: "AI-Powered Backends & APIs",
    outcome:
      "Python backends that serve models in real time and hold up under load, tested and containerized for production.",
    deliverables: [
      "REST API with FastAPI, ready to integrate",
      "Docker deployment with CI and tests",
      "Rate limiting, streaming, and monitoring",
    ],
    tech: ["FastAPI", "Docker", "GitHub Actions", "pytest"],
  },
]

// ── Contact ────────────────────────────────────────────────────
export const projectTypes = [
  "AI agent / RAG system",
  "Machine learning model",
  "Backend / API",
  "Data pipeline / analytics",
  "Something else",
] as const

export const budgetRanges = [
  "Under $2k",
  "$2k - $5k",
  "$5k - $15k",
  "$15k+",
  "Let's discuss",
] as const
