'use client';
import Link from 'next/link';
import { m, useReducedMotion, useSpring } from 'motion/react';
import { DURATION, EASE_STANDARD, fadeUp } from '@/components/motion/variants';
import { ArrowUpRight, ArrowRight, Github } from 'lucide-react';
import ProjectPreview from '@/components/projects/project-preview';
import type { projects } from '@/lib/site';
type Project = (typeof projects)[number];
const lift={y:-4,transition:{duration:DURATION.hover,ease:EASE_STANDARD}};
const TILT={stiffness:150,damping:22,mass:0.65};
export default function ProjectCard({project}:{project:Project}) {
  const reduceMotion=useReducedMotion();
  const rotateX=useSpring(0,TILT); const rotateY=useSpring(0,TILT);
  const onMove=(e:React.PointerEvent<HTMLElement>)=>{
    if(reduceMotion||e.pointerType!=='mouse'||!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const r=e.currentTarget.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width; const y=(e.clientY-r.top)/r.height;
    rotateY.set((x-.5)*4); rotateX.set(-((y-.5)*3));
    e.currentTarget.style.setProperty('--pointer-x',`${x*100}%`);
    e.currentTarget.style.setProperty('--pointer-y',`${y*100}%`);
  };
  const reset=(e:React.PointerEvent<HTMLElement>)=>{rotateX.set(0);rotateY.set(0);e.currentTarget.style.setProperty('--pointer-x','50%');e.currentTarget.style.setProperty('--pointer-y','50%');};
  const kind=project.number==='01'?'msn':project.number==='02'?'asora':'jobs';
  return <m.article className={`project-card project-card-${project.number}`} variants={fadeUp} whileHover={reduceMotion?undefined:lift} style={{rotateX,rotateY,transformPerspective:1100}} onPointerMove={onMove} onPointerLeave={reset}>
    <div className="project-card-visual"><ProjectPreview kind={kind}/><span className="project-visual-index">{project.number}</span></div>
    <div className="project-info"><div className="project-meta">{project.category}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.stack.map(item=><span key={item}>{item}</span>)}</div><div className="project-actions"><Link href={`/projects/${project.slug}`} className="text-link">View Case Study <ArrowRight size={16}/></Link><div>{project.live&&<a href={project.live} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`} className="hit-area"><ArrowUpRight size={17}/></a>}{project.github&&<a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub repository`} className="hit-area"><Github size={17}/></a>}</div></div></div>
  </m.article>;
}
