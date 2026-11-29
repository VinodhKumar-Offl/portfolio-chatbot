import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import ProjectStudyVisual from '../components/ProjectStudyVisual';

const projects = [
  {
    title: "Portfolio assistant",
    eyebrow: "CURRENT PROJECT / APPLIED AI",
    
    description:
      "This site includes a Gemini assistant that answers questions about my work using my resume and curated profile context. An earlier version used AWS Lex and Bedrock.",
    outcome:
      "The assistant uses LangChain and a Node/Express API to put the profile context into each answer.",
    techStack: [
      "Gemini",
      "LangChain",
      "Express",
      "Next.js",
      "NodeJS",
      "Tailwind CSS",
      "PDF context",
    ],
    link: "https://vinodhkumar.netlify.app",
    cta: "View Live",
  },
  {
    title: "Trash Classification",
    eyebrow: "Computer Vision",
    
    description:
      "A computer vision project that classifies waste images into disposal categories.",
    outcome:
      "Built with Flask, TensorFlow/Keras, and OpenCV. The source and setup are on GitHub.",
    techStack: [
      "HTML",
      "CSS",
      "Flask (Python)",
      "Machine Learning (Keras, TensorFlow)",
      "OpenCV",
      "NumPy",
    ],
    visual: 'waste',
    link: "https://github.com/VinodhKumar-Offl/Trashnet",
    cta: "View GitHub",
  },
  {
    title: "Driver Drowsiness Detection",
    eyebrow: "Safety AI",
    
    description:
      "A real-time video workflow that uses facial landmarks to detect signs of driver drowsiness.",
    outcome:
      "Combines facial landmark tracking with alertness thresholds to flag possible drowsiness.",
    techStack: [
      "Python",
      "OpenCV",
      "dlib",
      "NumPy",
      "Machine Learning (Classification, Regression trees)",
    ],
    visual: 'drowsiness',
    link: "https://github.com/VinodhKumar-Offl/Driver-Drowsiness-detection",
    cta: "View GitHub",
  },
  {
    title: "Face Recognition",
    eyebrow: "Recognition Pipeline",
    
    description:
      "A Python face recognition pipeline using landmark detection and feature extraction.",
    outcome:
      "Uses OpenCV, dlib, face_recognition, and scikit-learn for image processing and recognition.",
    techStack: ["Python", "OpenCV", "NumPy", "dlib", "face_recognition", "scikit-learn"],
    visual: 'face',
    link: "https://github.com/VinodhKumar-Offl/Face-Recognition",
    cta: "View GitHub",
  },
];


export default function Projects(){const [filter,setFilter]=useState('All');const visible=projects.filter((p,i)=>filter==='All'||(filter==='Applied AI'?i===0:i>0));return <section className="portfolio-section domain-section"><SectionHeading number="03" label="SELECTED WORK" title="Projects." description="This portfolio assistant and three computer vision projects from my earlier work."/>
<div className="project-filters" role="group" aria-label="Project filters" data-reveal="up">{['All','Applied AI','Computer vision'].map(f=><button type="button" key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}<span>{visible.length} projects</span></div>
<motion.div className="project-showcase" key={filter} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.4}}>{visible.map(p=><article key={p.title} data-reveal="up" className={'project-feature '+(p===projects[0]?'project-flagship':'')}><div className="project-visual">{p===projects[0]?<div className="assistant-preview"><div className="terminal-bar"><i/><i/><i/><span>portfolio-assistant</span></div><p className="prompt-bubble">What has Vinodh built on AWS?</p><div className="answer-bubble"><span>QUESTION → PROFILE CONTEXT → GEMINI</span><strong>Ask about my work.</strong><p>Answers based on resume and profile notes</p></div><div className="assistant-stack"><span>Profile context</span><b>→</b><span>Gemini</span><b>→</b><span>Answer</span></div></div>:<ProjectStudyVisual kind={p.visual}/>}</div><div className="project-body"><span className="section-eyebrow">{p.eyebrow}</span><h3>{p.title}</h3><p>{p.description}</p><details><summary>Implementation notes +</summary><p>{p.outcome}</p></details><div className="tag-list">{p.techStack.map(t=><span key={t}>{t}</span>)}</div><a href={p.link} target="_blank" rel="noopener noreferrer">{p.cta} <span>↗</span></a></div></article>)}</motion.div></section>}
