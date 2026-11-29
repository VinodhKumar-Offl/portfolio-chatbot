import { motion } from 'framer-motion';

const workflows = [
  {
    number: '01', label: 'DELOITTE / AWS SECURITY', title: 'Security findings, ready to query',
    note: 'An AWS pipeline I built for enterprise security data.',
    stages: [
      { label: 'INGEST', title: 'Findings', items: ['AWS Config', 'Inspector', 'Prisma · Qualys'] },
      { label: 'STANDARDIZE', title: 'OCSF', items: ['Glue · Lambda', 'Shared schema'] },
      { label: 'ANALYZE', title: 'Security Lake', items: ['Athena queries', 'Security data'] },
    ],
    footer: 'AWS GLUE  →  OCSF  →  SECURITY LAKE  →  ATHENA',
  },
  {
    number: '02', label: 'ORACLE / CLOUD POLICY', title: 'Checking traffic against policy',
    note: 'A Python tool for validating OCI network flows.',
    stages: [
      { label: 'READ', title: 'VCN flow logs', items: ['Source · destination', 'Protocol · ports'] },
      { label: 'MATCH', title: 'NSG rules', items: ['CIDR / IP', 'Rule metadata'] },
      { label: 'REPORT', title: 'Flow decisions', items: ['Accepted', 'Rejected'] },
    ],
    footer: 'OCI VCN FLOW LOGS  →  RULE MATCHING  →  COMPLIANCE REPORT',
  },
  {
    number: '03', label: 'ORACLE / APPLIED AI', title: 'SQL tuning with measured checks',
    note: 'Fine-tuned Qwen3-1.7B with 5,000 Oracle SQL examples.',
    stages: [
      { label: 'PREPARE', title: 'SQL examples', items: ['Plans · schemas', 'Indexes · joins'] },
      { label: 'TUNE', title: 'Qwen3', items: ['LoRA / PEFT', 'GGUF export'] },
      { label: 'EVALUATE', title: 'Oracle checks', items: ['Syntax', 'Estimated plan cost'] },
    ],
    footer: '40% OF EVALUATED REWRITES HAD LOWER ESTIMATED PLAN COST',
  },
  {
    number: '04', label: 'ORACLE / TELEMETRY', title: 'Making operational data useful',
    note: 'A Python analytics platform for infrastructure signals.',
    stages: [
      { label: 'PARSE', title: 'Telemetry', items: ['AIX · Oracle DB', 'Network · storage'] },
      { label: 'PROCESS', title: 'Python', items: ['Ingestion', 'Forecasting'] },
      { label: 'DELIVER', title: 'Operations', items: ['REST APIs', 'Risk scoring'] },
    ],
    footer: 'RAW SIGNALS  →  ANALYTICS  →  OPERATIONAL VIEWS',
  },
  {
    number: '05', label: 'SELECTED PRACTICE', title: 'Four areas of work',
    note: 'The systems described in the sections below.',
    stages: [
      { label: 'CLOUD', title: 'Security data', items: ['AWS Security Lake', 'OCI policy checks'] },
      { label: 'INTELLIGENCE', title: 'Applied AI', items: ['SQL model tuning', 'Bedrock RAG'] },
      { label: 'OPERATIONS', title: 'Telemetry', items: ['Python pipelines', 'Forecasts · APIs'] },
    ],
    footer: 'ORACLE  /  DELOITTE  /  PERSONAL PROJECTS',
  },
];

export default function LightSystemDiagram({ view = 0, blueprint = false }) {
  const workflow = workflows[blueprint ? 4 : view];
  return <figure className="light-system-figure" aria-label={`Work diagram: ${workflow.title}`}>
    <div className="light-system-top"><span>FIELD NOTES / VINODH KUMAR R</span><span>{workflow.number} / 05</span></div>
    <motion.div className="light-system-body" key={`${view}-${blueprint}`} initial={{ opacity: .92, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>
      <div className="light-system-heading"><span>{workflow.label}</span><h2>{workflow.title}</h2><p>{workflow.note}</p></div>
      <div className="light-system-stages">{workflow.stages.map((stage, index) => <div className="light-system-stage" key={stage.title}>
        <div className="light-stage-number"><span>0{index + 1}</span><i /></div>
        <span className="light-stage-label">{stage.label}</span>
        <h3>{stage.title}</h3>
        <ul>{stage.items.map(item => <li key={item}>{item}</li>)}</ul>
      </div>)}</div>
      <div className="light-system-output"><span>OUTPUT</span><strong>{workflow.footer}</strong></div>
    </motion.div>
    <figcaption>Illustrative flow based on selected work.</figcaption>
  </figure>;
}
