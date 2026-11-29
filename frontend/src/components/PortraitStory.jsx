import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import useMotionPreference from './useMotionPreference';
import ParticleField from './ParticleField';

export default function PortraitStory() {
  const target = useRef(null);
  const reduced = useMotionPreference();
  const [mobile, setMobile] = useState(false);
  const [chapter, setChapter] = useState(0);
  useEffect(() => {
    const media = matchMedia('(max-width: 760px)');
    const update = () => setMobile(media.matches);
    update(); media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, .15, .46, .8, 1], mobile ? ['15vw','15vw','0vw','-24vw','-24vw'] : ['25vw','25vw','0vw','-25vw','-25vw']);
  const y = useTransform(scrollYProgress, [0, .46, .8, 1], mobile ? ['22vh','10vh','25vh','25vh'] : ['6vh','28vh','4vh','4vh']);
  const scale = useTransform(scrollYProgress, [0, .18, .46, .82, 1], mobile ? [1,1,1.5,.72,.72] : [1,1,1.36,.8,.8]);
  const rotate = useTransform(scrollYProgress, [0,.46,.82,1], [-5,0,4,4]);
  const introOpacity = useTransform(scrollYProgress, [0,.15,.32], [1,1,0]);
  const introY = useTransform(scrollYProgress, [0,.32], [0,-80]);
  const bioOpacity = useTransform(scrollYProgress, [.58,.78,1], [0,1,1]);
  const bioY = useTransform(scrollYProgress, [.58,.8], [45,0]);
  const nameOpacity = useTransform(scrollYProgress, [0,.26,.4,.58,.77,1], [0,0,1,1,0,0]);
  const nameScale = useTransform(scrollYProgress, [.25,.65], [.85,1.08]);
  const cardOpacity = useTransform(scrollYProgress, [0,.2,.37,.72,1], [1,1,.1,.7,.7]);
  useMotionValueEvent(scrollYProgress, 'change', value => setChapter(value > .6 ? 1 : 0));

  return <section ref={target} className={`portrait-story ${reduced ? 'story-static' : ''}`} aria-label="Introduction to Vinodh">
    <div className="portrait-stage">
      <ParticleField />
      <motion.div className="story-intro studio-wrap" style={reduced ? undefined : { opacity: introOpacity, y: introY }} inert={!reduced && chapter === 1}>
        <div className="studio-kicker"><span className="tiny-cross">✳</span> FREELANCE WEB, APP & AI DEVELOPER</div>
        <h1>Websites.<br/><span>Apps & AI.</span></h1>
        <p>I’m Vinodh. I build websites, web apps and AI tools. I work at Oracle, teach programming and mentor students.</p>
        <div className="studio-actions"><a className="studio-button" href="#contact">Start a project <span>↗</span></a><a className="studio-text-link" href="#projects">View my work <span>↓</span></a></div>
        <div className="hero-proof"><span>ENGINEERING EXPERIENCE</span><strong>ORACLE</strong><i/><strong>Deloitte<span>.</span></strong></div>
      </motion.div>
      <motion.div className="story-name" aria-hidden="true" style={reduced ? {opacity:0} : {opacity:nameOpacity,scale:nameScale}}>VINODH<span>KUMAR R</span></motion.div>
      <motion.div className="story-portrait" style={reduced ? undefined : { x, y, scale }}>
        <motion.div className="portrait-paper" aria-hidden="true" style={reduced ? undefined : {rotate,opacity:cardOpacity}}><span>WEB DEVELOPMENT / APPLIED AI</span></motion.div>
        <Image src="/media/vinodh-cutout.png" alt="Vinodh Kumar R" width={1254} height={1254} preload sizes="(max-width: 760px) 80vw, 55vw" className="portrait-cutout"/>
        <div className="portrait-signature" aria-hidden="true">Vinodh<span>DEVELOPER & EDUCATOR</span></div>
      </motion.div>
      <motion.div id="about" className="story-bio" style={reduced ? undefined : {opacity:bioOpacity,y:bioY}} inert={!reduced && chapter === 0}>
        <span className="studio-kicker">ENGINEERING BACKGROUND</span>
        <h2>Oracle now.<br/><em>Deloitte before.</em></h2>
        <p>At Oracle, I work on SQL model tuning, telemetry analytics and OCI network validation. At Deloitte, I built AWS security pipelines, dashboards and Bedrock knowledge retrieval.</p>
        <p>I also take on freelance websites, web apps and AI integrations, and teach through guest lectures and mentoring.</p>
        <a className="studio-text-link" href="#services">What I can build for you <span>↘</span></a>
      </motion.div>
      <div className="story-bottom"><span>BASED IN BENGALURU, INDIA</span><a href="#services">SCROLL TO EXPLORE <span>↓</span></a><span className="story-pagination"><b>{chapter === 0 ? '01' : '02'}</b> / 02</span></div>
    </div>
  </section>;
}
