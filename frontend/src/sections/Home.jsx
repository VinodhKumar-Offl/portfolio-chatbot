import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaDownload, FaGithub, FaLinkedin } from 'react-icons/fa';
import QuietScene from '../components/QuietScene';
import LightSystemDiagram from '../components/LightSystemDiagram';

const views = [
  { name: 'Overview', label: '01 / INTRODUCTION', title: 'Cloud systems.', emphasis: 'Built from real data.', description: 'I’m Vinodh, an engineer at Oracle. I build Python tools for telemetry and cloud policy checks. At Deloitte, I worked on AWS security data pipelines and applied AI.', detail: 'Oracle / Associate Advanced Services Engineer · Formerly Deloitte', href: '#projects' },
  { name: 'Cloud', label: '02 / CLOUD SECURITY', title: 'Cloud security.', emphasis: 'From logs to answers.', description: 'At Deloitte, I helped bring findings from AWS and security tools into Security Lake. At Oracle, I validate OCI network flows against NSG rules.', detail: 'AWS Glue · OCSF · Security Lake · OCI VCN', href: '#experience' },
  { name: 'Intelligence', label: '03 / APPLIED AI', title: 'AI for specific', emphasis: 'engineering tasks.', description: 'I fine-tuned Qwen3-1.7B for Oracle SQL rewrites and evaluated syntax and estimated plan cost. I’ve also built Bedrock RAG workflows for technical knowledge.', detail: 'Qwen3 · LoRA / PEFT · Bedrock Knowledge Bases', href: '#experience' },
  { name: 'Connections', label: '04 / TELEMETRY', title: 'Infrastructure data.', emphasis: 'Ready to act on.', description: 'My Python work turns AIX, database, network, storage, and application telemetry into analytics, forecasts, APIs, and risk-scored recommendations.', detail: 'Python · Telemetry · Forecasting · REST APIs', href: '#experience' },
  { name: 'System map', label: '05 / PRACTICE AREAS', title: 'One practice.', emphasis: 'Several disciplines.', description: 'Cloud security, data engineering, applied AI, and software delivery are the threads running through my work at Oracle, Deloitte, and in personal projects.', detail: 'Explore the roles and projects below for the full detail.', href: '#about' },
];

export default function Home({ theme = 'dark' }) {
  const [view, setView] = useState(0);
  const [blueprint, setBlueprint] = useState(false);
  const current = views[view];
  return <section className="next-home cinematic-home">
    <div className="cinematic-hero">
      {theme === 'light' ? <LightSystemDiagram view={view} blueprint={blueprint} /> : <QuietScene view={view} blueprint={blueprint} />}
      <div className="cinematic-topline"><span>VINODH KUMAR R / PORTFOLIO</span><span>{theme === 'light' ? 'SELECT A WORKFLOW ↗' : 'INTERACTIVE SYSTEM VIEW ↗'}</span></div>
      <div className="cinematic-copy">
        <div className="hero-person"><Image src="/media/profile.jpeg" alt="Vinodh Kumar R" width={36} height={36} preload className="portrait-photo" /><span>Cloud & AI Engineer<span>Currently at Oracle · Previously Deloitte</span></span></div>
        <div className="view-copy" aria-live="polite" aria-atomic="true">
          <motion.div key={view} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.55}}>
            <p className="scene-eyebrow">{current.label}</p>
            <h1>{current.title}<br /><em>{current.emphasis}</em></h1>
            <p className="next-hero-description">{current.description}</p>
          </motion.div>
        </div>
        <div className="hero-cta-row"><a href={current.href} className="primary-action">Explore my work <FaArrowRight /></a><a href="/VinodhKumar_Resume.pdf" download className="resume-action"><FaDownload /> Resume</a></div>
        <p className="view-detail">{current.detail}</p>
      </div>
      <div className="scene-side-label" aria-hidden="true">CLOUD / INTELLIGENCE / CONNECTIONS</div>
      <div className="scene-navigation">
        <div className="scene-nav-heading"><span>EXPLORE AN AREA</span><span>0{view+1} / 05</span></div>
        <div className="view-buttons" role="group" aria-label="Scene viewpoints">{views.map((item,index)=><button key={item.name} type="button" aria-pressed={view===index} onClick={()=>{setView(index);if(index===4)setBlueprint(true);else setBlueprint(false);}}><span>0{index+1}</span>{item.name}<span className="view-dot" /></button>)}</div>
        <button type="button" className="blueprint-button" aria-pressed={blueprint} onClick={()=>setBlueprint(v=>!v)}><span className="blueprint-icon">⌗</span> {blueprint?'Focused view':'System map'}<span>{blueprint?'ON':'OFF'}</span></button>
      </div>
      <div className="cinematic-bottom"><a href="#projects">SCROLL TO SELECTED WORK ↓</a><div className="hero-socials"><a href="https://www.linkedin.com/in/vinodhkumar-r/" target="_blank" rel="noopener noreferrer"><FaLinkedin /> LinkedIn ↗</a><a href="https://github.com/VinodhKumar-Offl" target="_blank" rel="noopener noreferrer"><FaGithub /> GitHub ↗</a></div></div>
    </div>
  </section>;
}
