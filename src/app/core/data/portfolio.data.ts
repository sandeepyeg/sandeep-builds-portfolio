import {
  Capability,
  BlogTopic,
  CaseStudy,
  ContactLink,
  EducationEntry,
  ExperienceEntry,
  FreelanceProject,
  NavItem,
  PersonalProject,
  PortfolioProject,
  SiteProfile,
} from '../models/portfolio.models';

export const SITE_PROFILE: SiteProfile = {
  name: 'Sandeep Johal',
  monogram: 'SJ',
  location: 'Edmonton, Alberta, Canada',
  role: 'Software Developer II · Edmonton, Alberta',
  email: 'johalsandeepg@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/johalsandeep',
  linkedinHandle: 'linkedin.com/in/johalsandeep',
  githubUrl: 'https://github.com/sandeepyeg',
  githubHandle: 'github.com/sandeepyeg',
  sourceUrl: 'https://github.com/sandeepyeg/sandeep-builds-portfolio',
  domain: 'sandeepbuilds.com',
  resumePath: '/documents/SANDEEP JOHAL RESUME.pdf?v=20261219',
};

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'About', fragment: 'about' },
  { label: 'Work', fragment: 'work' },
  { label: 'Experience', fragment: 'experience' },
  { label: 'Projects', fragment: 'projects' },
  { label: 'Freelance', fragment: 'freelance' },
  { label: 'Blog', fragment: 'blog' },
  { label: 'Contact', fragment: 'contact' },
];

export const HERO = {
  nameLines: ['SANDEEP', 'JOHAL'],
  headline: 'Full-stack engineer building reliable cloud and AI systems.',
  supporting:
    'I build enterprise applications and cloud integrations with .NET and Angular, and design AI workflows with explicit validation and human review.',
  statusLine: 'Software Developer II · Edmonton, Alberta',
  availability: 'Secure APIs, event-driven systems, and supervised AI workflows.',
  primaryActions: [
    { label: 'View Selected Work', fragment: 'work' },
    { label: 'GitHub', href: SITE_PROFILE.githubUrl, external: true },
    { label: 'LinkedIn', href: SITE_PROFILE.linkedinUrl, external: true },
  ] as const,
} as const;

export const MARQUEE_TECH: readonly string[] = [
  '.NET',
  'Angular',
  'TypeScript',
  'Azure',
  'AWS',
  'Docker',
  'SQL',
  'REST APIs',
  'Event-Driven Systems',
  'AI',
];

export const INTRODUCTION = {
  heading: 'Engineering systems that remain reliable after deployment.',
  paragraphs: [
    "I'm a full-stack developer with more than three years of combined professional and project experience, including over two years building enterprise software across insurance, corporate, and public-sector domains. My work spans secure APIs, Angular applications, cloud integrations, background processing, automated testing, production troubleshooting and CI/CD delivery.",
    'In independent projects, I apply the same production engineering practices to AI systems. I design workflows with explicit task dependencies, traceable decisions, and human review when automation is uncertain.',
  ] as const,
} as const;

