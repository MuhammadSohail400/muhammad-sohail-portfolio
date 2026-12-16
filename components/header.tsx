'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { menuPanel } from '@/components/motion/variants';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { site } from '@/lib/site';

const MOBILE_NAV_ID = 'mobile-navigation';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const projectsHref = `${basePath}/#projects`;
const links = [{href:'/',label:'Home'},{href:'/about',label:'About'},{href:'/#projects',label:'Projects'},{href:'/experience',label:'Experience'},{href:'/certifications',label:'Certifications'},{href:'/contact',label:'Contact'}];
export default function Header() {
  const [open,setOpen] = useState(false); const path = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  useEffect(()=>{
    const el=headerRef.current; if(!el) return;
    const update=()=>{ const next = window.scrollY>8 ? 'true':'false'; if(el.dataset.scrolled!==next) el.dataset.scrolled=next; };
    update();
    window.addEventListener('scroll',update,{passive:true});
    return ()=>window.removeEventListener('scroll',update);
  },[]);
  const isActive = (href:string) => path===href || (href==='/#projects' && path.startsWith('/projects'));
  useEffect(()=>{
    if(!open) return;
    const onKey=(e:KeyboardEvent)=>{ if(e.key==='Escape') setOpen(false); };
    document.addEventListener('keydown',onKey);
    return ()=>document.removeEventListener('keydown',onKey);
  },[open]);
  return <header ref={headerRef} className="site-header" data-scrolled="false" data-menu={open?'open':undefined}><div className="nav-wrap">
    <Link href="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-mark">MS<span>.</span></span><span className="brand-name">Muhammad Sohail<small>SOFTWARE & AI ENGINEER</small></span></Link>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(link=>link.href==='/#projects'
      ? <a key={link.href} href={projectsHref} className={isActive(link.href) ? 'active':''} aria-current={isActive(link.href) ? 'page' : undefined}>{link.label}</a>
      : <Link key={link.href} href={link.href} className={isActive(link.href) ? 'active':''} aria-current={isActive(link.href) ? 'page' : undefined}>{link.label}</Link>)}</nav>
    <div className="nav-actions"><Link href="/contact" className="button button-small">Let&apos;s Talk <ArrowUpRight size={15}/></Link><button className="menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls={MOBILE_NAV_ID} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
  </div><AnimatePresence>{open&&<m.nav id={MOBILE_NAV_ID} className="mobile-nav" aria-label="Mobile navigation" variants={menuPanel} initial="closed" animate="open" exit="closed">{links.map(link=>link.href==='/#projects'
    ? <a key={link.href} href={projectsHref} onClick={()=>setOpen(false)} className={isActive(link.href)?'active':''} aria-current={isActive(link.href) ? 'page' : undefined}>{link.label}</a>
    : <Link key={link.href} href={link.href} onClick={()=>setOpen(false)} className={isActive(link.href)?'active':''} aria-current={isActive(link.href) ? 'page' : undefined}>{link.label}</Link>)}<div className="mobile-social"><a href={site.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a></div></m.nav>}</AnimatePresence></header>;
}
