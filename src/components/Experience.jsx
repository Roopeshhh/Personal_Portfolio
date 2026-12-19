import { ArrowUpRight, MapPin, GraduationCap, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';
export default function Experience() {
  const { experience, education, achievements } = portfolioData;
  return <section id="experience" className="section"><div className="page-width"><Reveal><div className="section-heading"><div><span className="eyebrow">A little context</span><h2>Experience & study</h2></div><p>What I’ve been working on, where I learned the fundamentals, and the communities I’ve learned alongside.</p></div></Reveal>
    <div className="experience-list">{experience.map((item,index) => <Reveal key={item.company} delay={index*90}><article className="experience-entry"><div className="experience-date">{item.period}</div><div><h3>{item.role}</h3><p className="experience-company">{item.company} <span>·</span> <MapPin size={14}/>{item.location}</p><p className="experience-summary">{item.summary}</p><ul>{item.responsibilities.map((line,i)=><li key={i}>{line}</li>)}</ul><div className="tag-list">{item.technologies.map(t=><span key={t}>{t}</span>)}</div></div></article></Reveal>)}</div>
    <div className="credentials"><Reveal><article><GraduationCap/><div><span className="eyebrow">Education</span><h3>{education.degree}</h3><p>{education.institution} · {education.location} · {education.grade}</p></div></article></Reveal>{achievements.map((ach,index)=><Reveal key={ach.credentialId} delay={index*80}><article><Award/><div><span className="eyebrow">{ach.category} · {ach.period}</span><h3>{ach.title}</h3><p>{ach.organization} · {ach.location}</p><p>{ach.description}</p><p className="credential-id">Credential ID: {ach.credentialId}</p><div className="tag-list">{ach.tags.map(tag=><span key={tag}>{tag}</span>)}</div><a className="text-link" href={ach.certificateUrl} target="_blank" rel="noreferrer">View certificate <ArrowUpRight size={14}/></a></div></article></Reveal>)}</div>
  </div></section>;
}
