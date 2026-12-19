import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
const navLinks = [['Work','#projects'],['About','#experience'],['Toolkit','#skills'],['Contact','#contact']];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const sections = ['projects', 'skills', 'experience', 'contact']
      .map(id => document.getElementById(id)).filter(Boolean);
    let frame = 0;
    const updateNavigation = () => {
      frame = 0;
      setScrolled(window.scrollY > 12);
      const activationLine = document.querySelector('.site-header')?.getBoundingClientRect().bottom + 96 || 172;
      const current = sections.filter(section => section.getBoundingClientRect().top <= activationLine).at(-1);
      const nextActive = current ? `#${current.id}` : '';
      setActive(previous => previous === nextActive ? previous : nextActive);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateNavigation);
    };
    updateNavigation();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('hashchange', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('hashchange', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  return <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}><nav className="page-width nav-inner" aria-label="Main navigation"><a className="wordmark" href="#about">{portfolioData.personal.name}<span> / developer</span></a><button className="menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><div id="primary-navigation" className={`nav-links ${open?'nav-open':''}`}>{navLinks.map(([label,href])=><a key={href} className={active===href?'active':''} aria-current={active===href?'location':undefined} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-resume" href={portfolioData.personal.resumeUrl} target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={14}/></a></div></nav></header>;
}
