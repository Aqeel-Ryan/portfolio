export const experience = [
  {
    role: 'AI Engineer Intern',
    org: 'Augment Systems LLC',
    period: 'May 2025 \u2013 Dec 2025',
    note: null,
    caseStudySlug: 'augment-compliance',
    bullets: [
      'Built a CMMC compliance-automation suite (FastAPI + OPA/Rego + React) used across 3 SMB client engagements \u2014 three products, front to back: a tenant validator, an audit-document generator, and a RAG chatbot over the generated evidence.',
      'Tenant validator: a policy engine that pulls a tenant\u2019s live configuration through a DAG of Microsoft Graph API calls (44 declarative nodes, new resources onboard through YAML manifests alone) and evaluates it with 33 Rego baselines across 11 Entra ID resource types, aligned to CISA SCuBA, CMMC Level 2 and NIST SP 800-171.',
      'Document generator: turns validator output into audit-ready artifacts \u2014 System Security Plan, POA&M, control-family write-ups with evidence, and security policies \u2014 cutting estimated audit-prep effort from months to under an hour.',
      'Document lookup: a RAG chatbot over the generated SSP with hybrid retrieval (ChromaDB dense + BM25 sparse, fused via Reciprocal Rank Fusion) across 300+ compliance documents and a 4-tool calling agent that cites its sources.',
      'Tenant remediation platform: fixes Microsoft 365 / Entra ID misconfigurations as reviewed Terraform plans (before \u2192 after diff, approve, apply, re-verify with Maester tests). Took a client tenant from 66 failing checks to all 66 passing on a 732-check baseline.',
      'Built Conditional Access lockout safeguards (report-only first, break-glass exclusion guardrail, 24-hour review window), per-fix rollback and hourly drift checks; Entra ID sign-in with Viewer / Operator / Approver roles and separation of duties; 132 automated tests in CI.',
    ],
  },
  {
    role: 'Teaching Assistant',
    org: 'INFO 7374: Cybersecurity Audit & Compliance \u2014 Northeastern University',
    period: 'May 2026 \u2013 Aug 2026',
    note: 'Under Prof. Ashutosh Sawant (Head of Security GRC, former AWS / Salesforce / EY)',
    caseStudySlug: null,
    bullets: [
      'Bridging the gap between audit theory and real-world AI implementation. Supporting a 14-week graduate course covering IT audit principles, SOX IT General Controls, and compliance frameworks (NIST CSF, NIST 800-53, HIPAA, ISO 27001, SOC 1/2/3).',
      'Drawing on direct experience building production compliance automation systems to give students practitioner context that textbooks do not provide.',
      'Grading scenario-based assignments and holding office hours to reinforce student understanding of audit lifecycle, regulatory landscape, and continuous compliance monitoring.',
    ],
  },
]
