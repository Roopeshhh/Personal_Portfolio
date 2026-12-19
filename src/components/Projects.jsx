import { Leaf, Activity, Clock3 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';

const art = { greenloop: 'project-art greenloop-art', vivafit: 'project-art vivafit-art' };
export default function Projects() {
  return <section id="projects" className="section"><div className="page-width">
    <Reveal><div className="section-heading"><div><span className="eyebrow">A few things in progress</span><h2>Selected work</h2></div><p>Two early stage product ideas exploring how thoughtful software can make everyday routines work a little better.</p></div></Reveal>
    <div className="project-list">{portfolioData.projects.map((project, i) => <Reveal key={project.id} delay={i * 100}><article className="project-row">
      <div className={`${art[project.id] || 'project-art'} project-visual`} role="img" aria-label={`Abstract design study for ${project.title.split(' — ')[0]}`}><div className="art-grid"/><div className="art-stamp">{project.id === 'greenloop' ? <Leaf/> : <Activity/>}<span>0{i+1}</span></div><span className="art-caption">DESIGN STUDY · {project.id === 'greenloop' ? 'URBAN SYSTEMS' : 'WELLNESS / DAILY'}</span><div className="art-shape"/></div>
      <div className="project-copy"><div className="project-meta"><span>0{i+1} / PERSONAL PROJECT</span><span className="status"><Clock3 size={13}/> {project.status === 'in-development' ? 'In development' : project.status}</span></div><h3>{project.title.split(' — ')[0]}</h3><p className="project-category">{project.category}</p><p className="project-description">{project.description}</p><div className="project-focus"><span className="eyebrow">Project notes</span><ul>{project.highlights.map((highlight, index) => <li key={index}>{highlight}</li>)}</ul></div><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><p className="project-note">{project.statusMessage}</p></div>
    </article></Reveal>)}</div>
  </div></section>;
}
