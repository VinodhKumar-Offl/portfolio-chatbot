import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import useMotionPreference from '../components/useMotionPreference';
import SectionHeading from '../components/SectionHeading';
const experienceData = [
  {
    company: "Oracle",
    role: "Associate Advanced Services Engineer",
    duration: "May 2026 - Present",
    location: "Bengaluru, Karnataka",
    status: "Current",
    accent: "from-red-400 to-orange-300",
    stack: [
      "Python",
      "Qwen3-1.7B",
      "LoRA/PEFT",
      "Oracle SQL",
      "GGUF",
      "OCI",
      "VCN Flow Logs",
      "Microsegmentation NSG",
      "AIX",
      "Oracle DB",
      "Analytics",
      "Forecasting",
      "APIs",
      "Risk Scoring",
    ],
    project: [
      "Fine-tuned Qwen3-1.7B with LoRA/PEFT using 5,000 Oracle SQL training and evaluation examples covering execution plans, schemas, indexes, joins, subqueries, and rewrite safety.",
      "Merged and quantized the model to Ollama-compatible GGUF. SQL rewrites were checked for Oracle syntax and estimated plan cost; 40% of evaluated rewrites had a lower estimated plan cost than the originals.",
      "Developed a Python telemetry analytics platform with parsers for AIX, Oracle Database, network, storage, and application data, plus ingestion pipelines, forecasting, REST APIs, and risk-scored vulnerability recommendations.",
      "Built a Python-based network validation tool to analyze OCI VCN flow logs against Microsegmentation NSG rules, enriching flows with NSG/rule metadata and generating accepted/rejected compliance reports.",
      "Implemented CIDR/IP, protocol, and port-range matching to check network traffic against NSG rules.",
      "Automated file organization and telemetry processing with Python.",
    ],
    impact: "Current work: SQL model tuning, telemetry analytics, and OCI flow-rule validation.",
  },
  {
    company: "Deloitte",
    role: "Analyst - Cyber Enterprise Security (Cloud Security Engineer)",
    duration: "Oct 2024 - Apr 2026",
    location: "Bengaluru, Karnataka",
    status: "Completed",
    accent: "from-emerald-300 to-cyan-300",
    stack: [
      "AWS",
      "Prisma Cloud",
      "AquaSec",
      "Morpheus",
      "Amazon Bedrock",
      "RAG",
      "AWS Security Lake",
      "AWS Glue",
      "OCSF",
      "Athena",
      "Lambda",
      "ReactJS",
      "Tailwind CSS",
      "Terraform",
      "GCP",
    ],
    project: [
      "Built AWS Glue and Lambda pipelines to ingest findings from AWS Config, Inspector, Prisma Cloud, and Qualys; normalized events to OCSF and stored them in Security Lake for Athena analytics.",
      "Implemented enterprise RAG using Amazon Bedrock Knowledge Bases and OpenSearch vector search for knowledge retrieval.",
      "Built a GCP security data pipeline with Pub/Sub, Cloud Functions, and BigQuery, and supported Terraform deployments, VPCs, subnets, and Cloud NAT.",
      "Automated Windows EC2 vulnerability remediation using AWS Systems Manager runbooks.",
      "Debugged and executed the NVIDIA Morpheus lateral movement detection pipeline, resolving ControlMessage handling issues and validating outputs across dummy and original datasets.",
      "Extended threat alert summaries with RAG, revised prompts, and addressed context-length issues.",
      "Performed AquaSec-to-Prisma Cloud policy research, gap analysis, control translation, rule configuration, CIS alignment, and functional/regression testing for assurance and runtime policies.",
      "Wrote Bash checks for policy requirements that Prisma Cloud did not support natively.",
      "Built a ReactJS and Tailwind CSS cloud security dashboard for centralized asset, ITSM, and vulnerability visibility backed by AWS Athena queries.",
      "Additionally automated Parquet conversion and EventBridge ingestion, and configured ALB, ACM, Route 53, and Cognito for application delivery.",
    ],
    impact: "Worked across AWS security data, policy automation, dashboards, and Bedrock knowledge retrieval.",
  },
];

