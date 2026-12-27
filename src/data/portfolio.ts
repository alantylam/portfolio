export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  duration: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  technologies: string[];
  githubUrl?: string;
  visualType: 'ev' | 'chopsteaks';
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  width: number;
  height: number;
  role: string;
  detail: string;
  metrics: string;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ArchitectureSystem {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const PROFILE = {
  name: 'Alan (Tsz) Lam',
  displayName: 'Alan Lam',
  role: 'Full-Stack & Distributed Systems Engineer',
  headline: 'Engineering resilient financial systems with quiet precision.',
  summary:
    'Full-stack Software Developer with 5.5+ years of experience in high-stakes Fintech environments, specializing in Distributed Systems, Event-Driven Architecture, and Data Integrity.',
  location: 'Calgary, AB',
  email: 'alanlam56@gmail.com',
  github: 'https://github.com/alantylam',
  linkedin: 'https://www.linkedin.com/in/alantylam/',
};

export const METRICS = [
  {
    value: '5.5+ yrs',
    label: 'FinTech Engineering',
    detail: 'Morgan Stanley & Shareworks',
  },
  {
    value: 'Zero Loss',
    label: 'Event Integrity',
    detail: 'Idempotent Kafka + DLQ patterns',
  },
  {
    value: '100%',
    label: 'Migration Accuracy',
    detail: 'Zero post-cutover discrepancies',
  },
  {
    value: '2+ wks → days',
    label: 'Delivery Velocity',
    detail: 'Standardized ETL validation pipelines',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'morgan-stanley',
    company: 'Morgan Stanley',
    role: 'Software Developer',
    period: 'April 2022 – Present',
    duration: 'Current',
    location: 'Calgary, AB',
    summary:
      'Architecting event-driven microservices, automated tax compliance pipelines, and enterprise full-stack reporting experiences for share-based compensation.',
    highlights: [
      'Engineered Spring Boot microservices using Java and Apache Kafka to stream high-stakes financial transactions across platforms, implementing idempotent consumer patterns and dead-letter queues to guarantee zero data loss and sub-second status synchronization.',
      'Developed third-party cost basis integration pipelines within Shareworks, establishing automated audit reconciliations that eliminated multi-million-dollar IRS compliance penalty risks across automated tax reporting workflows.',
      'Led Technical Discovery for high-priority Epics, translating complex business requirements into refined user stories and identifying technical risks early to ensure predictable delivery cycles.',
      'Engineered an enterprise full-stack tax reporting portal using React, Java, and SQL, optimizing complex transactional queries and delivering interactive visualization tools for participant share-based compensation.',
      'Conducted peer code reviews and architectural evaluations across pull requests, enforcing clean code standards, robust unit/integration test coverage, and design consistency across the codebase.',
    ],
    technologies: ['Java', 'Spring Boot', 'Apache Kafka', 'React', 'SQL', 'JUnit', 'Mockito'],
  },
  {
    id: 'shareworks-lead',
    company: 'Shareworks by Morgan Stanley',
    role: 'Migration Team Lead',
    period: 'July 2021 – April 2022',
    duration: '10 mos',
    location: 'Calgary, AB',
    summary:
      'Led a technical migration team delivering high-volume corporate equity onboarding with repeatable validation and zero post-cutover discrepancies.',
    highlights: [
      'Led and mentored the migration team executing enterprise data migrations, establishing standardized staging workflows and validation pipelines that boosted delivery speed from 2 weeks+ to a couple of days.',
      'Served as client-facing technical lead to translate complex equity compensation schemas into custom ingestion pipelines, unblocking edge-case bug fixes and accelerating onboarding.',
      'Spearheaded end-to-end data lifecycle management across large-volume client portfolios, architecting ETL audit checkpoints to ensure 100% data accuracy and zero post-cutover financial discrepancies.',
    ],
    technologies: ['Python', 'ETL Pipelines', 'SQL', 'Data Reconciliation', 'Technical Leadership'],
  },
  {
    id: 'shareworks-specialist',
    company: 'Shareworks by Morgan Stanley',
    role: 'Migration Technical Specialist',
    period: 'July 2019 – July 2021',
    duration: '2 yrs',
    location: 'Calgary, AB',
    summary:
      'Owned end-to-end historical financial data transfers, multi-phase ledger reconciliations, and automated Python ETL tooling for enterprise clients.',
    highlights: [
      'Managed end-to-end data migration projects for corporate clients, overseeing the periodic transfer of historical financial data across multiple time ranges leading up to go-live dates.',
      'Conducted automated multi-phase ledger reconciliations between legacy customer platforms and Shareworks, resolving complex transactional anomalies to ensure zero-loss historical parity.',
      'Troubleshot complex data discrepancies, communicating technical limitations to clients and architecting alternative solutions to ensure data compatibility with the platform.',
      'Engineered custom Python ETL and automation scripts to parse, clean, and ingest multi-year compensation records, cutting setup time by weeks and manual validation effort by days.',
    ],
    technologies: ['Python', 'SQL', 'Oracle', 'PostgreSQL', 'Ledger Reconciliation', 'Automation'],
  },
];

export const ARCHITECTURES: ArchitectureSystem[] = [
  {
    id: 'fintech-pipeline',
    title: 'FinTech Event Pipeline',
    shortTitle: 'FinTech Event Pipeline',
    summary:
      'Idempotent, fault-tolerant event streaming architecture designed for high-stakes financial transactions with zero data loss and sub-second synchronization.',
    nodes: [
      {
        id: 'tx-source',
        label: 'Transactions',
        sublabel: 'Core Events',
        x: 30,
        y: 112,
        width: 148,
        height: 76,
        role: 'Upstream Trigger',
        detail:
          'High-value equity compensation and tax-reporting events originating across Shareworks and upstream financial platforms.',
        metrics: 'Strict schema validation',
      },
      {
        id: 'producer',
        label: 'Spring Boot',
        sublabel: 'Java Producer',
        x: 220,
        y: 112,
        width: 152,
        height: 76,
        role: 'Event Publishing Service',
        detail:
          'Transforms transactional records into versioned domain events with deterministic correlation keys for end-to-end traceability.',
        metrics: 'Typed event contracts',
      },
      {
        id: 'kafka',
        label: 'Apache Kafka',
        sublabel: 'Partitioned Bus',
        x: 414,
        y: 112,
        width: 156,
        height: 76,
        role: 'Distributed Streaming Backbone',
        detail:
          'Decouples producers and consumers across platforms with ordered, durable partitions supporting replayability and resilient throughput.',
        metrics: 'Durable log retention',
      },
      {
        id: 'consumer',
        label: 'Idempotent Consumer',
        sublabel: 'Deduplication + DLQ',
        x: 612,
        y: 62,
        width: 174,
        height: 76,
        role: 'Fault-Tolerant Processing',
        detail:
          'Guarantees exactly-once business effects across retries. Unprocessable records route safely to a dead-letter queue for inspection without blocking stream progress.',
        metrics: 'Zero data loss',
      },
      {
        id: 'dlq',
        label: 'Dead-Letter Queue',
        sublabel: 'Alert & Replay',
        x: 612,
        y: 168,
        width: 174,
        height: 68,
        role: 'Safety Net',
        detail:
          'Isolates poison messages and transient anomalies, enabling automated alerting, root-cause diagnostics, and controlled replay.',
        metrics: '100% recoverable',
      },
      {
        id: 'sync',
        label: 'Sync & Audit',
        sublabel: 'IRS Reconciliation',
        x: 828,
        y: 112,
        width: 162,
        height: 76,
        role: 'Reconciliation & Read Model',
        detail:
          'Delivers sub-second status synchronization to downstream portals while automated audit checkpoints eliminate compliance penalty risks.',
        metrics: 'Sub-second sync',
      },
    ],
    edges: [
      { from: 'tx-source', to: 'producer' },
      { from: 'producer', to: 'kafka' },
      { from: 'kafka', to: 'consumer' },
      { from: 'consumer', to: 'dlq', label: 'fallback' },
      { from: 'consumer', to: 'sync' },
      { from: 'dlq', to: 'sync', label: 'replay' },
    ],
  },
  {
    id: 'ev-engine',
    title: 'EV Weather-Adaptive Engine',
    shortTitle: 'EV Adaptive Engine',
    summary:
      'Scheduled telemetry and weather-forecast pipeline that dynamically adapts EV charge limits for extreme cold (-20°C) and hits exact departure targets.',
    nodes: [
      {
        id: 'weather',
        label: 'Weather Forecast',
        sublabel: 'Next-Day Ambient',
        x: 34,
        y: 112,
        width: 162,
        height: 76,
        role: 'External Signal',
        detail:
          'Fetches next-day temperature forecasts daily to anticipate cold-weather range and battery efficiency loss down to -20°C.',
        metrics: 'Daily forecast pull',
      },
      {
        id: 'model',
        label: 'Cold-Loss Model',
        sublabel: 'Adaptive Target',
        x: 244,
        y: 112,
        width: 162,
        height: 76,
        role: 'Decision Engine',
        detail:
          'Computes optimal vehicle charge limit and departure buffer in Python based on expected ambient temperature and charging rate.',
        metrics: 'Calibrated for -20°C',
      },
      {
        id: 'actions',
        label: 'GitHub Actions',
        sublabel: '30m Cron Poller',
        x: 454,
        y: 112,
        width: 162,
        height: 76,
        role: 'Serverless Orchestrator',
        detail:
          'Runs a scheduled workflow every 30 minutes to poll vehicle telemetry, verify charge state, and keep execution zero-infrastructure.',
        metrics: '30-min cadence',
      },
      {
        id: 'tessie',
        label: 'Tessie API',
        sublabel: 'Vehicle Control',
        x: 664,
        y: 112,
        width: 146,
        height: 76,
        role: 'Hardware Gateway',
        detail:
          'Issues secure API handshakes to read battery telemetry and update the charge limit so the vehicle reaches target right at departure time.',
        metrics: 'Target departure sync',
      },
      {
        id: 'discord',
        label: 'Discord Logs',
        sublabel: 'Observability',
        x: 856,
        y: 112,
        width: 136,
        height: 76,
        role: 'Real-Time Monitoring',
        detail:
          'Streams structured execution summaries and status changes to a private Discord channel for instant visibility into every run.',
        metrics: 'Live run telemetry',
      },
    ],
    edges: [
      { from: 'weather', to: 'model' },
      { from: 'model', to: 'actions' },
      { from: 'actions', to: 'tessie' },
      { from: 'tessie', to: 'discord' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ev-smart-charging',
    title: 'EV Smart-Charging & Weather-Adaptive Management',
    subtitle: 'Predictive Telemetry & Automation',
    description:
      'A daily predictive system that adjusts EV charge limits via the Tessie API using next-day weather forecasts to compensate for battery efficiency loss in extreme Calgary winters (-20°C).',
    highlights: [
      'Adjusts daily vehicle charge limits dynamically from next-day temperature forecasts to offset cold-weather efficiency loss.',
      'Polls vehicle telemetry every 30 minutes via scheduled GitHub Actions workflows so charging finishes right at target departure time.',
      'Built with AI-augmented coding to rapidly prototype API handshakes and stream structured execution logs to a private Discord channel.',
    ],
    technologies: ['Python', 'GitHub Actions', 'Tessie API', 'AI Agents', 'Discord Webhooks'],
    visualType: 'ev',
  },
  {
    id: 'chopsteaks',
    title: 'ChopSteaks',
    subtitle: 'AI-Powered Expense & Receipt Splitting',
    description:
      'A full-stack receipt-splitting and shared group expense web app featuring Gemini Vision scanning, exact cent-rounded tax/tip allocation, and minimal settle-up transfers.',
    highlights: [
      'Scans receipt photos with Gemini Vision (including automatic retry fallback on subtotal/total mismatches) or supports manual item assignment.',
      'Computes proportional tax/tip splits, exact cent rounding, and simplified debt transfers in pure TypeScript helpers.',
      'Backed by Firebase Auth, strict owner/member Firestore security rules, and a zero-dependency Cloudflare Worker API with JWT verification.',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Firebase', 'Cloudflare Workers', 'Gemini Vision'],
    githubUrl: 'https://github.com/alantylam/ChopSteaks-WebApp',
    visualType: 'chopsteaks',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages & Core Web',
    description: 'Production foundations across backend services and modern web interfaces.',
    items: [
      'Java',
      'Python',
      'SQL (PostgreSQL, Oracle)',
      'JavaScript (ES6+)',
      'TypeScript',
      'React',
      'HTML5',
      'CSS3',
      'GraphQL',
    ],
  },
  {
    id: 'distributed',
    title: 'Backend & Distributed Systems',
    description: 'Designing fault-tolerant, high-throughput event-driven architectures.',
    items: [
      'Spring Boot',
      'Microservices Architecture',
      'Event-Driven Design',
      'Apache Kafka',
      'RESTful APIs',
      'Message Queues',
      'Idempotent Consumers',
      'Dead-Letter Queues',
    ],
  },
  {
    id: 'ai',
    title: 'AI-Augmented Engineering',
    description: 'Leveraging modern AI tooling to accelerate prototyping, testing, and SDLC velocity.',
    items: [
      'AI-Assisted Development (Copilot)',
      'Prompt Engineering for SDLC',
      'AI Agent Workflows',
      'Automated Test Generation',
    ],
  },
  {
    id: 'infrastructure',
    title: 'Data & Infrastructure',
    description: 'Reliable CI/CD automation, containerization, and production observability.',
    items: [
      'CI/CD (GitHub Actions, Jenkins)',
      'Docker',
      'Git',
      'Bitbucket',
      'Webhooks',
      'Monitoring & Observability (Splunk)',
    ],
  },
  {
    id: 'testing',
    title: 'Testing & Quality Assurance',
    description: 'Engineering confidence through automated verification and clean code discipline.',
    items: [
      'Unit & Integration Testing (JUnit, Mockito)',
      'UI Automation (Selenium)',
      'Regression Testing',
      'TDD (Test-Driven Development)',
    ],
  },
];

export const EDUCATION = {
  institution: 'University of Calgary',
  degree: 'B.S. in Computer Science',
  period: 'September 2012 – April 2018',
  location: 'Calgary, AB',
};
