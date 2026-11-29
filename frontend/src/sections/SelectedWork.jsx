import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import useMotionPreference from '../components/useMotionPreference';
import Image from 'next/image';
import CountUp from '../components/CountUp';
import ParticleField from '../components/ParticleField';
import { FaRobot } from 'react-icons/fa';

const work = [
  {number:'01', title:'Portfolio with an AI assistant', type:'PERSONAL PROJECT', tags:'NEXT.JS / INTERACTION / GEMINI', description:'I built this site in Next.js and connected an assistant that answers questions about my work.', details:['Built the scroll interactions and responsive layouts.','Connected the assistant to my resume and profile context.'], kind:'portfolio'},
  {number:'02', title:'Cloud security dashboard', type:'DELOITTE / ENTERPRISE WORK', tags:'REACT / AWS ATHENA / SECURITY DATA', description:'A React dashboard for reviewing assets, ITSM records and vulnerability data in one place.', details:['Built interface views for security data and operational workflows.','Worked with Athena queries and AWS data pipelines behind the dashboard.'], kind:'dashboard'},
  {number:'03', title:'Oracle SQL model tuning', type:'ORACLE / ENGINEERING WORK', tags:'PYTHON / QWEN3 / LORA / ORACLE SQL', description:'I fine-tuned Qwen3-1.7B on 5,000 Oracle SQL training and evaluation examples, then checked the generated rewrites.', details:['Evaluated Oracle syntax and estimated plan cost; 40% of evaluated rewrites had lower estimated plan cost.','Exported the model to GGUF for local evaluation.'], kind:'sql'},
];

function WorkVisual({kind}) {
  const reduced = useMotionPreference();
  if(kind==='portfolio') return <div className="work-preview preview-portfolio"><div className="preview-browser"><i/><i/><i/><span>vinodh / personal portfolio</span><b>↗</b></div><div className="mini-portfolio"><span>DESIGN + DEVELOPMENT</span><strong>Websites.<br/><em>Apps & AI.</em></strong><div className="mini-lime"/><Image src="/media/vinodh-cutout.png" alt="" width={500} height={500} sizes="(max-width: 760px) 50vw, 30vw"/><small>NEXT.JS + GEMINI ↗</small></div><div className="preview-assistant"><span><FaRobot aria-hidden="true"/></span><div><strong>AI assistant on this site</strong><small>Ask about my projects and experience.</small></div><b>↗</b></div></div>;
  if(kind==='dashboard') return <div className="work-preview preview-dashboard"><div className="preview-browser"><i/><i/><i/><span>cloud security / interface study</span></div><div className="dashboard-layout"><aside><span>◈</span><i/><i/><i/><i/></aside><div><div className="dashboard-heading"><span>Security overview</span><small>Assets · Findings · Tickets</small></div><div className="dashboard-modules"><div><span>ASSET VISIBILITY</span><strong>Inventory</strong><div className="mini-bars">{[45,72,54,83,66,92,74,57,88].map((h,i)=><motion.i key={i} style={{height:h+'%',transformOrigin:'50% 100%'}} initial={reduced?false:{scaleY:0}} whileInView={{scaleY:1}} viewport={{once:true}} transition={{duration:reduced?0:.7,delay:reduced?0:i*.07}}/>)}</div></div><div><span>VULNERABILITY DATA</span><div className="dashboard-ring"><b>Review<br/>by priority</b></div></div></div><div className="dashboard-table">{['AWS Config','Inspector','Prisma Cloud'].map((name,i)=><div key={name}><span>{name}</span><i/><small>{['Ingest','Normalize','Query'][i]}</small></div>)}</div></div></div><span className="preview-caption">Illustrative interface · no client data</span></div>;
  return <div className="work-preview preview-sql"><div className="preview-browser"><i/><i/><i/><span>oracle-sql / model workflow</span></div><div className="sql-visual"><ParticleField/><span>TRAIN → REWRITE → EVALUATE</span><strong>Oracle SQL<br/><em>rewrite checks.</em></strong><div className="sql-workflow"><div><b><CountUp value={5000}/></b><small>SQL examples<br/>for training & evaluation</small></div><span>↗</span><div><b>Qwen3</b><small>LoRA / PEFT<br/>GGUF export</small></div></div><div className="sql-checks"><span>✓ Oracle syntax</span><span>✓ Estimated plan cost</span></div></div></div>;
}

function WorkCard({item,index}) {
  const ref=useRef(null); const reduced=useMotionPreference();
  const {scrollYProgress}=useScroll({target:ref,offset:['start 18%','end 12%']});
  const scale=useTransform(scrollYProgress,[0,1],[1,.94]);
  return <div ref={ref} className="work-card-track"><motion.article className={'work-card work-'+item.kind} style={reduced?undefined:{scale}} initial={reduced?false:{x:index%2?65:-65,rotateZ:index%2?2:-2}} whileInView={{x:0,rotateZ:0}} viewport={{once:true,amount:.15}} transition={{duration:reduced?0:.8,ease:[.22,1,.36,1]}}>
    <div className="work-card-copy"><span className="work-number">{item.number} <i>/</i> SELECTED WORK</span><div><span className="studio-kicker">{item.type}</span><h3>{item.title}</h3><p>{item.description}</p></div><div className="work-card-details"><span className="work-detail-label">WHAT I WORKED ON</span><ul>{item.details.map(detail=><li key={detail}>{detail}</li>)}</ul><span className="work-tags">{item.tags}</span></div></div><motion.div className="work-preview-motion" style={reduced?{opacity:1,clipPath:'none',y:0}:undefined} initial={reduced?false:{clipPath:"inset(0 0 35% 0 round 12px)",y:40,opacity:.4}} whileInView={reduced?undefined:{clipPath:"inset(0 0 0% 0 round 12px)",y:0,opacity:1}} viewport={{once:true,amount:.2}} transition={{duration:reduced?0:.9,delay:reduced?0:.12}}><WorkVisual kind={item.kind}/></motion.div>
  </motion.article></div>;
}

export default function SelectedWork(){return <section className="studio-work studio-section" id="projects"><div className="studio-wrap"><div className="studio-section-heading" data-reveal="up"><div><span className="studio-kicker">02 / SELECTED WORK</span><h2>Selected work.<br/><em>My role in each.</em></h2></div><p>A live portfolio, a security dashboard and Oracle SQL model work. Each case explains what I contributed.</p></div><div className="work-stack">{work.map((item,index)=><WorkCard key={item.number} item={item} index={index}/>)}</div><div className="earlier-projects" data-reveal="up"><span className="studio-kicker">EARLIER PROJECTS / COMPUTER VISION</span>{[
    ['Trash classification','TensorFlow · Flask','Classified waste images and served predictions through a Flask interface.'],
    ['Driver drowsiness detection','OpenCV · dlib','Used facial landmarks to identify signs of driver drowsiness.'],
    ['Face recognition','Python · facial landmarks','Built a face recognition prototype using facial landmark detection.'],
  ].map(([name,tech,detail])=><article key={name}><strong>{name}</strong><p>{detail}</p><span>{tech}</span></article>)}</div></div></section>}
