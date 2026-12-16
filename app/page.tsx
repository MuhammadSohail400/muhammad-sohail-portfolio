import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import SectionHeading from '@/components/section-heading';
import ProjectCard from '@/components/project-card';
import HeroVisual from '@/components/hero-3d/hero-visual';
import HeroShell from '@/components/hero/hero-shell';
import SplitWords from '@/components/hero/split-words';
import { intro } from '@/components/hero/intro';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/reveal';
import { projects, site } from '@/lib/site';
import SkillsExplorer from '@/components/skills/skills-explorer';
import DeveloperTerminal from '@/components/terminal/developer-terminal';
import CertificationCollection from '@/components/certifications/certification-collection';
import { getPublicAssetPath } from '@/lib/assets';

export default function Home(){return <>
<HeroShell>
  <div className="hero-grid" />
  <div className="container hero-inner">
    <div className="hero-copy">
      <div className="availability" data-intro="pop" style={intro(120, 600)}><span className="pulse" /> OPEN TO JUNIOR AI & FULL-STACK ROLES</div>
      <p className="hero-overline" data-intro="clip" style={intro(240, 650)}>HELLO, I&apos;M</p>
      <h1>
        <span className="hero-line" data-intro="clip" style={intro(340, 800)}>Muhammad</span><br />
        <span className="hero-line" data-intro="clip" style={intro(540, 800)}><span className="hero-name">Sohail<span className="accent-dot">.</span></span></span>
      </h1>
      <h2 data-intro="rise" style={intro(800, 650)}>Junior AI Engineer <b>|</b> Full-Stack Developer</h2>
      <p className="hero-description"><SplitWords text="I build modern web applications and explore intelligent systems through AI engineering, LLM applications, and automation." /></p>
      <div className="hero-actions">
        <Link href="#projects" className="button" data-intro="rise" style={intro(1250)}>View Projects <ArrowDown size={16} /></Link>
        <Link href="/contact" className="button button-outline" data-intro="rise" style={intro(1340)}>Contact Me <ArrowUpRight size={16} /></Link>
        <a href={getPublicAssetPath('/resume.pdf')} target="_blank" rel="noreferrer" className="button button-outline" aria-label="Open resume PDF in a new tab" data-intro="rise" style={intro(1430)}>Resume <Download size={16} /></a>
      </div>
      <div className="hero-social">
        <a href={site.github} target="_blank" rel="noreferrer" data-intro="rise" style={intro(1480)}><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
        <a href={site.linkedin} target="_blank" rel="noreferrer" data-intro="rise" style={intro(1560)}><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
      </div>
    </div>
    <HeroVisual />
  </div>
  <div className="hero-foot container">
    <span>BSCS · 5TH SEMESTER</span><span>AI ENGINEERING / FULL-STACK</span>
    <a href="#projects">SCROLL TO EXPLORE <ArrowDown size={13} /></a>
  </div>
</HeroShell>
<section className="section container" id="projects"><SectionHeading eyebrow="SELECTED WORK" title="Featured Projects" description="Full-stack web applications and backend architectures built through internship and academic engineering work."/><Stagger className="project-grid">{projects.map(project=><ProjectCard key={project.slug} project={project}/>)}</Stagger><Reveal className="section-bottom"><span>03 PROJECTS / SELECTED WORK</span><Link href="/experience" className="text-link">Explore my journey <ArrowRight size={16}/></Link></Reveal></section>
<SkillsExplorer />
<section className="section container about-preview"><Reveal className="about-preview-left"><SectionHeading eyebrow="A LITTLE ABOUT ME" title="Engineering with curiosity. Building with purpose."/><Link href="/about" className="button button-outline">More About Me <ArrowUpRight size={16}/></Link></Reveal><Stagger className="about-preview-right" delay={0.08}><StaggerItem as="p">I&apos;m Muhammad Sohail, a Computer Science student at Mohammad Ali Jinnah University. My primary interest lies at the intersection of AI Engineering and Full-Stack Development.</StaggerItem><StaggerItem as="p">From designing modular backend APIs and authentication flows to exploring LLM applications, RAG pipelines, and AI agents, I enjoy turning ideas into practical software.</StaggerItem><StaggerItem className="about-facts"><div><span>EDUCATION</span><b>BSCS · 5th Semester</b></div><div><span>PRIMARY TRACK</span><b>Full-Stack & Backend</b></div><div><span>GROWTH FOCUS</span><b>AI Engineering & LLMs</b></div></StaggerItem></Stagger></section>
<section className="section container home-certifications" aria-label="Certifications and credentials">
  <div className="home-certifications-heading">
    <SectionHeading eyebrow="VERIFIED LEARNING" title="Certifications & Credentials" description="A transparent record of professional credentials, published only when the original certificate or issuer can be verified." />
    <Link href="/certifications" className="text-link">View all certifications <ArrowRight size={16}/></Link>
  </div>
  <CertificationCollection compact />
</section>
<DeveloperTerminal />
<section className="cta-band"><Reveal className="container cta-inner"><div><span className="eyebrow"><i/> HAVE A PROJECT OR OPPORTUNITY?</span><h2>Let&apos;s build something<br/><em>meaningful.</em></h2></div><Link href="/contact" className="button">Get in Touch <ArrowUpRight size={17}/></Link></Reveal></section>
</>}
