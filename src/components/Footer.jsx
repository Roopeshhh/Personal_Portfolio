import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';
export default function Footer() { const {personal}=portfolioData; return <footer className="site-footer"><Reveal><div className="page-width footer-inner"><span>© {new Date().getFullYear()} {personal.name}</span><span>Designed & built with care.</span><div className="footer-links"><a href={personal.socials.github} aria-label="GitHub" target="_blank" rel="noreferrer">GH</a><a href={personal.socials.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">in</a><a href="#about" aria-label="Back to top"><ArrowUp size={17}/></a></div></div></Reveal></footer>; }
