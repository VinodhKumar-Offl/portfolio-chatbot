import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import BuildPreview from '../components/BuildPreview';
import useMotionPreference from '../components/useMotionPreference';

const services = [
  { title:'Business & portfolio websites', label:'WEBSITES', copy:'A responsive site that explains your offer, shows your work and makes it easy to get in touch. I build with Next.js and add motion where it helps the page.', tags:['Design & development','Responsive layouts','Scroll & interaction design','Launch support'], inquiry:'Website design & development' },
  { title:'Web apps & dashboards', label:'WEB APPLICATIONS', copy:'Customer portals, dashboards, forms and API connections. I work through the user flow, then build the interface and the services behind it.', tags:['React & Next.js','Dashboards','API integrations','Forms & workflows'], inquiry:'Web application or dashboard' },
  { title:'AI assistants & automation', label:'AI & INTEGRATIONS', copy:'Chatbots that answer from your content, tools that find information and automations for repeated tasks. I connect the interface, model and data source, then test the answers.', tags:['Context-based assistants','Knowledge retrieval','Python automation','Cloud deployment'], inquiry:'AI assistant or integration' },
];

export default function Services({ onInquiry }) {
  const [active,setActive] = useState(0);
  const ref = useRef(null);
  const reduced = useMotionPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'end 40%'] });
  return <section ref={ref} className="studio-services studio-section" id="services">
    <div className="studio-wrap services-layout">
      <div className="services-intro" data-reveal="up"><span className="studio-kicker">01 / FREELANCE WORK</span><h2>Freelance<br/><em>web & AI work.</em></h2><p>I take on websites, web apps and AI integrations. Send me a short brief with the problem, audience and timeline.</p><a className="studio-text-link" href="#contact">Discuss your project <span>↗</span></a></div>
      <div className="service-list">{services.map((service,i)=><article key={service.title} className={active===i?'service-item active':'service-item'} data-reveal="up">
        <button type="button" className="service-toggle" aria-expanded={active===i} aria-controls={`service-${i}`} onClick={()=>setActive(active===i?null:i)}><span className="service-number">0{i+1}</span><span>{service.title}</span><b>{active===i?'−':'+'}</b></button>
        <AnimatePresence initial={false}>{active===i&&<motion.div id={`service-${i}`} className="service-description" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:reduced?0:.4,ease:[.22,1,.36,1]}}><div><p>{service.copy}</p><ul>{service.tags.map(tag=><li key={tag}>{tag}</li>)}</ul><a href="#contact" className="service-inquiry" onClick={()=>onInquiry(service.inquiry)}>Discuss a project <span>↗</span></a></div></motion.div>}</AnimatePresence>
      </article>)}</div>
      <BuildPreview progress={scrollYProgress} reduced={reduced} service={active}/>
    </div>
    <div className="practice-strip" aria-label="Design, development, interaction, deployment"><span>DESIGN</span><i>✳</i><span>DEVELOPMENT</span><i>✳</i><span>INTERACTION</span><i>✳</i><span>DEPLOYMENT</span><i>✳</i></div>
  </section>;
}
