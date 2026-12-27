import allProjectsData from "./allProjects.json";

export const allProjects = allProjectsData.projects;

export const featuredProjects = [
  {
    title: "MedEcho: Talk, Diagnose, Heal",
    shortTitle: "MedEcho AI Platform",
    category: "AI & Healthcare",
    impact: "AI-powered multilingual diagnostic & consultation platform",
    image: "/projects/medecho.webp",
    description:
      "Built an integrated healthcare support platform combining a React/TypeScript frontend, Node.js/Express API, and a Python/Flask ML service for multilingual symptom extraction, negation handling, condition prediction, and Jitsi remote consultations.",
    problem: [
      "Fragmented healthcare diagnostic workflows",
      "High latency in multilingual clinical intake",
      "Scheduling conflicts and manual symptom tracking",
    ],
    challenge: [
      "Orchestrating Node.js + Python/Flask ML microservices",
      "Handling symptom negation and multilingual translation",
      "Conflict-aware appointment scheduling with emergency slot blocking",
    ],
    highlight: [
      "Multilingual Text & Speech Intake",
      "Automated Condition Prediction",
      "Live Production Deployment",
    ],
    engineeringHighlights: [
      "Python/Flask ML Service",
      "Multilingual NLP & Negation",
      "Prisma + PostgreSQL Schema",
      "Jitsi Remote Consultations",
    ],
    tech: ["TypeScript", "React", "Node.js", "Flask", "scikit-learn", "PostgreSQL"],
    objectPosition: "50% 30%",
    github: "https://github.com/SabbellaLaharika/MedEcho-Talk-Diagnose-Heal",
    demo: "https://med-echo-talk-diagnose-heal.vercel.app/",
  },
  {
    title: "Production-Ready Payment Gateway",
    shortTitle: "Async Payment Gateway",
    category: "Backend",
    impact: "Async payment processing, idempotency & HMAC-signed webhooks",
    image: "/projects/payment-gateway.webp",
    description:
      "Built a full-stack payment gateway with asynchronous BullMQ/Redis payment processing, idempotency key enforcement, refund workflows, HMAC-SHA256 signed webhook delivery, a merchant dashboard, hosted checkout, and an embeddable JS SDK.",
    problem: [
      "Duplicate charges from network retries without idempotency",
      "Unverified webhook payloads risking spoofed payment events",
      "Checkout latency from synchronous payment settlement",
    ],
    challenge: [
      "Implementing atomic idempotency key enforcement",
      "Signing & retrying reliable HMAC-SHA256 webhooks",
      "Shipping hosted checkout + embeddable JS SDK + dashboard",
    ],
    highlight: [
      "Idempotent Charge Processing",
      "HMAC-SHA256 Signed Webhooks",
      "Embeddable Checkout & JS SDK",
    ],
    engineeringHighlights: [
      "BullMQ + Redis Async Queues",
      "HMAC-SHA256 Webhook Signing",
      "Idempotency & Refund Flows",
      "Merchant Dashboard + JS SDK",
    ],
    tech: ["Node.js", "Express", "PostgreSQL", "Redis", "BullMQ", "React"],
    objectPosition: "50% 50%",
    github:
      "https://github.com/SabbellaLaharika/GPP-Task-5-Build-Production-Ready-Payment-Gateway-with-Async-Processing-and-Webhooks",
  },
  {
    title: "RAGScope",
    shortTitle: "RAGScope Eval Harness",
    category: "AI & LLM",
    impact: "Automated regression harness for RAG retrieval & groundedness",
    image: "/projects/ragscope.webp",
    description:
      "Engineered an automated evaluation regression harness comparing baseline and candidate RAG pipelines across retrieval recall, answer correctness, groundedness, and P95 latency using Qdrant, LLM-as-judge, and deterministic fallbacks.",
    problem: [
      "Aggregate metrics hiding subtle RAG quality regressions",
      "Unmeasured latency spikes across pipeline iterations",
      "Non-deterministic evaluation without frozen baselines",
    ],
    challenge: [
      "Measuring recall, correctness, groundedness & P95 independently",
      "Building LLM-based judging with offline deterministic fallbacks",
      "Enforcing automated Pytest regression contracts",
    ],
    highlight: [
      "4-Axis RAG Regression Detection",
      "P95 Latency Benchmarking",
      "Automated Pytest Contracts",
    ],
    engineeringHighlights: [
      "Qdrant Vector Search",
      "LLM-as-Judge + Fallbacks",
      "Frozen Eval Configurations",
      "Structured Regression Reports",
    ],
    tech: ["Python", "Qdrant", "Pytest", "Pydantic", "Groq", "Docker"],
    objectPosition: "50% 50%",
    github: "https://github.com/SabbellaLaharika/RAGScope",
    youtube: "https://youtu.be/VJhgc2PGriY",
  },
  {
    title: "Bank Account Management",
    shortTitle: "CQRS Banking System",
    category: "Backend",
    impact: "CQRS + Event Sourcing architecture for audit-safe banking workflows",
    image: "/projects/bank.webp",
    description:
      "Implemented an event-sourced, CQRS backend for auditable ledger operations using Node.js, TypeScript, and PostgreSQL with immutable event storage, snapshots, asynchronous projections, and time-travel balance lookups.",
    problem: [
      "State overwriting in traditional CRUD systems",
      "Impossible historical balance reconstructions",
      "Lack of audit-safe compliance logs",
    ],
    challenge: [
      "Designing distributed CQRS read/write separation",
      "Implementing append-only PostgreSQL Event Store",
      "Snapshots and atomic state reconstruction logic",
    ],
    highlight: [
      "Full Audit Traceability",
      "Point-in-time Balance Lookups",
      "Snapshot-Accelerated Projections",
    ],
    engineeringHighlights: [
      "CQRS + Event Sourcing",
      "Time-Travel State Reconstruction",
      "Append-only Event Store",
      "OpenAPI & Docker Compose",
    ],
    tech: ["TypeScript", "Node.js", "Express", "PostgreSQL", "Docker"],
    objectPosition: "50% 50%",
    github: "https://github.com/SabbellaLaharika/Bank-Account-Management-System",
    youtube: "https://youtu.be/8GdX55md3V4",
  },
  {
    title: "Collaborative AI Agent Orchestration Framework",
    shortTitle: "LangGraph Agent Framework",
    category: "AI & LLM",
    impact: "Distributed multi-agent workflows with human-in-the-loop checkpoints",
    image: "/projects/langgraph-agents.webp",
    description:
      "Engineered a distributed AI agent framework coordinating specialized research and writing agents via LangGraph, FastAPI, Celery, Redis, and PostgreSQL with human-in-the-loop approvals, workflow resumption, and real-time WebSocket updates.",
    problem: [
      "Long-running agent workflows blocking synchronous APIs",
      "No human-in-the-loop approval or resumption checkpoints",
      "Lack of persistent execution state and audit trails",
    ],
    challenge: [
      "Orchestrating stateful multi-agent graphs with LangGraph",
      "Decoupling background execution via Celery & Redis",
      "Streaming real-time task progress over FastAPI WebSockets",
    ],
    highlight: [
      "Human-in-the-Loop Checkpoints",
      "Async Celery + Redis Execution",
      "Real-Time WebSocket Streaming",
    ],
    engineeringHighlights: [
      "LangGraph State Orchestration",
      "Celery + Redis Workers",
      "PostgreSQL Audit Logging",
      "FastAPI WebSockets + Nemotron",
    ],
    tech: ["Python", "LangGraph", "FastAPI", "Celery", "Redis", "PostgreSQL"],
    objectPosition: "50% 50%",
    github: "https://github.com/SabbellaLaharika/Collaborative-AI-Agent-Framework",
    youtube: "https://youtu.be/izWjtYcSCdQ",
  },
  {
    title: "Multi-Tenant SaaS Platform",
    shortTitle: "Multi-Tenant SaaS",
    category: "Full Stack",
    impact: "Scalable tenant-isolated RBAC SaaS architecture",
    image: "/projects/saas.webp",
    description:
      "Architected a multi-tenant enterprise platform with React, Node.js, Express, and PostgreSQL providing strict tenant data isolation, JWT authentication, and granular role-based access control across separate admin and user dashboards.",
    problem: [
      "Cross-tenant data leakage vulnerability",
      "Granular access control requirements",
      "Deployment inconsistency across environments",
    ],
    challenge: [
      "Tenant-aware middleware isolation layer",
      "Granular RBAC permission engine",
      "Multi-container Docker Compose orchestration",
    ],
    highlight: [
      "Zero Cross-Tenant Leakage",
      "Separate Admin & User Dashboards",
      "Containerized Full-Stack Setup",
    ],
    engineeringHighlights: [
      "Multi-Tenant Data Isolation",
      "Granular RBAC Layer",
      "JWT + bcryptjs Auth",
      "Docker Compose Orchestration",
    ],
    tech: ["Node.js", "Express", "PostgreSQL", "React", "Tailwind CSS", "Docker"],
    objectPosition: "50% 45%",
    github:
      "https://github.com/SabbellaLaharika/GPP-Task3-Multi-Tenant-SaaS-Platform-with-Project-Task-Management",
    youtube: "https://youtu.be/RoXgAkotIO4",
  },
  {
    title: "Document Q&A AI with RAG Pipeline",
    shortTitle: "Document Q&A RAG",
    category: "AI & LLM",
    impact: "Full-stack RAG with pgvector HNSW search & source citations",
    image: "/projects/document-qa-rag.webp",
    description:
      "Built a full-stack Retrieval-Augmented Generation application enabling PDF/TXT/Markdown uploads and natural-language Q&A with configurable chunking, 1536-d embeddings, PostgreSQL pgvector HNSW search, and clickable source attribution.",
    problem: [
      "Hallucinated LLM answers without verifiable document grounding",
      "Slow vector retrieval without HNSW indexing",
      "Opaque RAG pipelines lacking per-stage latency visibility",
    ],
    challenge: [
      "Tuning fixed-size vs sentence-based chunking strategies",
      "Indexing 1536-d embeddings in PostgreSQL pgvector (HNSW)",
      "Mapping generated answers back to clickable source citations",
    ],
    highlight: [
      "Clickable Source Attribution",
      "pgvector HNSW Similarity Search",
      "End-to-End Latency Tracing",
    ],
    engineeringHighlights: [
      "FastAPI + PyMuPDF Ingestion",
      "PostgreSQL pgvector (HNSW)",
      "OpenAI & Groq Routing",
      "React Interactive Citations",
    ],
    tech: ["Python", "FastAPI", "React", "PostgreSQL", "pgvector", "Docker"],
    objectPosition: "50% 50%",
    github: "https://github.com/SabbellaLaharika/DocumentQA-RAG-Pipeline",
    youtube: "https://youtu.be/Nlpu8y5ENxk",
  },
  {
    title: "Event-Driven Tracking Service",
    shortTitle: "Event Tracking Pipeline",
    category: "Distributed Systems",
    impact: "RabbitMQ-powered asynchronous activity ingestion pipeline",
    image: "/projects/tracking.webp",
    description:
      "Designed an event-driven user activity tracking microservice using Node.js, Express, RabbitMQ, and MongoDB that decouples REST ingestion from background persistence with IP rate limiting and explicit message acknowledgments.",
    problem: [
      "API instability under peak burst loads",
      "Blocking synchronous request processing",
      "System-wide service degradation spikes",
    ],
    challenge: [
      "RabbitMQ asynchronous producer-consumer pipeline",
      "IP-based rate limiting and payload validation",
      "Explicit message acknowledgments & consumer control",
    ],
    highlight: [
      "Decoupled Async Ingestion",
      "IP-Based Rate Limiting",
      "Durable RabbitMQ Persistence",
    ],
    engineeringHighlights: [
      "RabbitMQ Async Pipelines",
      "Explicit Message Acks",
      "Rate-Limited REST API",
      "Jest + Docker Compose",
    ],
    tech: ["Node.js", "RabbitMQ", "Express", "MongoDB", "Docker", "Jest"],
    objectPosition: "50% 50%",
    github:
      "https://github.com/SabbellaLaharika/Event-Driven-User-Activity-Tracking-Service-with-RabbitMQ-and-Rate-Limiting",
    youtube: "https://youtu.be/Yyj938rxjso",
  },
];
