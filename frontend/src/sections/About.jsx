import SectionHeading from '../components/SectionHeading';
const chapters = [
  {
    label: "Validate",
    title: "Cloud traffic and policy checks",
    text: "I build tooling that checks cloud traffic against security rules, enriches flows with rule metadata, and produces clear accepted/rejected reports.",
  },
  {
    label: "Analyze",
    title: "Telemetry to decisions",
    text: "I turn infrastructure, database, network, storage, and application telemetry into analytics, APIs, forecasting, and risk-scored vulnerability views.",
  },
  {
    label: "Automate",
    title: "Security workflows and dashboards",
    text: "I automate security ingestion, policy migration, patching workflows, cloud dashboards, and serverless pipelines across AWS, GCP, OCI, and Azure exposure.",
  },
  {
    label: "Explain",
    title: "GenAI assistants for technical teams",
    text: "I use Bedrock, Knowledge Bases, RAG, Guardrails, Lex, and prompt optimization to answer questions from trusted context and summarize technical findings.",
  },
  {
    label: "Communicate",
    title: "Teaching and stakeholder clarity",
    text: "I also mentor, teach programming concepts, and explain technical topics clearly, which helps when projects need documentation, demos, or handover.",
  },
];


export default function About(){return <section className="portfolio-section domain-section"><SectionHeading number="01" label="ABOUT" title="How I work." description="I like problems where the data is messy, the rules matter, and the result needs to be useful to someone operating a system."/>
<div className="approach-layout"><div className="approach-story" data-reveal="left"><p>At Oracle, I’ve worked on SQL model tuning, infrastructure telemetry, and OCI network validation. The common thread is checking the output against something concrete: Oracle syntax, estimated plan cost, policy rules, or operational data.</p><p>Before that, at Deloitte, I worked on security data pipelines and Bedrock knowledge retrieval. My earlier computer vision projects gave me a practical base in Python and machine learning.</p><a href="#experience">See my experience <span>↗</span></a><div className="approach-signal"><span>INPUT</span><i/><strong>Understand → Build → Check</strong><i/><span>OUTPUT</span></div></div><div className="approach-steps" data-reveal="right">{chapters.map((c,i)=><details key={c.label} open={i===0}><summary><span>0{i+1}</span><strong>{c.label}</strong><b>+</b></summary><div><h3>{c.title}</h3><p>{c.text}</p></div></details>)}</div></div></section>}
