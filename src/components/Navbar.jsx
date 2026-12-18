import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
const navLinks = [['Work','#projects'],['About','#experience'],['Toolkit','#skills'],['Contact','#contact']];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('projects');
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const sections = navLinks.map(([, href]) => document.querySelector(href)).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (visible) setActive(`#${visible.target.id}`);
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, .1, .25, .5] });
    sections.forEach(section => observer.observe(section));
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);
  return <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}><nav className="page-width nav-inner" aria-label="Main navigation"><a className="wordmark" href="#about">{portfolioData.personal.name}<span> / developer</span></a><button className="menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><div id="primary-navigation" className={`nav-links ${open?'nav-open':''}`}>{navLinks.map(([label,href])=><a key={href} className={active===href?'active':''} aria-current={active===href?'location':undefined} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-resume" href={portfolioData.personal.resumeUrl} target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={14}/></a></div></nav></header>;
}
