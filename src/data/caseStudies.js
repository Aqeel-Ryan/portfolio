// Deep-dive case studies, keyed by slug. Referenced by projects.js and experience.js.
// `body` in a section is a string or an array of strings (rendered as paragraphs/bullets).

export const caseStudies = {
  'marketplace-intelligence': {
    title: 'Marketplace Intelligence Platform',
    subtitle: 'Agentic ETL Lakehouse',
    period: 'Mar 2026 \u2013 Apr 2026',
    oneLiner:
      'An agentic ETL lakehouse that onboards any new data vertical with zero Python branching \u2014 ' +
      'agents read source schemas and emit declarative transforms.',
    role: 'Architect & lead engineer',
    tech: ['Python', 'LangGraph', 'LiteLLM', 'Airflow', 'Kafka', 'BigQuery', 'GCS', 'ChromaDB',
      'FAISS', 'Redis', 'Streamlit', 'Prometheus', 'Grafana'],
    metrics: [
      { value: '3', label: 'cooperating LangGraph agents' },
      { value: '4', label: 'heterogeneous sources onboarded' },
      { value: '8', label: 'YAML transform action types' },
      { value: '30-day', label: 'Redis cache TTL short-circuiting agent replay' },
    ],
    sections: [
      {
        heading: 'Problem',
        body:
          'Traditional ETL pipelines hard-code transformation logic per data source, so every new ' +
          'vertical or schema change means new Python and a redeploy. The goal: a pipeline that ' +
          'extends to entirely new domains without touching engine code.',
      },
      {
        heading: 'Architecture',
        body: [
          'A 3-agent LangGraph StateGraph (DeepSeek Orchestrator \u2192 optional Claude Sonnet Critic \u2192 DeepSeek Planner) analyzes arbitrary source schemas and emits declarative YAML transforms across 8 action types (RENAME/CAST/FORMAT/DELETE/ADD/SPLIT/UNIFY/DERIVE), eliminating per-source hand-coded transform scripts.',
          'A Redis YAML cache (30d TTL, schema-fingerprint keyed) short-circuits all three LLM agents on re-runs, keeping replay fast and deterministic. Onboarded 4 heterogeneous sources (USDA, OpenFoodFacts, OpenFDA, Amazon ESCI) into a BigQuery lakehouse with zero kernel code changes.',
        ],
      },
      {
        heading: 'Enrichment Cascade',
        body: [
          'Engineered a 3-tier enrichment cascade for category assignment: S1 deterministic regex \u2192 S2 FAISS KNN over 10k+ product embeddings \u2192 S3 RAG-LLM with Claude Haiku, enforced by a hard safety invariant preventing AI inference on allergen/organic fields.',
          'Built a 5-stage fuzzy deduplication system (blocking key \u2192 Redis cache \u2192 rapidfuzz token-sort scoring \u2192 UnionFind transitive clustering \u2192 canonical golden record selection by DQ score). Indexed 99,666 products live on GCP over 4 sources with composite per-row DQ scoring (completeness \u00d7 freshness \u00d7 ingredient richness); 926 of 938 tests pass, and the 11 failures are integration tests that need live Redis/Chroma services.',
        ],
      },
      {
        heading: 'Product Search',
        body: [
          'Built hybrid product search fusing BM25 lexical retrieval with ChromaDB semantic search via Reciprocal Rank Fusion (k=60), supporting hybrid/BM25/semantic modes with FDA recall suppression.',
          'Implemented Apriori-based association rules (50k orders \u2192 105 rules) and a NetworkX product graph for 2-hop cross-category discovery, demonstrating 3-4x lift improvement from resolved canonical IDs.',
        ],
      },
      {
        heading: 'Observability',
        body:
          'Built a RAG observability chatbot (ChromaDB + Claude Haiku) over pipeline run logs with a Grafana dashboard across 12 runtime gauges. Also built (not yet run at scale) an Isolation Forest anomaly detector over Prometheus run metrics and an LLM-as-judge retrieval evaluator (nDCG/MRR against Amazon ESCI).',
      },
      {
        heading: 'Outcome',
        body:
          'The declarative, domain-pack design turns onboarding a new vertical from an engineering ' +
          'task into a configuration task \u2014 the durable architectural win of the project.',
      },
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/Aqeel-Ryan' }],
  },

  'pe-due-diligence': {
    title: 'PE Due Diligence Platform',
    subtitle: 'Multi-Agent Agentic Intelligence',
    period: 'Jan 2026 \u2013 Mar 2026',
    oneLiner:
      'A supervisor-routed multi-agent system that runs private-equity due diligence while keeping ' +
      'humans in control of high-stakes investment calls.',
    role: 'Architect & lead engineer',
    tech: ['Python', 'LangGraph', 'MCP', 'Snowflake', 'AWS S3', 'ChromaDB', 'SEC EDGAR',
      'PatentsView', 'Redis', 'LiteLLM', 'Streamlit', 'Prometheus', 'Mem0'],
    metrics: [
      { value: '4', label: 'specialist agents behind a supervisor router' },
      { value: '1', label: 'MCP tool server as the sole data path' },
      { value: '3', label: 'assessment depths (screening / limited / full)' },
      { value: '5', label: 'PE portfolio companies benchmarked' },
    ],
    sections: [
      {
        heading: 'Problem',
        body:
          'Due diligence spans many data sources and judgement-heavy steps. Full automation is ' +
          'unacceptable for investment decisions \u2014 the system must do the heavy analytical lifting ' +
          'while keeping a human firmly in the loop at decision points.',
      },
      {
        heading: 'Architecture',
        body: [
          'A LangGraph supervisor routes to 4 specialist agents (SEC Analyst, Scorer, Evidence Agent, Value Creation Agent) via a shared MCP stdio server (6 tools, 2 resources) backed by Snowflake, S3, and ChromaDB.',
          'Agents execute a 6-node conditional workflow (analysis \u2192 scoring \u2192 evidence \u2192 value creation \u2192 HITL approval \u2192 completion) at 3 assessment depths (screening / limited / full), calling tools for Org-AI-R scoring, EBITDA projection, gap analysis, and portfolio benchmarking across 5 PE portfolio companies.',
          'Integrated an LLM-powered IC memo generator (.docx/.pdf) and LP quarterly letter generator, automating what was previously a multi-day manual analyst workflow per company.',
        ],
      },
      {
        heading: 'Human-in-the-loop',
        body:
          'High-stakes steps use LangGraph\u2019s interrupt() + Command(resume=decision) pattern to pause ' +
          'the graph at two decision gates \u2014 triggering human approval when Org-AI-R score is <40 or >85 ' +
          '(extreme outlier) or risk-adjusted EBITDA impact reaches \u226550% \u2014 with threaded checkpoint resume ' +
          'via POST /api/v1/dd/approve.',
      },
      {
        heading: 'Model Routing',
        body:
          'Configured a LiteLLM ModelRouter routing 4 providers by task (Groq for keyword/estimation, ' +
          'Claude Haiku 4.5 for chatbot/justifications, DeepSeek as fallback) enforcing a $5/day budget ' +
          'across the pipeline (~4000 chatbot answers per $5), with local SentenceTransformers embeddings ' +
          'avoiding any embedding API cost.',
      },
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/Aqeel-Ryan' }],
  },

  'contextual-rag': {
    title: 'Contextual RAG for Cloud Configurations',
    subtitle: 'Hybrid retrieval over complex config data',
    period: 'Jul 2025 \u2013 Sep 2025',
    oneLiner:
      'A specialized RAG system that made dense cloud-configuration data queryable \u2014 lifting ' +
      'retrieval accuracy 35% with a contextual-summary indexing layer and hybrid search.',
    role: 'Designer & sole implementer',
    tech: ['Python', 'ChromaDB', 'Voyage AI', 'BM25', 'Azure AI Foundry', 'RAG', 'Neo4j'],
    metrics: [
      { value: '35%', label: 'retrieval accuracy gain over baseline' },
      { value: '3', label: 'architectural iterations (v1 \u2192 v2 \u2192 knowledge graph)' },
      { value: 'Hybrid', label: 'vector + BM25 search' },
    ],
    sections: [
      {
        heading: 'Problem',
        body:
          'Cloud environment configurations are large, deeply nested JSON \u2014 poor raw material for ' +
          'semantic retrieval. Naive chunk-and-embed indexing returned weak, low-relevance matches ' +
          'for compliance and decision-making queries.',
      },
      {
        heading: 'Evolution',
        body: [
          'v1: naive LangChain + ChromaDB vector search over raw JSON configs \u2014 the baseline.',
          'v2: Anthropic Claude-powered contextual RAG with LLM-generated summary embeddings per config before indexing, adding the semantic context the raw JSON lacked.',
          'v3: Neo4j knowledge graph linking CMMC controls to configuration resources via relational context, enabling graph-traversal queries alongside semantic search.',
        ],
      },
      {
        heading: 'Hybrid search',
        body:
          'Combined Voyage AI vector embeddings with BM25 keyword indexing so exact-term matches ' +
          '(resource names, policy IDs) and semantic matches both surface. Each iteration was ' +
          'benchmarked against the same CMMC control corpus to isolate the contribution of each ' +
          'architectural change, achieving ~35% retrieval accuracy improvement over the baseline.',
      },
      {
        heading: 'Context',
        body:
          'Built on Azure AI Foundry; later folded into the Augment compliance platform as the ' +
          'retrieval layer for AI-assisted compliance review.',
      },
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/Aqeel-Ryan' }],
  },

  'augment-compliance': {
    title: 'GRC Automation Suite & Tenant Remediation Platform',
    subtitle: 'Augment Systems LLC \u00b7 AI Engineer Intern',
    period: 'May 2025 \u2013 Dec 2025',
    oneLiner:
      'Software that checks a Microsoft 365 tenant against CMMC, writes the audit documents, ' +
      'answers questions about them, and fixes what fails \u2014 with a person approving every change.',
    role: 'AI Engineer Intern',
    tech: ['Python', 'FastAPI', 'OPA / Rego', 'Microsoft Graph API', 'React', 'Terraform',
      'Maester', 'Entra ID', 'Azure Key Vault', 'ChromaDB', 'BM25', 'Ollama', 'Docker'],
    metrics: [
      { value: '3', label: 'SMB client engagements' },
      { value: '33', label: 'Rego baselines across 11 Entra ID resource types' },
      { value: '66 \u2192 66', label: 'failing checks fixed, all now passing' },
      { value: '300+', label: 'compliance documents searchable by RAG' },
      { value: '132', label: 'automated tests in CI (remediation platform)' },
    ],
    sections: [
      {
        heading: 'Problem',
        body:
          'Preparing a small business for a CMMC audit means checking every security setting in its ' +
          'Microsoft 365 tenant, writing a System Security Plan and remediation plan, and fixing what ' +
          'fails \u2014 largely by hand. The suite automates each of those steps.',
      },
      {
        heading: 'Tenant validator',
        body: [
          'A policy engine that pulls the tenant\u2019s live configuration through a DAG of Microsoft Graph API calls and evaluates it against CMMC baselines in a local review app. 44 declarative DAG nodes replaced per-resource hardcoded collection, so new resources onboard through YAML manifests alone.',
          'Authored 33 Rego evaluation baselines across 11 Entra ID resource types, emitting structured pass / fail / manual audit evidence aligned to CISA SCuBA, CMMC Level 2 and NIST SP 800-171.',
        ],
      },
      {
        heading: 'Document generator',
        body:
          'Turns validator output into audit-ready artifacts \u2014 System Security Plan (SSP), POA&M, ' +
          'control-family implementation write-ups with evidence, and company security policies and ' +
          'procedures \u2014 cutting estimated audit-prep effort from months to under an hour.',
      },
      {
        heading: 'Document lookup (RAG)',
        body:
          'A chatbot over the generated SSP that returns cited answers on how any control is ' +
          'implemented: hybrid retrieval (ChromaDB dense + BM25 sparse, fused via Reciprocal Rank ' +
          'Fusion) across 300+ compliance documents, with a 4-tool calling agent for multi-step ' +
          'reasoning. Shipped as Dockerized microservices with a pluggable embedding provider ' +
          '(Ollama or FastEmbed ONNX).',
      },
      {
        heading: 'Tenant remediation platform',
        body: [
          'Fixes the misconfigurations a scan finds through reviewed, repeatable changes: each fix is proposed as a Terraform plan, reviewed as a before \u2192 after diff, approved, applied, then re-verified by re-running the mapped Maester tests.',
          'Took the client tenant from 66 failing checks to all 66 passing on a 732-check Maester baseline: 55 fixed automatically through two Terraform stacks (tenant-wide settings and Conditional Access), the remaining 11 tracked as prerequisite-gated or manual tasks; every failure maps to one of 53 catalog fixes.',
          'Lockout safeguards for Conditional Access: new policies start report-only, a guardrail refuses any plan that does not exclude the break-glass emergency-access group, and switching a policy on requires a 24-hour review window plus an impact check against recent sign-ins.',
          'Every apply snapshots the prior settings for per-fix rollback; hourly drift checks flag edits made outside the platform, and reverts go back through approval.',
        ],
      },
      {
        heading: 'Platform',
        body:
          'FastAPI backend (35 endpoints, background job worker with streamed logs) and React UI ' +
          '(14 pages); Entra ID sign-in with Viewer / Operator / Approver roles and separation of ' +
          'duties (no one approves their own change), Azure Key Vault secrets, remote Terraform ' +
          'state; 132 automated tests (100 API, 32 UI) in CI.',
      },
    ],
    links: [],
  },
}

export const getCaseStudy = (slug) => caseStudies[slug] || null