export const CAPABILITIES: readonly Capability[] = [
  {
    id: 'backend',
    title: 'Backend Engineering',
    description:
      'C#, .NET, ASP.NET Core APIs, worker services, Entity Framework Core and secure third-party integrations.',
    technologies: ['C#', '.NET', 'ASP.NET Core', 'EF Core', 'Worker Services', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    description:
      'Angular, TypeScript and responsive interfaces designed around real business workflows.',
    technologies: ['Angular', 'TypeScript', 'RxJS', 'SCSS', 'Accessibility'],
  },
  {
    id: 'cloud',
    title: 'Cloud and Delivery',
    description:
      'Azure, AWS, Docker, GitHub Actions, Azure DevOps, CI/CD pipelines, deployment and monitoring.',
    technologies: ['Azure', 'AWS', 'Docker', 'GitHub Actions', 'Azure DevOps', 'CI/CD'],
  },
  {
    id: 'ai',
    title: 'AI Engineering',
    description:
      'AI harness design, agent orchestration, structured task specifications, and human-in-the-loop review. My projects also explore retrieval and grounded answers.',
    technologies: ['LLM APIs', 'Agent Orchestration', 'AI Harnesses', 'Human Review', 'RAG'],
  },
];

export const EXPERIENCE: readonly ExperienceEntry[] = [
  {
    role: 'Software Developer II',
    company: 'Alberta Motor Association (AMA)',
    period: 'October 2026 – Present',
    location: 'Edmonton, Alberta',
    current: true,
    description:
      'Develop and maintain insurance applications using .NET, Angular, TypeScript and Azure. Contribute to Guidewire integrations and use AI-assisted debugging and test preparation with code review and validation.',
  },
  {
    role: 'Software Developer II',
    company: 'Catalis Technologies Canada Ltd',
    period: 'August 2025 – October 2026',
    location: 'Edmonton, Alberta',
    description:
      'Engineered secure payment APIs, background workers and callback integrations for public-sector clients. Built asynchronous workflows using AWS SQS and EventBridge and contributed to production troubleshooting, CI/CD and automated testing.',
  },
  {
    role: 'Software Developer I',
    company: 'Catalis Technologies Canada Ltd',
    period: 'May 2024 – August 2025',
    location: 'Edmonton, Alberta',
    description:
      'Delivered full-stack features, secure REST APIs, responsive Angular interfaces and production troubleshooting across enterprise payment workflows.',
  },
];

export const EDUCATION: readonly EducationEntry[] = [
  {
    qualification: 'Professional Development Certificate, Full Stack Web Development',
    institution: 'MacEwan University',
  },
  {
    qualification: 'Ontario College Graduate Certificate, Mobile Applications Development',
    institution: 'Georgian College',
  },
  {
    qualification: 'Bachelor of Computer Applications',
    institution: 'Guru Nanak Dev University',
  },
];

export const PROJECTS: readonly PortfolioProject[] = [
  {
    slug: 'enterprise-payments',
    number: '01',
    title: 'Enterprise Payments Integration Platform',
    label: 'Professional Experience Case Study',
    status: 'published',
    summary:
      'Secure full-stack payment and integration workflows built for public-sector applications, with reliable APIs, asynchronous processing, callback delivery and production support.',
    technologies: [
      'C#',
      '.NET',
      'Angular',
      'TypeScript',
      'REST APIs',
      'AWS SQS',
      'EventBridge',
      'DynamoDB',
      'Redis',
      'Docker',
      'Azure DevOps',
      'xUnit',
      'Moq',
    ],
    capabilities: [
      'API design',
      'Background workers',
      'Message processing',
      'Retry handling',
      'Callback workflows',
      'Structured logging',
      'Automated testing',
      'Production troubleshooting',
    ],
    route: '/work/enterprise-payments',
    professionalCaseStudy: true,
  },
];

export const ENTERPRISE_PAYMENTS_CASE_STUDY: CaseStudy = {
  slug: 'enterprise-payments',
  title: 'Enterprise Payments Integration Platform',
  label: 'Professional Experience Case Study',
  sanitizationNote: 'Implementation details sanitized',
  overview:
    'A secure integration layer supporting payment, wallet, transaction-status and callback workflows for enterprise and public-sector applications.',
  sections: [
    {
      id: 'challenge',
      heading: 'The Engineering Challenge',
      paragraphs: [
        'External systems needed consistent APIs to interact with the platform, while internal workflows mixed synchronous requests with long-running asynchronous processing.',
      ],
      bullets: [
        'External systems needed consistent APIs',
        'Workflows involved synchronous and asynchronous operations',
        'Callback delivery needed reliability',
        'Application support required useful diagnostics',
        'Sensitive implementation details cannot be disclosed',
      ],
    },
    {
      id: 'contributions',
      heading: 'Contributions',
      paragraphs: [
        'My work spanned the full stack, from .NET APIs to Angular workflow tooling and the background services that kept transactions moving.',
      ],
      bullets: [
        'Developing .NET REST APIs',
        'Building Angular workflow enhancements',
        'Implementing background services',
        'Processing queued messages',
        'Implementing retries and timeout handling',
        'Improving structured logs',
        'Supporting wallet and payment workflows',
        'Writing unit and integration tests',
        'Troubleshooting API, database and cloud issues',
        'Collaborating with product, QA and business stakeholders',
      ],
    },
    {
      id: 'reliability',
      heading: 'Reliability Approach',
      paragraphs: [
        'Reliability was designed in rather than retrofitted, with validation, retry policies and observability treated as first-class concerns.',
      ],
      bullets: [
        'Validation',
        'Idempotency considerations',
        'Retry policies',
        'Timeouts',
        'Message visibility',
        'Failure handling',
        'Structured logging',
        'Automated testing',
        'Controlled deployments',
      ],
    },
  ],
  technology: [
    'C#',
    '.NET',
    'ASP.NET Core',
    'Angular',
    'TypeScript',
    'REST APIs',
    'AWS SQS',
    'EventBridge',
    'DynamoDB',
    'Redis',
    'Docker',
    'Azure DevOps',
    'xUnit',
    'Moq',
  ],
  lessons: [
    'Designing for failure is cheaper than debugging it in production.',
    'Observability — structured logs and traceable workflows — is a feature, not an afterthought.',
    'Clear API contracts reduce integration friction across teams and systems.',
    'Testing asynchronous behaviour requires explicit attention to timing, retries and idempotency.',
    'Communicating risks and dependencies early keeps stakeholders aligned and releases predictable.',
  ],
};

export const CONTACT_LINKS: readonly ContactLink[] = [
  {
    label: 'Email Sandeep',
    href: `mailto:${SITE_PROFILE.email}`,
    kind: 'email',
  },
  {
    label: 'LinkedIn',
    href: SITE_PROFILE.linkedinUrl,
    kind: 'linkedin',
  },
  {
    label: 'GitHub',
    href: SITE_PROFILE.githubUrl,
    kind: 'github',
  },
];

export const CONTACT = {
  heading: "Let's build something reliable.",
  copy: 'I focus on full-stack, cloud, and platform engineering, building clean and maintainable applications with modern technologies.',
};

// Toggle to true once a real resume PDF exists at public/documents/SANDEEP JOHAL RESUME.pdf.
export const HAS_RESUME_PDF = true;

export const FEATURED_WORK_HEADING = 'Selected Engineering Work';
export const CAPABILITIES_HEADING = 'What I Build';
export const EXPERIENCE_HEADING = 'Experience';
export const ENGINEERING_LAB_HEADING = 'Currently Building';
export const ENGINEERING_LAB_INTRO =
  'Independent projects focused on distributed systems and practical AI engineering.';

export const PERSONAL_PROJECTS_HEADING = 'Personal Projects';
export const PERSONAL_PROJECTS_INTRO =
  'Independent and public-source engineering projects, alongside a separately labeled professional project. Private designs and source-reviewed implementations are identified in their write-ups.';

const PERSONAL_PROJECTS_SOURCE: readonly PersonalProject[] = [
  {
    slug: 'casewing',
    title: 'CaseWing',
    description:
      'A private immigration-practice SaaS in active pilot testing, with implemented document intake, grounded retrieval, case workflows and human review.',
    technologies: [
      '.NET',
      'Angular',
      'PostgreSQL',
      'Hybrid Search',
      'RAG',
      'OpenRouter',
      'Voyage AI',
    ],
    language: 'C#',
    isPrivate: true,
    highlight: 'Private pilot · Active testing',
    role: 'Pilot-stage product engineering for document intelligence, grounded retrieval and professional-review workflows.',
    details: [
      'CaseWing is a private immigration-practice SaaS in active pilot testing with already verified workflows. Implemented capabilities include tenant-aware document intake, hybrid full-text and vector retrieval, reranking, source citations and claim-level support checks, with consent gates, local redaction, restricted model routing and professional review before matter records change.',
      'Selected verified workflow: a browser simulation of a fictional matter on 26 November 2026 completed and reopened 25 reviewed intake answers, refreshed the document package, accepted the nine required files and returned a completeness check with no blockers or warnings. The draft ZIP matched the reviewed bytes and manifest. This was a local QA simulation with synthetic data, not a government filing, legal mandate or professional sign-off.',
      'Selected evaluation evidence: the 112-case synthetic retrieval baseline (16 question categories, 7 cases each, collected 22 August 2026) completed for the configured retrieval profile. It records retrieval execution completeness and returned sources; relevance is measured separately against labelled gold sets using Hit@k, MRR and nDCG. Fixture counts and successful execution are not treated as proof of answer accuracy.',
      'Automated evaluations and technical simulations are distinct from professional legal review. No pilot record, client data or private infrastructure detail is shown in this public summary.',
    ],
    flow: [
      'Document intake',
      'Text extraction',
      'Tenant-scoped index',
      'Hybrid retrieval',
      'Cited response',
      'Human review',
    ],
    architecture: [
      'Ingestion keeps original documents separate from derived text, chunks and embeddings. Derived records carry tenant, matter, document and source-location identifiers so access checks and citations trace back to the original file.',
      'The retrieval service applies tenant and matter permissions before retrieving context. The answer contract includes citation IDs and an insufficient-evidence outcome, and a validator checks that cited IDs came from the authorized retrieval set.',
      'Workflow actions are modelled as proposals with typed arguments, and a reviewer can correct or reject a proposal before a matter record changes. QA uses synthetic matters and evidence dated to the tested revision; relevance is evaluated with labelled gold sets rather than inferred from fixture counts.',
    ],
  },
  {
    slug: 'express-appraisals-ai',
    title: 'Express Appraisals AI',
    description:
      'A private commercial appraisal report workflow that brings together structured property data, comparable selection, market material, and AI-assisted narrative review.',
    technologies: ['.NET', 'Angular', 'Structured Data', 'Report Generation'],
    language: 'C#',
    isPrivate: true,
    highlight: 'Private · In development',
    role: 'Commercial appraisal workflow engineering with appraiser review.',
    details: [
      'Commercial appraisal reports bring together property facts, market material, comparable properties and narrative analysis. This private tool supports that assembly process and keeps the appraiser responsible for the report’s conclusions.',
      'The reviewed source includes comparable capture and suggestion rules, market libraries, narrative review surfaces, consistency checks and template-backed export. In a synthetic example, an appraiser starts from a subject property, selects comparable records and checks suggested language against the underlying figures.',
      'The useful review moment comes when the narrative and the structured data disagree. The appraiser can inspect the values and source material, revise the narrative, and export the reviewed report using the configured template.',
    ],
    flow: [
      'Property data',
      'Comparables and market sources',
      'Narrative draft',
      'Consistency checks',
      'Appraiser review',
      'Export',
    ],
    architecture: [
      'The report workspace combines structured valuation inputs with selections from comparable and market libraries. Selection rules narrow the set of candidates, and the appraiser decides which records belong in the report.',
      'Narrative assistance operates alongside deterministic consistency checks. Rules inspect details such as table-to-text alignment and dates. Suggestions pass through a review surface before becoming approved text.',
      'The export boundary combines the reviewed report data with a configurable template and branding. Keeping document generation downstream of review gives the appraiser a way to compare the editable workspace with the final deliverable.',
    ],
  },
  {
    slug: 'yeg-neighbourhood-lens',
    title: 'YEG Neighbourhood Lens',
    description:
      'A production-minded Edmonton neighbourhood intelligence app that turns open civic datasets into housing, mobility, parks, permit, service-request and lifestyle signals for comparing where to live.',
    technologies: [
      '.NET Aspire',
      '.NET 10',
      'Angular 22',
      'PostgreSQL',
      'PostGIS',
      'Redis',
      'RabbitMQ',
      'Docker',
      'Open Data',
      'Gemini API',
    ],
    language: 'C#',
    githubUrl: 'https://github.com/sandeepyeg/YEG-neighbourhood-lens',
    liveUrl: 'https://yeglens.sandeepbuilds.com',
    highlight: 'Open data · Civic intelligence product',
    role: 'Independent full-stack product covering data import workers, PostGIS aggregation, resilient API contracts, Angular UX, AI-assisted neighbourhood briefs and production-safe refresh behavior.',
    details: [
      'Edmonton publishes datasets that answer different neighbourhood questions, but each source comes with its own geometry, identifiers and update cadence. YEG Neighbourhood Lens assembles those sources into a consistent comparison experience.',
      'Someone comparing two neighbourhoods can look at mobility, housing and public amenities in one place, then check when the underlying data was refreshed. The frontend uses prepared API responses so each view can work from the same normalized figures.',
      'The repository also contains a Gemini summary generator. The public demo was verified for access. The active model path in that deployment remains unverified.',
    ],
    flow: [
      'Open Data',
      'Worker Imports',
      'PostGIS Store',
      'Metric Aggregation',
      'API Contracts',
      'Angular UI',
    ],
    architecture: [
      'Import workers fetch and normalize datasets before publishing them to PostgreSQL. PostGIS associates points and other spatial features with neighbourhood geometry so the API can expose neighbourhood-level aggregates.',
      'The API serves prepared comparisons and uses Redis for cache-aside reads. Scheduled imports and last-good data handling separate upstream availability from what readers see on the site.',
      'A refresh should make data freshness observable. If a feed fails or yields incomplete rows, the workflow can preserve the prior usable snapshot. The Angular client can keep presenting the last successful results with their source and freshness information.',
    ],
    visualStats: [
      {
        label: 'Neighbourhoods',
        value: '407',
        detail: 'Residential and civic areas aggregated into comparable profiles',
        tone: 'green',
      },
      {
        label: 'Datasets',
        value: '23+',
        detail: 'Assessments, parks, transit, permits, trees, pets and service requests',
        tone: 'blue',
      },
      {
        label: 'Import Safety',
        value: 'Transactional',
        detail: 'Failed refreshes keep last good data instead of publishing nulls',
        tone: 'amber',
      },
      {
        label: 'Verification',
        value: '52 tests',
        detail: 'Unit, integration and data-quality checks covering core behavior',
        tone: 'violet',
      },
    ],
    nextSteps: [
      'Deploy demo at yeglens.sandeepbuilds.com with production environment variables and scheduled worker behavior',
      'Add a public project README with data-source architecture and screenshots',
      'Add map-level comparison views and saved neighbourhood shortlists',
      'Add a lightweight admin screen for import status and source health',
    ],
  },
  {
    slug: 'worklog',
    title: 'Worklog',
    description:
      'A self-hosted TypeScript, Next.js and PostgreSQL work journal with a 35-tool MCP server, scoped capture/full access, safe retries and token revocation.',
    technologies: ['TypeScript', 'Next.js', 'PostgreSQL', 'MCP', 'Docker', 'Telegram', 'Gemini'],
    language: 'TypeScript',
    githubUrl: 'https://github.com/sandeepyeg/worklog-public',
    highlight: 'Open source · MIT · MCP work journal',
    role: 'Independent full-stack build of a self-hosted work journal and MCP server, with protocol tests against disposable PostgreSQL databases.',
    details: [
      'Worklog is a self-hosted, single-user work journal built with TypeScript, Next.js and PostgreSQL. Entries can be captured from the web app, Telegram or an MCP client, then searched, edited and exported as Markdown; optional Gemini drafting keeps AI output separate from the original notes.',
      'The MCP server exposes 35 typed tools for full-access connections, while add-only credentials expose only the capture tool (add_entry). Capture uses stable request IDs so retries return the original receipt without duplicating entries, conflicting payloads are rejected and later user edits are preserved.',
      'Connections are scoped per device. Tokens contain 256 random bits, only their SHA-256 hashes are stored, the owner allowlist is checked on each request, and revocation blocks existing clients immediately. Per-token quotas and request limits bound usage.',
      'Verification uses the official MCP stdio and Streamable HTTP clients against disposable PostgreSQL databases, covering discovery, persistence, scopes, safe retries, token hashing, ownership and immediate revocation. Worklog is a personal journal with no public login or shared demo.',
    ],
    flow: [
      'Capture note',
      'Scoped token',
      'MCP client',
      'Idempotent save',
      'PostgreSQL journal',
      'Search, report, export',
    ],
    architecture: [
      'A Next.js App Router web app and a worker process share a PostgreSQL database through Drizzle ORM. The worker hosts optional Telegram capture and scheduled jobs, while the web app provides browsing, search, reports and connection management.',
      'The MCP server uses the official SDK over stdio and Streamable HTTP at /api/mcp. Each request authenticates a bearer token, rechecks the owner allowlist, applies per-token quotas and enforces either capture-only or full access before calling the shared journal services.',
      'Capture writes are idempotent by request ID and reject conflicting payloads. The HTTP endpoint accepts bearer tokens only, rejects browser session cookies, foreign origins, unexpected hosts and oversized bodies, and returns JSON responses without redirecting clients to the login page.',
    ],
  },
  {
    slug: 'saas-factory',
    title: 'CorePlatform',
    description:
      'A private .NET 10 multi-tenant SaaS control plane with implemented shared foundations for provisioning, entitlements, billing, usage metering and partner commissions.',
    technologies: ['.NET 10', 'PostgreSQL', 'Redis', 'Stripe', 'Next.js', 'React Native'],
    language: 'C#',
    isPrivate: true,
    highlight: 'Private · Implemented SaaS foundations',
    role: 'Platform engineering across shared SaaS subsystems and a specification-driven implementation workflow.',
    details: [
      'CorePlatform is a private modular-monolith control plane for running multiple tenant-facing applications on shared foundations. Implemented backend subsystems include a leased tenant-provisioning saga with compensation, hierarchical entitlements with cache invalidation, billing work items and invoices, usage metering, partner commissions, Stripe payment handling and a transactional outbox.',
      'The engineering workflow is specification-driven: requirements, architecture rules and golden references are stored with the code, and planner, implementer and reviewer agent roles work under explicit scope and escalation rules. Backend regression tests and architecture guards cover the shared foundations.',
      'The foundations are implemented and covered by active tests, while production hardening continues. Dedicated per-tenant databases are not an enabled operational mode yet; tenant data currently uses the shared database path.',
    ],
    flow: [
      'Tenant request',
      'Provisioning saga',
      'Entitlements',
      'Usage metering',
      'Billing and payments',
      'Outbox events',
    ],
    architecture: [
      'A .NET 10 API and background workers run against PostgreSQL and Redis. The backend is organised as a modular monolith with domain, application and infrastructure boundaries, plus shared modules for identity, catalog, billing and usage.',
      'Tenant provisioning runs as an idempotent, leased saga with compensation on failure. Entitlements resolve through location, tenant, group, partner and plan precedence with Redis caching and invalidation, while billing work items, usage aggregation and outbox events are processed by leased workers.',
      'Development starts from written specifications and repository rules. Agent roles have explicit contracts for planning, implementation and review, and backend regression tests plus architecture guards check the shared boundaries. Production hardening remains active.',
    ],
  },
  {
    slug: 'lite-queue-net',
    title: 'LiteQueue.NET',
    description:
      'A lightweight, Redis-powered message queue system built with .NET 8 Web API. Supports queue creation, delayed messages, retries, dead-letter queues, pub/sub and scheduled jobs using clean architecture and background services. Designed as a self-hosted SQS alternative.',
    technologies: ['.NET 8', 'Redis', 'Docker', 'REST API'],
    language: 'C#',
    githubUrl: 'https://github.com/sandeepyeg/LiteQueue.NET',
    highlight: 'Open source · Self-hosted SQS alternative',
    role: 'Backend infrastructure project exploring queue semantics, worker processing, retries, delayed messages, and dead-letter handling in .NET.',
    details: [
      'LiteQueue.NET is a self-hosted .NET and Redis queue built to explore the lifecycle of asynchronous work. It gives producers an HTTP interface while delayed messages, retry decisions and failed work can be handled separately.',
      'Consider a message whose downstream call is temporarily unavailable. The retry path needs to preserve attempt information and defer the next attempt. When the retry policy is exhausted, the dead-letter path gives the operator a record to investigate.',
      'The queue is a useful test bed for questions that show up in larger message-driven systems. A consumer that can be invoked more than once needs a stable way to recognize work it already completed.',
    ],
    flow: ['Producer API', 'Queue Store', 'Redis', 'Worker', 'Retry Policy', 'Dead Letter'],
    architecture: [
      'The .NET Web API is the entry point for queue and message operations. Redis backs queue state and message movement, and background workers handle scheduled and delayed work.',
      'Retries and dead-letter handling give failures explicit destinations. Attempt metadata belongs with the message lifecycle so delayed work and terminal failures can be understood from the same record.',
      'Redis makes the system simple to run locally. Durability across interruptions depends on deployment configuration, and a production evaluation would exercise worker restarts, queue recovery and duplicate delivery.',
    ],
    nextSteps: [
      'Add a small dashboard for queue depth, failed messages, and worker status',
      'Document message lifecycle with examples and diagrams',
      'Add integration tests for retry and dead-letter behavior',
    ],
  },
  {
    slug: 'members-platform',
    title: 'Members Management Platform',
    description:
      'A public full-stack members management application with an ASP.NET Core API and Angular SPA. Covers JWT authentication, protected routes, member profiles, role permissions, search/filtering and CRUD workflows with clean frontend/backend boundaries.',
    technologies: ['.NET 8', 'Angular', 'TypeScript', 'EF Core', 'SQLite'],
    language: 'TypeScript',
    githubUrl: 'https://github.com/sandeepyeg/members-app',
    sourceLinks: [
      { label: 'Frontend', url: 'https://github.com/sandeepyeg/members-app' },
      { label: 'Backend API', url: 'https://github.com/sandeepyeg/members-backend' },
    ],
    highlight: 'Public · Full-stack API + SPA',
    role: 'Full-stack admin platform demonstrating authenticated Angular workflows, ASP.NET Core API contracts, role/permission policies, EF Core persistence and practical UI state handling.',
    details: [
      'This project pairs an Angular interface with an ASP.NET Core API for managing member records. People can sign in, search and filter records, and use protected screens for member operations.',
      'The frontend carries the interaction state for forms, navigation and filters. A rejected update needs a useful error in the UI while the API remains responsible for the validation and permission decision.',
      'The public frontend and backend repositories make the contract visible from both sides. A reviewer can follow a protected request and see where a form value becomes an API input and a stored member record.',
    ],
    flow: ['User', 'Angular SPA', 'Auth Guard', '.NET API', 'Member Service', 'SQLite / EF'],
    architecture: [
      'Angular owns client routing and form state. A JWT is sent with protected requests, and ASP.NET Core validates it and applies access checks to API operations.',
      'The API mediates member queries and updates through EF Core and SQLite. Search parameters and member-edit payloads use different contracts because they solve different problems.',
      'Client route guards and server authorization serve separate parts of the interaction. Useful regression cases include a direct request without a token, an allowed search, a disallowed role and invalid update fields.',
    ],
    nextSteps: [
      'Add screenshots and a guided demo walkthrough',
      'Expand API tests around authorization, validation and member workflows',
      'Add Docker Compose for running the Angular app and API together',
    ],
  },
  {
    slug: 'telegram-budget-assistant',
    title: 'Telegram Budget Assistant',
    description:
      'An AI-powered Telegram finance assistant that categorises transactions, tracks spending patterns and surfaces budget insights through a conversational interface. Built with Python using deterministic finance logic plus LLM-assisted interpretation.',
    technologies: ['Python', 'Telegram Bot API', 'LLM APIs', 'Finance Workflows'],
    language: 'Python',
    githubUrl: 'https://github.com/sandeepyeg/telegram-budget-assistant',
    highlight: 'Public · AI finance assistant',
    role: 'AI application concept combining transaction normalization, Telegram bot interactions, categorization, budget rules, and conversational financial insights.',
    details: [
      'The Telegram Budget Assistant explores how a conversational interface can help people make sense of transaction records. Merchant descriptions can be ambiguous even when amounts and dates are precise.',
      'In a representative interaction, a user asks what changed in a monthly spending category. The application can calculate totals from transactions, then pass a limited summary to the language layer for explanation.',
      'The design keeps diagnosis of an uncertain category easy to review. A user correction should update the category used by later summaries without altering the original transaction amount or description.',
    ],
    flow: ['Transactions', 'Normalizer', 'Categorizer', 'Budget Rules', 'LLM API', 'Insights Chat'],
    architecture: [
      'The Telegram bot is the interface boundary. The transaction processing path normalizes records and prepares category and budget data for requests from the conversation layer.',
      'Budget arithmetic and grouping are deterministic. The language model supports interpretation and explanation using prepared data, with ambiguous classifications available for review in the design.',
      'A useful next reliability check is to run the same fixture through category correction, monthly aggregation and conversational explanation. Each layer should agree on the resulting totals and scope.',
    ],
    nextSteps: [
      'Add sample anonymized transaction dataset for demo mode',
      'Show source-grounded answers with transaction references',
      'Add privacy notes and logging safeguards to the README',
    ],
  },
  {
    slug: 'aspire-angular-clean-template',
    title: 'Aspire Angular Clean Template',
    description:
      'A reusable .NET Aspire and Angular starter template with Clean Architecture boundaries, PostgreSQL orchestration, Identity scaffolding, Serilog, OpenTelemetry and layered test projects.',
    technologies: ['.NET Aspire', 'Angular', 'PostgreSQL', 'OpenTelemetry', 'Serilog'],
    language: 'C#',
    githubUrl: 'https://github.com/sandeepyeg/aspire-angular-clean-template',
    highlight: 'Public · Starter template',
    role: 'Full-stack starter template designed to give new projects a production-minded foundation instead of an empty repo.',
    details: [
      'This template is a starting point for .NET and Angular projects that need a repeatable local environment. It brings together the API, Angular frontend, database orchestration, identity scaffolding and test projects.',
      'The common development loop is to start the application stack, run a request through the frontend and inspect the result across the API and database. OpenTelemetry and Serilog make that path easier to follow while services are still small.',
      'Template value depends on the contracts surviving reuse. A second application should be able to change its domain model without recreating its local service wiring or mixing application rules into the infrastructure layer.',
    ],
    flow: ['Developer', 'AppHost', 'Web API', 'Angular UI', 'PostgreSQL', 'Telemetry'],
    architecture: [
      '.NET Aspire assembles the local app graph and coordinates dependencies such as the API and PostgreSQL. The Angular frontend consumes the API through the same contract used by normal clients.',
      'Clean Architecture boundaries separate domain and application code from persistence and host configuration. Identity scaffolding supplies a starting point for authentication that the consuming application can adapt.',
      'Telemetry and layered tests support different levels of investigation. Unit tests can cover application logic, while API or integration tests can cover serialization, service registration and database behavior.',
    ],
    nextSteps: [
      'Add a guided template usage checklist for renaming and first-product setup',
      'Add screenshots or a short walkthrough of the Aspire dashboard and Angular app',
      'Add GitHub Actions workflow examples for build, lint and test checks',
    ],
  },
  {
    slug: 'delivercheck-platform',
    title: 'DeliverCheck Platform',
    description:
      'A delivery workflow platform template focused on driver-facing flows, operational status tracking and production-minded TypeScript application structure.',
    technologies: ['TypeScript', 'Workflow UI', 'Operations', 'Delivery Platform'],
    language: 'TypeScript',
    githubUrl: 'https://github.com/sandeepyeg/delivercheck-platform',
    highlight: 'Public · Delivery workflow',
    role: 'Workflow application concept for delivery operations, driver-facing status updates and business process visibility.',
    details: [
      'DeliverCheck is a TypeScript workflow template for driver-facing delivery activity and operations visibility. The template focuses on the sequence of actions a driver or operator needs across a delivery.',
      'An example is a driver reaching a stop and recording an exception. The driver needs one clear next action, while operations needs to understand the stop’s latest state and why it changed.',
      'The existing template explores interfaces and workflow structure. Durable delivery records, server-enforced transitions and role separation are future integration work.',
    ],
    flow: [
      'Driver',
      'Mobile Flow',
      'Status Update',
      'Operations View',
      'Delivery Record',
      'Customer Proof',
    ],
    architecture: [
      'The template organizes driver screens and operational views around delivery state. Shared TypeScript structures help those screens speak the same language about active, completed and exceptional work.',
      'A future API would validate allowed transitions and record actor, timestamp and reason for each change. That record would support a delivery timeline for operations and safe retries from a driver device.',
      'If offline updates are added, stable operation IDs and server conflict rules would be useful. Validation scenarios should cover duplicate submissions, stale state and exceptions that need human follow-up.',
    ],
    nextSteps: [
      'Add API-backed delivery records and seeded demo data',
      'Add status-transition rules and validation tests',
      'Add screenshots or a demo flow for driver and operations views',
    ],
  },
  {
    slug: 'jules-supervisor',
    title: 'Agent Supervisor',
    description:
      'Self-hosted coding-agent workflow with pinned Claude Code, Codex and OpenCode runners, verifier-owned behavior checks, task-aware memory and human-approved draft PR publication.',
    technologies: [
      'Node.js',
      'Vue 3',
      'TypeScript',
      'Express',
      'MySQL 8',
      'Claude Code / Codex / OpenCode',
      'OpenAPI',
      'GitHub API',
    ],
    language: 'TypeScript',
    githubUrl: 'https://github.com/sandeepyeg/jules-supervisor',
    liveUrl: 'https://supervisor.sandeepbuilds.com',
    highlight: 'Public source · AI coding-agent harness',
    role: 'Independent engineering project for verifier-first coding-agent orchestration.',
    details: [
      'Agent Supervisor is a self-hosted operator workspace that turns scoped task contracts into durable runs on pinned Claude Code, Codex or OpenCode CLIs. It includes epic and dependency planning, task review, project settings and repository memory. The public demo at supervisor.sandeepbuilds.com is a static, browser-only synthetic walkthrough, not live execution evidence.',
      'Independent verification runs command checks, OpenAPI fixture validation and a verifier-owned runtime behavior check that calls the real application export, asserts expected behavior and compares actual output with fixtures. Check evidence is bound to both the candidate patch digest and the exact trusted check-definition digest, so stale evidence can never satisfy review or publication.',
      'The verified workflow blocks a failed candidate, accepts a corrected rerun with fresh verification, requires explicit human approval for the exact candidate revision and publishes one draft pull request; there is no automatic merge. Automated tests exercise this flow, while provider-backed runs are recorded separately from the synthetic public demo.',
      'Scope rules enforce approved paths, required mustChange deliverables and mustLeaveAlone paths against the final diff. Concrete code failures can receive bounded auto-repair with failed-check context, while candidate-integrity failures route to Supervisor diagnostics first.',
    ],
    flow: [
      'Scoped task contract',
      'Pinned runner checkout',
      'Independent verification',
      'Review gate',
      'Human approval',
      'Draft PR',
    ],
    architecture: [
      'A Vue operator workspace sits over an Express API and MySQL 8. The run engine queues durable work for a worker loop; each runner executes in a disposable checkout with a sanitized environment behind an outer sandbox or container boundary. Prompts wrap issue bodies, repository snapshots and memory as untrusted data.',
      'The verifier enforces scope and required deliverables, then runs command, OpenAPI and runtime behavior checks. Review gates bind evidence to candidate and check-definition digests; changing the candidate or a check definition invalidates prior evidence and requires fresh verification.',
      'Cost controls support per-run and per-task ceilings, record token usage separately from USD cost, and fail closed when a configured budget cannot be enforced because cost is unknown. A deterministic harness and opt-in live benchmark cover clear, ambiguous, deliberately incorrect and recovery tasks, including timeout cancellation and verifier-negative grading.',
    ],
  },
  {
    slug: 'sandeep-builds-portfolio',
    title: 'Sandeep Builds Portfolio',
    description:
      'The public site itself is an Angular publishing project with prerendered HTML, interactive case studies, and a repeatable browser-test workflow.',
    technologies: ['Angular', 'TypeScript', 'GSAP', 'Playwright', 'Nginx', 'Cloudflare'],
    language: 'TypeScript',
    githubUrl: 'https://github.com/sandeepyeg/sandeep-builds-portfolio',
    highlight: 'Public source · Web delivery',
    role: 'Design, implementation, and delivery of the public portfolio.',
    details: [
      'The site has to do two jobs: deliver readable content to a visitor or crawler immediately and progressively add interactions such as project readers, navigation and motion.',
      'Project and article data lives separately from the templates. A content edit reuses the same reading layout and comes through the same production build as a component change.',
      'A release can be checked locally against the built output before the browser assets are served publicly. Live checks then verify the real download, Cloudflare email behavior and interactive controls.',
    ],
    flow: [
      'Typed content',
      'Angular prerender',
      'Static assets',
      'Nginx origin',
      'Cloudflare edge',
      'Browser hydration',
    ],
    architecture: [
      'Angular prerenders the home page and payments case study to HTML. The browser hydrates the static content to add navigation, detail dialogs and other interactive behavior.',
      'Static assets are served by Nginx on the origin with Cloudflare in front. Asset URLs generated by the build let the HTML load the correct bundles for a release.',
      'The test workflow covers content contracts, structured metadata, keyboard navigation, accessible reading surfaces, and desktop and mobile browser behavior.',
    ],
  },
];

const PERSONAL_PROJECT_PRIORITY: readonly string[] = [
  'yeg-neighbourhood-lens',
  'jules-supervisor',
  'casewing',
  'express-appraisals-ai',
  'saas-factory',
  'worklog',
  'lite-queue-net',
  'members-platform',
  'aspire-angular-clean-template',
  'telegram-budget-assistant',
  'delivercheck-platform',
  'sandeep-builds-portfolio',
];

export const PERSONAL_PROJECTS: readonly PersonalProject[] = PERSONAL_PROJECT_PRIORITY.map(
  (slug) => {
    const project = PERSONAL_PROJECTS_SOURCE.find((item) => item.slug === slug);

    if (!project) {
      throw new Error(`Missing personal project data for ${slug}`);
    }

    return project;
  },
);

export const FREELANCE_HEADING = 'Freelance & Client Work';
export const FREELANCE_INTRO =
  'Web design and development for small businesses and professional services — delivering fast, modern and SEO-friendly websites alongside custom internal tools and admin dashboards.';

export const FREELANCE_PROJECTS: readonly FreelanceProject[] = [
  {
    slug: 'saffron-chefs',
    client: 'Saffron Indian Cuisine',
    industry: 'Food & Hospitality',
    url: 'https://saffronchefs.ca',
    description:
      "Full marketing website for one of Edmonton's top-rated Indian restaurants. Features an interactive menu modal, reservation call-to-action, social integrations, and a responsive layout optimised for mobile dining discovery.",
    deliverables: [
      'Responsive website',
      'Menu modal',
      'SEO optimisation',
      'Social media integration',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    highlight: 'Top-rated Edmonton Indian restaurant',
  },
  {
    slug: 'express-appraisals',
    client: 'Express Appraisals',
    industry: 'Real Estate & Appraisal',
    url: 'https://expressappraisals.ca',
    description:
      'Professional website for a certified real estate appraisal firm offering commercial and residential valuation services. Built with a clean service-page architecture, contact forms and a conversion-focused layout targeting property owners and legal professionals.',
    deliverables: ['Multi-page website', 'Service pages', 'Contact forms', 'Mobile responsive'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    highlight: 'Commercial & residential appraisals',
  },
  {
    slug: 'canada-wide-appraisals',
    client: 'Canada Wide Appraisals',
    industry: 'Real Estate & Appraisal',
    url: 'https://canadawideappraisals.com',
    description:
      'Marketing website for a property valuation firm with over 15 years of expertise serving Alberta and Ontario. Includes full OG/meta SEO setup, structured service sections, and a trust-building design targeting mortgage lenders and legal clients.',
    deliverables: [
      'Full website',
      'SEO & meta setup',
      'Service architecture',
      'Performance tuning',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    highlight: '15+ years of appraisal expertise',
  },
  {
    slug: 'smart-accounting',
    client: 'Smart Accounting & Tax Consultancy',
    industry: 'Finance & Accounting',
    url: 'https://www.smartaccounting.org/ui/index.php',
    description:
      'Full-featured accounting and tax consultancy website for an Edmonton-based firm. Includes animated UI with Slick carousels, service showcases for tax filing, bookkeeping and advisory, and a PHP-backed backend for dynamic content management.',
    deliverables: ['Animated marketing site', 'PHP backend', 'Service pages', 'CMS integration'],
    technologies: ['PHP', 'HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    highlight: 'Edmonton tax & accounting firm',
  },
  {
    slug: 'legacy-custom-home',
    client: 'Legacy Custom Homes',
    industry: 'Construction & Real Estate',
    url: 'https://www.legacycustomhome.ca',
    description:
      'Showcase website for a luxury custom home builder based in Edmonton, Alberta. Features a full-screen image gallery, project portfolio carousel, animated page transitions and a responsive layout designed to attract high-intent homebuying clients.',
    deliverables: ['Portfolio website', 'Image gallery', 'Project carousel', 'Responsive design'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Slick Carousel'],
    highlight: 'Edmonton luxury home builder',
  },
  {
    slug: 'river-city-grading',
    client: 'River City Grading',
    industry: 'Landscape Construction',
    url: 'https://rivercitygrading.ca/',
    description:
      'Modern website for an Edmonton landscape construction company serving residential, commercial and multifamily projects across Alberta. Highlights grading, site surveying, sod and planting, retaining walls, irrigation, lighting and sustainable outdoor construction services.',
    deliverables: [
      'Service website',
      'Quote call-to-action',
      'Project-focused content',
      'Mobile responsive',
    ],
    technologies: ['WordPress', 'HTML', 'CSS', 'JavaScript'],
    highlight: '15+ years serving Alberta',
  },
  {
    slug: 'total-delivery-solution',
    client: 'Total Delivery Solution',
    industry: 'Transportation & Logistics',
    url: 'https://totaldeliverysolution.ca/',
    description:
      'Business website for an Alberta transportation provider offering skid delivery, dock-to-dock shipments, moving services, hotshot and long-haul delivery, junk removal, and appliance delivery with installation. Built around service discovery and quote conversion.',
    deliverables: [
      'Marketing website',
      'Service sections',
      'Quote call-to-action',
      'Responsive layout',
    ],
    technologies: ['WordPress', 'HTML', 'CSS', 'JavaScript'],
    highlight: 'Alberta delivery & trucking services',
  },
  {
    slug: 'internal-tools',
    client: 'Various Clients',
    industry: 'Internal Tools & Automation',
    url: '',
    description:
      'Custom internal web applications, admin dashboards, and automation tools built for small and medium businesses — including inventory managers, booking systems, client portals and data export tools tailored to specific business workflows.',
    deliverables: ['Admin dashboards', 'Booking systems', 'Client portals', 'Automation scripts'],
    technologies: ['Angular', '.NET', 'PHP', 'PostgreSQL', 'Python'],
    highlight: 'Custom apps & internal tooling',
  },
];

export const BLOG_HEADING = 'Technology Blog';
export const BLOG_INTRO =
  'Practical writing topics shaped by production API work, Angular applications, background workers, AWS messaging, retries, callback systems, testing and troubleshooting.';

export const BLOG_TOPICS: readonly BlogTopic[] = [
  {
    slug: 'designing-reliable-ai-software-harnesses',
    title: 'Designing Reliable AI Software Harnesses',
    category: 'AI Engineering',
    summary:
      'How to specify agent tasks, constrain tool access, test failure paths, and decide when a developer needs to review the result.',
    points: ['Task specifications', 'Tool boundaries', 'Evaluations', 'Human review'],
    details: [
      'A harness surrounds model calls with execution state, tool permissions, validation, and review. Start the task with a specification that names allowed inputs, the expected output schema, acceptance criteria, and conditions that require escalation.',
      'Give the agent typed tools with narrow permissions. Validate arguments at the tool boundary, keep credentials out of model context, and log actions with a task identifier. Treat repository text and tool output as external data.',
      'Separate model judgment from policy enforcement. In Agent Supervisor, tasks follow explicit contracts, uncertain changes stay behind human review, and draft pull requests require approval for an exact candidate digest.',
      'Build evaluations around observable outcomes. Replay synthetic cases for invalid outputs, blocked dependencies, duplicate events, and attempts to make changes outside the task scope. Measure whether the harness uses the right tool, asks for review when needed, and produces a trace a developer can explain.',
      'Close the workflow with a reviewable handoff containing the task specification, the changes, checks that actually ran, and open questions. Require approval at the point where an action becomes hard to reverse.',
    ],
    takeaway:
      'A reliable harness makes the model’s work inspectable and gives deterministic controls and human reviewers authority over consequential actions.',
  },
  {
    slug: 'rag-access-controls-and-citations',
    title: 'Designing Tenant-Safe RAG with Verifiable Citations',
    category: 'AI Architecture',
    summary:
      'A document assistant needs a clear answer to two questions: which records may it read, and where did each claim come from?',
    points: ['Tenant permissions', 'Citation validation', 'Index lifecycle', 'Isolation tests'],
    details: [
      'Start with the source system. A document has an owner, a tenant, a case and an access policy. Keep those identifiers attached to the extracted text, chunk records and citations so later services can trace each artifact to the original.',
      'At query time, derive scope from the authenticated caller. Pass that scope into retrieval and limit the search to permitted records. Applying permissions before context is assembled keeps an unauthorized passage away from the model and the response.',
      'Store stable chunk and source-version identifiers. Ask the model for a structured response with claim and citation fields, then validate each cited identifier against what retrieval actually returned. When the evidence is sparse or conflicting, give the caller an explicit insufficient-evidence outcome.',
      'Plan for deletion and access changes. A document that is removed, replaced or moved to another case needs a predictable cleanup or reindexing path. Permission checks should remain effective while derived indexes catch up.',
      'Use synthetic evaluation cases with similar document titles in separate tenants and a user whose access changes mid-workflow. Check both response text and returned citations, because even an uncited passage can influence the answer.',
    ],
    takeaway:
      'Build authorization into retrieval and make source verification part of the response contract.',
  },
  {
    slug: 'testing-coding-agents-with-replay',
    title: 'Evaluating Coding Agents with Replayable Scenarios',
    category: 'AI Evaluation',
    summary:
      'Record the decisions around a coding agent so changes to models, prompts or policy can be evaluated against the same workflow.',
    points: ['Trace fixtures', 'Rule-based checks', 'Human escalation', 'Regression testing'],
    details: [
      'Record a normalized event sequence for each scenario: the task specification, repository metadata, actions requested by the agent, tool responses and final review decision. Use sanitized fixtures so replays are safe to share and easy to inspect.',
      'Give each scenario a concrete expected outcome. A missing prerequisite should leave the task queued. An ambiguous instruction should result in a question. A request outside the permitted branch policy should be blocked and visible in the trace.',
      'Separate checks for deterministic policy from checks for language quality. Branch targeting and tool permissions are exact assertions. A reviewer rubric can score whether a summary cites the evidence it used and whether an escalation gives a developer enough context to decide.',
      'A useful fixture makes failure actionable. Preserve the first event where a candidate run diverged from its expected outcome. If the model routes to a different tool but still meets policy, compare the quality and cost of the alternative before calling it a regression.',
      'Maintain scenarios for dependency failures, duplicate messages, malformed tool outputs and ambiguous review decisions. Run a small representative set in CI and use a broader set when changing prompts, tools or model versions.',
    ],
    takeaway:
      'Evaluate the system around the model using observable outcomes and a reviewer-readable trace.',
  },
  {
    slug: 'last-good-data-for-civic-pipelines',
    title: 'Keeping Civic Dashboards Useful When Data Feeds Fail',
    category: 'Data Engineering',
    summary:
      'Use validated snapshots and freshness metadata to keep a neighbourhood comparison useful through partial imports and upstream outages.',
    points: ['Staged imports', 'Validation', 'Snapshot publishing', 'Freshness metadata'],
    details: [
      'An open-data feed might deliver a successful response with missing columns, empty pages or stale content. A trustworthy pipeline needs validation rules for the result as well as checks for HTTP or parsing errors.',
      'Stage incoming rows while they are normalized. Check required fields, source identifiers, geometry validity and plausible coverage before the refresh is eligible to publish. A large coverage drop can be recorded for review instead of silently becoming the new baseline.',
      'Publish the snapshot and its metadata together so readers see a consistent generation of the dataset. If a refresh fails validation, continue serving the last usable version and record the failed attempt separately.',
      'Expose the source and successful refresh time in the API. The interface can explain that a result is older than usual. Distinguish a measured zero, an unavailable feed and a characteristic the source does not cover.',
      'Keep cache invalidation tied to a successful publish. Test a failed import, a retry and a complete refresh with the same fixtures so the dashboard moves from old to new data only after the new snapshot is ready.',
    ],
    takeaway:
      'Treat publication as a separate step from ingestion, and give readers enough freshness information to interpret a result.',
  },
  {
    slug: 'reliable-callback-webhook-workflows',
    title: 'How I Design Reliable Callback and Webhook Workflows',
    category: 'Distributed Systems',
    summary:
      'Callbacks look simple until the receiver is slow, unavailable, duplicated or misconfigured. This topic explains why webhook delivery should be treated as a separate workflow.',
    points: ['Durable queues', 'Idempotency', 'Timeouts', 'Recovery APIs'],
    details: [
      'In my experience, callbacks and webhooks become serious engineering work as soon as they leave the happy path. The idea sounds simple: finish an operation, send an HTTP request, and notify another system. In production, the receiver may be slow, offline, misconfigured, returning temporary errors, or accepting the request while the response gets lost somewhere in the network.',
      'That is why I prefer treating callback delivery as a separate distributed workflow instead of a small HTTP call at the end of a transaction. The original API request should not stay open while waiting for another system to respond, especially when the main operation has already reached a completed or final state.',
      'A durable queue is the first important boundary. By placing callback work into SQS, the API can return a response while a background worker handles delivery independently. This protects the transaction workflow from client endpoint outages, deployments, traffic spikes, and temporary downstream failures.',
      'The worker still needs careful behaviour. It should use request timeouts, retry temporary failures, add progressive delays with jitter, and avoid retrying errors that are clearly permanent. Invalid URLs, rejected requests, and authentication problems usually need investigation more than repeated attempts.',
      'Duplicate delivery also has to be expected. Message systems commonly provide at-least-once delivery, which means the same callback work may be processed more than once. Stable identifiers, idempotent client behaviour, and clear attempt logging make this easier to reason about.',
      'Another lesson I value is payload design. Internal transaction objects should not be sent directly to clients. A callback should use an approved public model that excludes sensitive payment values, internal identifiers, provider-specific details, and anything the client does not need.',
      'Callbacks should also not be the only recovery path. A transaction-status API gives clients a safe way to retrieve the final result if a webhook is missed, delayed, or blocked by their own infrastructure.',
      'The best callback systems are observable. Logs should show when the callback was queued, which transaction or workflow produced it, how many attempts happened, what endpoint was called, what response came back, and why processing failed, without exposing sensitive data.',
    ],
    takeaway:
      'Reliability comes from queueing, idempotency, safe payload design, observability and recovery paths, not from adding retries alone.',
  },
  {
    slug: 'production-troubleshooting-distributed-systems',
    title: 'What Production Troubleshooting Taught Me About Distributed Systems',
    category: 'Production Support',
    summary:
      'Production issues are often hidden across APIs, queues, workers, persistence, provider responses and client endpoints.',
    points: ['Correlation IDs', 'Structured logs', 'Workflow tracing', 'Evidence-first debugging'],
    details: [
      'Production troubleshooting taught me that distributed-system failures rarely stay in one obvious place. A user might report that a payment failed, but the real issue could be request validation, identifier mapping, provider communication, persistence, queue processing, callback delivery, or the client endpoint.',
      'The visible error is often not the original error. A callback failure does not automatically mean the transaction failed. A frontend error does not always mean the API is broken. A missing record might come from a mapping issue instead of a database issue.',
      'When a workflow crosses several components, correlation identifiers become extremely valuable. A stable transaction, request, shopping-cart, or workflow identifier allows engineers to follow the same operation across logs, queues, database records, workers, and external calls.',
      'Structured logs are much more useful than random text messages. Logs should include fields such as operation name, transaction identifier, client identifier, status, attempt count, duration, HTTP result, and worker context. Those fields make searching and comparing events much easier.',
      'Good logs should also explain decisions. A log that only says processing failed is weak. A useful log explains whether the failure came from validation, missing data, timeout, provider response, duplicate detection, mapping, or callback delivery.',
      'Eventual consistency is another important part of troubleshooting. A client may check a status before asynchronous work has finished. Systems need clear states such as pending, processing, completed, failed, or retrying so people do not misread normal delay as failure.',
      'I have learned to reproduce the exact path when possible: same input shape, same environment, same configuration, same sequence, and same downstream assumptions. Guessing is tempting, but connected evidence is better.',
      'Production support changes how I build new features. I now think earlier about traceability, null data, duplicate requests, retries, timeouts, and recovery paths because I know how painful those gaps become later.',
    ],
    takeaway:
      'Good troubleshooting is not guessing which service failed. It is proving where the workflow changed from the expected path.',
  },
  {
    slug: 'correct-retry-logic',
    title: 'Retry Logic Is Easy. Correct Retry Logic Is Not',
    category: 'Reliability',
    summary:
      'A retry loop is simple to write, but careless retries can duplicate work, overload dependencies and hide permanent failures.',
    points: ['Transient vs permanent failures', 'Backoff', 'Jitter', 'Message visibility'],
    details: [
      'Retry logic is one of those engineering topics that looks easy until real state is involved. Writing a loop around an operation is simple. Deciding whether that operation should run again is the difficult part.',
      'The first question I ask is whether the operation is safe to repeat. Read operations are usually safer. Operations that create payments, send messages, update records, or trigger callbacks need more care because a retry can create duplicate effects.',
      'State-changing workflows need protection. That protection might be an idempotency key, duplicate detection, a stable transaction identifier, a provider-side safeguard, or a clear record that an operation has already been attempted.',
      'Not every failure deserves a retry. Network interruptions, timeouts, temporary service unavailability, selected HTTP 5xx responses, and rate limiting may be transient. Invalid request data, failed authorization, unsupported operations, invalid callback URLs, and business-rule rejections are usually permanent until something changes.',
      'Retries should also slow down. Immediate repeated attempts can increase pressure on a dependency that is already struggling. Exponential backoff gives the dependency time to recover, and jitter prevents many workers from retrying at the same instant.',
      'Retry attempts need a limit. If an operation fails repeatedly, it should move into a failed, recoverable, dead-lettered, or reviewable state. Retrying forever usually hides the problem and makes support harder.',
      'Queue workers add another detail: visibility timeout. If a worker receives an SQS message and needs time to process it, the visibility period must be long enough to prevent another worker from picking up the same message while the first attempt is still running.',
      'Every retry should be logged with context: attempt number, reason, delay, operation identifier, and final outcome. Without that, retry systems become noisy black boxes.',
      'Retries are useful, but they cannot fix invalid contracts, broken configuration, missing authorization, consistently slow dependencies, or poor workflow design. They are a reliability tool, not a substitute for correctness.',
    ],
    takeaway:
      'Correct retry logic begins with one question: what happens if this operation runs twice?',
  },
  {
    slug: 'sqs-vs-direct-api-calls',
    title: 'AWS SQS vs Direct API Calls: When Async Processing Wins',
    category: 'Cloud Architecture',
    summary:
      'Direct calls are useful, but queues are better when work can happen after the response and systems need failure isolation.',
    points: ['Decoupling', 'Traffic smoothing', 'Independent scaling', 'Dead-letter handling'],
    details: [
      'Direct API calls are easy to understand and often the right choice. If the caller needs an immediate answer and the result is required to continue, a direct request keeps the workflow simple.',
      'The trade-off is timing dependency. If Service A calls Service B directly, Service A is now affected by Service B’s response time, availability, deployment state, rate limits, and failure behaviour.',
      'SQS becomes useful when the work does not need to finish before the original request returns. Callback delivery is a good example. If a transaction completes successfully, the client’s callback endpoint should not decide whether the transaction API can respond.',
      'A queue decouples the producer from the consumer. The API only needs to publish a valid message. The worker can process it later, retry temporary failures, and scale independently based on queue depth.',
      'Queues also smooth traffic. If a burst of work arrives, the queue absorbs it and workers can process messages at a controlled rate instead of forcing every downstream dependency to handle the spike immediately.',
      'Failure isolation is another reason I like asynchronous processing. A failing callback endpoint, slow integration, or temporary worker issue does not need to block the main API path if the business process allows delayed completion.',
      'SQS is not magic. It introduces at-least-once delivery, which means consumers must expect duplicates. Visibility timeout must match realistic processing time. Dead-letter handling should exist for messages that repeatedly fail.',
      'Async processing also changes the user and support experience. The system needs clear statuses, monitoring, message schema discipline, and logs that explain what happened after the original API returned.',
      'My practical rule is simple: I do not choose SQS because it sounds more advanced. I choose it when durability, decoupling, controlled retries, and independent processing genuinely help the workflow.',
    ],
    takeaway:
      'I choose SQS when the process benefits from durability, controlled retries and independent processing, not just because it is cloud-native.',
  },
  {
    slug: 'ai-coding-agents',
    title: 'AI Coding Agents: Useful Tool or Dangerous Shortcut?',
    category: 'AI Engineering',
    summary:
      'AI agents can speed up implementation, testing and exploration, but they become risky when developers stop reviewing the system.',
    points: ['Codebase exploration', 'Test ideas', 'Diff review', 'Human judgment'],
    details: [
      'AI coding agents are useful, but I do not treat them as a replacement for understanding the system. They are strongest when the developer provides context, boundaries, and review.',
      'I use AI to move faster through tasks that benefit from exploration or repetition: understanding an unfamiliar codebase, creating an implementation plan, generating boilerplate, suggesting test scenarios, comparing approaches, drafting documentation, and reviewing edge cases.',
      'Where AI helps most is momentum. It can search through code, connect scattered context, explain framework behaviour, and produce a first version of something that I can then inspect and improve.',
      'The risk is accepting output too quickly. AI can invent APIs, ignore project conventions, duplicate existing functionality, add unnecessary abstractions, miss security concerns, assume database behaviour, or change more files than the task requires.',
      'I also watch tests carefully. AI can write tests that only confirm its own implementation rather than proving the behaviour users actually need. Good tests should cover meaningful cases, failure paths, and project-specific rules.',
      'My rules are practical: give the agent clear boundaries, ask for a plan before larger changes, make it inspect existing patterns, run tests, and review the final diff like any other code change.',
      'Sensitive work needs extra care. Authentication, payments, data migrations, concurrency, retries, public contracts, and infrastructure changes all require human review because small mistakes can have large consequences.',
      'When AI generates code I do not fully understand, I ask it to explain the assumptions, flow, failure cases, and alternatives. If I still cannot own the change, it should not ship.',
      'AI coding agents are force multipliers. They are dangerous shortcuts only when developers stop thinking and let the tool become the decision-maker.',
    ],
    takeaway:
      'AI coding agents are force multipliers for developers who provide context, recognize mistakes and take responsibility for the final system.',
  },
  {
    slug: 'ai-does-not-replace-architecture',
    title: 'Why AI Does Not Replace Software Architecture',
    category: 'Architecture',
    summary:
      'AI can generate code quickly, but architecture still requires business context, operational ownership and trade-off decisions.',
    points: ['Trade-offs', 'Business rules', 'Operational risk', 'System context'],
    details: [
      'AI can generate controllers, services, models, tests, and infrastructure files quickly. That speed is useful, but it does not answer the larger question: what should the system become?',
      'Architecture depends on business priorities, team skills, operational risk, security boundaries, data ownership, future change, and acceptable complexity. Those decisions cannot be made correctly from syntax alone.',
      'AI optimizes for the prompt it receives. If the prompt is incomplete, the result may look technically reasonable while being wrong for the business, the team, or the operational environment.',
      'Most architecture decisions are trade-offs. Monolith versus microservices, SQL versus NoSQL, direct calls versus messaging, strong consistency versus eventual consistency, reusable abstraction versus straightforward duplication. There is rarely one perfect answer.',
      'Context matters. A design that makes sense for a large platform may be unnecessary for a small business application. A lightweight design that works for a prototype may not be enough for a regulated or payment-related workflow.',
      'Business rules are more important than patterns. Clean Architecture, CQRS, messaging, and domain-driven design are tools. They should support the business, not become the reason the application exists.',
      'Operational ownership is part of architecture. Someone must understand how the system is deployed, how failures are detected, how data is recovered, how schemas evolve, how costs are controlled, and how incidents are investigated.',
      'In my own work, the hard part is rarely just writing the endpoint. The hard part is deciding which operations should be asynchronous, how duplicates are prevented, what belongs in DynamoDB, which fields are safe for callbacks, and how logs allow production tracing.',
      'AI can accelerate implementation, but it cannot own the consequences when data is exposed, payments are duplicated, or deployments fail. Architecture still needs human responsibility.',
    ],
    takeaway:
      'AI can accelerate implementation, but architecture still requires human responsibility and deliberate trade-offs.',
  },
  {
    slug: 'clean-architecture-practical-view',
    title: 'Clean Architecture: Helpful Discipline or Unnecessary Complexity?',
    category: 'Backend Design',
    summary:
      'Clean Architecture can improve maintainability, but too many layers can become ceremony when the project does not need them.',
    points: [
      'Thin controllers',
      'Clear business logic',
      'Earned abstractions',
      'Behaviour-focused tests',
    ],
    details: [
      'Clean Architecture can be a helpful discipline, but I do not believe every project needs the same number of layers, interfaces, repositories, commands, handlers, and mappings.',
      'The goal should be clear responsibility and testable business logic. If the codebase becomes harder to understand because the pattern was applied mechanically, the architecture is not helping.',
      'Clean boundaries are valuable in large applications, long-lived systems, projects with several developers, applications that integrate with external systems, and domains where business rules must remain independent from infrastructure.',
      'Controllers should remain thin. They should handle HTTP concerns such as routing, request binding, response codes, and authorization boundaries, not contain the entire business workflow.',
      'Business logic should have a clear home. Rules scattered across controllers, Angular components, database queries, and background workers become difficult to test and easy to break.',
      'Infrastructure boundaries matter where replacement or isolation is realistic. External providers, messaging systems, persistence, and HTTP clients often benefit from interfaces or adapters because they are operationally different from business rules.',
      'Where Clean Architecture goes wrong is ceremony. Small CRUD applications and early prototypes can become exhausting when every simple operation needs multiple nearly identical models, handlers, interfaces, and mappings.',
      'Abstractions should earn their place. An abstraction is useful when it isolates change, improves testing, reduces meaningful duplication, or represents a real business concept.',
      'I prefer starting with the simplest structure that keeps responsibilities clear. As the system grows, boundaries can become stronger. The diagram should serve the application, not the other way around.',
    ],
    takeaway:
      'Clean Architecture is valuable when it clarifies dependencies and responsibilities; it becomes harmful when the diagram matters more than the application.',
  },
  {
    slug: 'production-ready-portfolio-projects',
    title: 'What Makes a Portfolio Project Feel Production-Ready',
    category: 'Portfolio Engineering',
    summary:
      'A strong portfolio project should show what happens after the happy path: validation, security, testing, deployment, observability and maintainability.',
    points: ['Real problem', 'Validation', 'Tests', 'Deployment docs'],
    details: [
      'A portfolio project does not need millions of users to show production thinking. It needs to show that the developer considered what happens after the happy-path demo.',
      'The project should solve a clear real-world problem. A hiring manager or developer should be able to understand why the application exists, what workflow it supports, and what trade-offs were made.',
      'A thoughtful README matters. It should explain the main components, request flow, data storage, external integrations, important design decisions, setup instructions, environment variables, API overview, test commands, known limitations, and future improvements.',
      'Validation is one of the first production signals I look for. The system should reject invalid input consistently and return useful errors rather than assuming every request is perfect.',
      'Authentication and authorization should be real. Protected features should not rely only on hidden frontend buttons. The backend needs to enforce access rules.',
      'Error handling should cover missing data, service failures, invalid states, and unexpected responses. A production-minded project does not collapse as soon as something outside the happy path happens.',
      'Observability matters even in portfolio work. Important operations should produce useful logs, and those logs should avoid secrets or sensitive data.',
      'Automated tests should cover meaningful behaviour: business rules, edge cases, failure paths, and important workflows. A few basic success-response tests are better than nothing, but they do not prove much by themselves.',
      'For suitable projects, async workflows can demonstrate deeper engineering skill: queues, background workers, retries, idempotency, dead-letter handling, and recovery paths.',
      'Deployment and documentation finish the story. Docker, CI/CD, setup instructions, and honest scope make the project easier to evaluate and more professional.',
      'A production-ready portfolio project is not the one with the most features. It is the one that demonstrates careful decisions and can be understood by someone other than its creator.',
    ],
    takeaway:
      'A production-ready portfolio project is not the one with the most features. It is the one that demonstrates careful decisions and honest scope.',
  },
];