const internshipData = [
  {
    company: "CodeWents (Internship)",
    role: "Software Developer Intern",
    duration: "Jun 2024 - Jul 2024",
    location: "Coimbatore, TN",
    stack: ["REST API", "Python-Flask", "Sphinx", "Git", "GitHub"],
    project:
      "Built Python-Flask REST APIs, documented the work with Sphinx, and tracked tasks in Jira.",
  },
  {
    company: "Lets Grow More (Internship)",
    role: "Data Science Intern",
    duration: "Feb 2023 - Mar 2023",
    location: "Coimbatore, TN",
    stack: ["Python"],
    project:
      "Built an Iris classifier, an image-to-pencil-sketch converter, and a stock-market time-series prototype.",
  },
  {
    company: "Prime Solutions (Internship)",
    role: "Web Developer Intern",
    duration: "Jul 2022 - Aug 2022",
    location: "Coimbatore, TN",
    stack: ["HTML", "CSS", "JavaScript", "MySQL"],
    project:
      "Built responsive pages with HTML, CSS, and JavaScript, and worked with MySQL for data storage.",
  },
  {
    company: "Mr. Intelligence Inc (Internship)",
    role: "Software Developer Intern",
    duration: "Dec 2021 - Jan 2022",
    location: "Coimbatore, TN",
    stack: ["Flutter"],
    project:
      "Built responsive Flutter screens and worked with common Flutter widgets.",
  },
];


export default function Experience() {
  const [selected,setSelected]=useState(0);
  const [expanded,setExpanded]=useState(false);
  const ref=useRef(null);
  const reduced=useMotionPreference();
  const {scrollYProgress}=useScroll({target:ref,offset:['start 75%','end 65%']});
  const exp=experienceData[selected];
  return <section ref={ref} className="portfolio-section domain-section">
    <SectionHeading number="05" label="BACKGROUND" title="Engineering experience." description="SQL model tuning and telemetry tools at Oracle; cloud security pipelines and applied AI at Deloitte."/>
    <div className="career-layout">
      <div className="career-rail" role="group" aria-label="Employers">
        <motion.i className="career-progress" aria-hidden="true" style={{scaleY:reduced?1:scrollYProgress}}/>
        {experienceData.map((item,index)=><button type="button" key={item.company} aria-pressed={selected===index} onClick={()=>{setSelected(index);setExpanded(false);}}>
          {selected===index&&<motion.i className="career-selection" layoutId="career-selection" transition={{duration:reduced?0:.4}}/>}
          <span>{item.duration}</span><strong>{item.company}</strong><small>{item.status==='Current'?'● Current role':'Previous role'}</small><b aria-hidden="true">↗</b>
        </button>)}
      </div>
      <AnimatePresence mode="wait" initial={false}><motion.article key={exp.company} initial={reduced?false:{opacity:0,x:35}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} transition={{duration:reduced?0:.35}} className="career-detail" aria-live="polite">
        <div className="detail-meta"><span>{exp.company}</span><span>{exp.location}</span></div><h3>{exp.role}</h3><p className="career-impact">{exp.impact}</p>
        <div className="tag-list">{exp.stack.slice(0,expanded?exp.stack.length:7).map(t=><span key={t}>{t}</span>)}</div><h4>Selected contributions</h4>
        <ol className="contribution-list">{exp.project.slice(0,expanded?exp.project.length:3).map((text,i)=><motion.li key={text} initial={reduced?false:{opacity:0,x:25}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.1}} transition={{duration:reduced?0:.5,delay:reduced?0:Math.min(i*.07,.28)}}><span>{String(i+1).padStart(2,'0')}</span><p>{text}</p></motion.li>)}</ol>
        <button type="button" className="career-more" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded?'Show less':'Read all contributions'} <span>{expanded?'−':'+'}</span></button>
      </motion.article></AnimatePresence>
    </div>
    <div className="early-career" data-reveal="up"><h3>Internships</h3>{internshipData.map(item=><details key={item.company}><summary><span>{item.duration}</span><strong>{item.company}</strong><span>{item.role}</span><b>+</b></summary><div><p>{item.project}</p><div className="tag-list">{item.stack.map(t=><span key={t}>{t}</span>)}</div></div></details>)}</div>
  </section>;
}
