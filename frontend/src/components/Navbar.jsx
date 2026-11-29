import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaMoon, FaSun, FaTimes, FaArrowRight } from 'react-icons/fa';

const sections = [
  ['home', 'Home'], ['services', 'Services'], ['projects', 'Selected work'],
  ['mentoring', 'Topmate'], ['courses', 'Learning'], ['instructor', 'Guest lectures'], ['skills', 'Skills'], ['certifications', 'Certifications'], ['awards', 'Awards'], ['experience', 'Experience'], ['contact', 'Contact'],
];
const desktop = ['services','projects','mentoring','instructor'];

export default function Navbar({ theme, onToggleTheme }) {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  useEffect(() => {
    let frame;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let current = 'home';
        sections.forEach(([id]) => {
          if (document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight * .35) current = id;
        });
        setActive(current);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); };
  }, []);
  useEffect(() => {
    const element = dialog.current;
    if (open) element.showModal();
    else element.close();
    const previous = document.body.style.overflow;
    if (open) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [open]);
  return <>
    <header className="studio-header">
      <a className="studio-wordmark" href="#home" aria-label="Vinodh Kumar, home"><span>vk<span>✳</span></span><small>VINODH KUMAR R<br/><span>FREELANCE DEVELOPER & EDUCATOR</span></small></a>
      <nav aria-label="Main navigation" className="desktop-nav">
        {sections.filter(([id]) => desktop.includes(id)).map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
          {active === id && <motion.span className="nav-indicator" layoutId="active-navigation" transition={{ type: 'spring', stiffness: 350, damping: 30 }} />}
          <span>{label}</span>
        </a>)}
      </nav>
      <div className="nav-tools">
        <a href="#contact" className="nav-project">Let’s talk <span>↗</span></a>
        <button type="button" className="icon-button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <FaSun /> : <FaMoon />}</button>
        <button type="button" className="icon-button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="site-menu"><FaBars /></button>
      </div>
    </header>
    <dialog ref={dialog} id="site-menu" className="navigation-dialog" onCancel={() => setOpen(false)} onClose={() => setOpen(false)} onClick={e => { if (e.target === dialog.current) setOpen(false); }} aria-label="All sections">
      <div className="navigation-panel">
        <div className="menu-top"><span>SECTIONS</span><button autoFocus type="button" className="icon-button" onClick={() => setOpen(false)} aria-label="Close menu"><FaTimes /></button></div>
        <nav aria-label="All sections">{sections.map(([id, label], i) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}><span className="menu-number">{String(i + 1).padStart(2, '0')}</span>{label}<FaArrowRight /></a>)}</nav>
      </div>
    </dialog>
  </>;
}
