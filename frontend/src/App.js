'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import useMotionPreference from './components/useMotionPreference';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PortraitStory from './components/PortraitStory';
import Services from './sections/Services';
import SelectedWork from './sections/SelectedWork';
import Mentoring from './sections/Mentoring';
import Learning from './sections/Learning';
import ProfileArchive from './sections/ProfileArchive';
import Experience from './sections/Experience';
import Contact from './sections/Contact';

const Chatbot = dynamic(() => import('./components/Chatbot'), { ssr: false });
export default function Portfolio() {
  const [theme, setTheme] = useState('light');
  const [service,setService] = useState('Website design & development');
  const [ready, setReady] = useState(false);
  const reduceMotion = useMotionPreference();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    try {
      const saved = localStorage.getItem('portfolio-studio-theme');
      if (saved === 'light' || saved === 'dark') setTheme(saved);
    } catch { /* Storage may be unavailable in private browsing. */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('portfolio-studio-theme', theme); } catch { /* Optional preference. */ }
  }, [theme, ready]);
  useEffect(() => {
    const seen = new WeakSet();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.revealed = 'true';
        observer.unobserve(entry.target);
      }
    }, { threshold: .08, rootMargin: '0px 0px -7% 0px' });
    const track = () => {
      document.querySelectorAll('[data-reveal]').forEach(element => {
        if (seen.has(element)) return;
        seen.add(element);
        if (element.getBoundingClientRect().top < innerHeight * .9) element.dataset.revealed = 'true';
        else observer.observe(element);
      });
    };
    track();
    document.documentElement.dataset.motionReady = 'true';
    const mutations = new MutationObserver(track);
    mutations.observe(document.getElementById('main-content'), { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutations.disconnect();
      delete document.documentElement.dataset.motionReady;
    };
  }, []);

  return (
    <MotionConfig reducedMotion={reduceMotion?'always':'never'} transition={{ duration: reduceMotion ? 0 : .6, ease: [.22, 1, .36, 1] }}>
      <div className={`studio-portfolio theme-${theme}`}>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <motion.div className="reading-progress" style={{ scaleX: reduceMotion ? scrollYProgress : progress }} aria-hidden="true" />
        <Navbar theme={theme} onToggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} />
        <main id="main-content" tabIndex={-1}>
          <div id="home"><PortraitStory/></div>
          <Services onInquiry={setService}/>
          <SelectedWork/>
          <Mentoring/>
          <Learning/>
          <div id="experience" className="studio-experience"><Experience/></div>
          <ProfileArchive/>
          <div id="contact"><Contact service={service} onServiceChange={setService}/></div>
        </main>
        <Footer />
        <Chatbot />
      </div>
    </MotionConfig>
  );
}
