// Single source of truth for identity + contact.

export const profile = {
  name: 'Aqeel Ryan',
  title: 'AI Engineer',
  tagline:
    'Building production RAG and multi-agent LLM systems, with a focus on security and ' +
    'compliance automation.',
  bio: [
    'AI engineer who has built production RAG and multi-agent LLM systems. At a CMMC ' +
      'compliance-automation startup I built a suite that automates SMB compliance: an OPA/Rego ' +
      'tenant validator, an audit-document generator, and a RAG chatbot over the generated ' +
      'evidence, used across 3 client engagements. I also built a Terraform remediation platform ' +
      'that took a client tenant from 66 failing security checks to all 66 passing.',
    'Beyond that, I have shipped agentic ETL lakehouses on GCP/BigQuery, multi-agent decision ' +
      'platforms, and serverless stream-processing systems on AWS. Finishing an M.S. in ' +
      'Information Systems at Northeastern University (December 2026).',
  ],

  email: 'aqeelryan@gmail.com',
  linkedin: 'https://linkedin.com/in/aqryn',
  github: 'https://github.com/Aqeel-Ryan',
  resumeUrl: '/resume.pdf',

  // Recruiter-critical info.
  location: 'Boston, MA',
  remote: 'On-site, hybrid or remote · Willing to relocate anywhere in the US',
  availability: 'Available February 2027 (graduating December 2026)',
  workAuth: 'F-1 student · STEM-OPT eligible',

  coreSkills: [
    'RAG Systems', 'Multi-Agent / LangGraph', 'LLM Engineering', 'MCP Servers', 'LiteLLM',
    'Python', 'FastAPI', 'OPA / Rego', 'Terraform', 'BigQuery', 'Snowflake', 'AWS', 'CMMC / NIST 800-171',
  ],
}
