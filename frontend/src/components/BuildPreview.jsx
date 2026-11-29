import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { capabilitySkills } from '../data/skills';

const NetworkStage = dynamic(() => import('./NetworkStage'), { ssr: false });

export default function BuildPreview({ progress, reduced, service }) {
  const [active, setActive] = useState('overview');
  const [skillDomain, setSkillDomain] = useState('web');
  const [blueprint, setBlueprint] = useState(false);
  const [paused, setPaused] = useState(false);
  const panelRef = useRef(null);
  const previousService = useRef(service);
  const selectComponent = useCallback(key => { setActive(key); setSkillDomain(key); }, []);
  useEffect(() => {
    if (previousService.current !== service && service !== null) selectComponent(['web', 'web', 'ai'][service]);
    previousService.current = service;
  }, [service, selectComponent]);
  useEffect(() => { if (panelRef.current) panelRef.current.scrollTop = 0; }, [skillDomain]);
  const focus = capabilitySkills.find(item => item.key === skillDomain);

  return <section className="build-preview" id="skills" aria-labelledby="network-skills-heading">
    <div className="build-preview-heading"><div><span className="studio-kicker">SKILLS & TOOLS</span><h3 id="network-skills-heading">Tools I use.</h3></div><p>Choose a category or select a part of the model<br/>to see the tools behind my work.</p></div>
    <div className="network-access" role="group" aria-label="Skill categories">{capabilitySkills.map(item => <button type="button" key={item.key} className="build-network-node" aria-label={`Explore ${item.label}`} aria-pressed={skillDomain === item.key} aria-controls="network-skills-panel" onClick={() => selectComponent(item.key)}>{item.label}<span>↗</span></button>)}</div>
    <div className="network-workspace">
      <div className="build-window">
        <NetworkStage active={active} onSelect={selectComponent} blueprint={blueprint} paused={paused} reduced={reduced} progress={progress}/>
        <div className="network-stage-note"><span>EXPLORE THE CONNECTED SYSTEM</span><small><span className="network-drag-hint">Drag to orbit · </span>Select a component</small></div>
        <div className="network-toolbar">
          <button type="button" onClick={() => setActive('overview')} aria-pressed={active === 'overview'}>Overview ↗</button>
          <button type="button" onClick={() => setBlueprint(value => !value)} aria-pressed={blueprint}>Blueprint {blueprint ? 'on' : 'off'}</button>
          {!reduced && <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? 'Resume motion' : 'Pause motion'}</button>}
        </div>
      </div>
      <div className="network-skills-panel build-network-detail" id="network-skills-panel" role="region" aria-labelledby="selected-skill-heading" ref={panelRef} tabIndex={0}>
        <div className="network-skill-heading" aria-live="polite"><span>TOOLKIT / {focus.label.toUpperCase()}</span><h4 id="selected-skill-heading">{focus.detail}</h4><p>{focus.copy}</p></div>
        <div className="network-skill-groups">{focus.groups.map(group => <section key={group.title}><h5>{group.title}</h5><ul>{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></section>)}</div>
        <a href="#projects" className="network-skills-work">See these tools in selected work <span>↗</span></a>
      </div>
    </div>
  </section>;
}
