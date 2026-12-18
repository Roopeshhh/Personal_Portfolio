import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Hero() {
  const { personal } = portfolioData;
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  return <section id="about" className="hero page-width">
    <div className="hero-copy">
      <p className="eyebrow"><span className="availability-dot" /> {personal.availability}</p>
      <h1 className="hero-stagger"><span>Thoughtful</span><span>software,</span><em>built to work</em><span>and built to last.</span></h1>
      <Reveal delay={120}><p className="hero-intro">{personal.bio}</p></Reveal>
      <div className="hero-links"><a className="button-primary" href="#projects">Selected work <ArrowDownRight size={17}/></a><a className="text-link" href={personal.resumeUrl} target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={15}/></a></div>
      <div className="hero-location"><MapPin size={15}/>{personal.location}<span>·</span>{personal.experienceYears} experience</div>
    </div>
    <Reveal className="hero-photo-wrap" delay={180}><div className={`photo-frame ${imageLoaded ? 'image-loaded' : ''}`}><div className="photo-skeleton" aria-hidden="true" />{!imageFailed && <img src={personal.avatarUrl} alt={`${personal.name}, software engineer`} width="640" height="800" loading="eager" decoding="async" fetchPriority="high" onLoad={() => setImageLoaded(true)} onError={() => { setImageFailed(true); setImageLoaded(true); }} />}<span className="photo-index">01 / ABOUT</span></div><p className="photo-note">Frontend craft. Backend thinking.<br/>A practical approach to both.</p></Reveal>
    <a className="hero-scroll" href="#projects" aria-label="Scroll to selected work"><span>Scroll to explore</span><ArrowDownRight size={16}/></a>
  </section>;
}
