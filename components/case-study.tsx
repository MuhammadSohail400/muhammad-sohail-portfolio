import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, CheckCircle2, CircleDashed } from 'lucide-react';
import { projects, site } from '@/lib/site';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/reveal';
import ProjectPreview from '@/components/projects/project-preview';

type Feature = { title: string; description: string };
type Layer = { label: string; title: string; detail: string };
const caseData: Record<string, { overview: string; purpose: string; facts: [string,string][]; features: Feature[]; layers: Layer[]; stack: [string,string[]][]; process: [string,string,string][]; reflection: string; challenge: string }> = {
  'msn-academy-lms': {
    overview: 'MSN Academy LMS is a web-based learning management system built as an internship project for MSN Academy in collaboration with Novik Edge. It brings course delivery, student authentication, local payments, assessments, and credential verification into one platform.',
    purpose: 'The backend coordinates secure enrollment, local PKR payment methods, examinations, and verifiable certificates through modular REST APIs backed by MongoDB Atlas.',
    facts: [['COLLABORATION','MSN Academy × Novik Edge'],['ENGAGEMENT','Internship project'],['PRIMARY CONTRIBUTION','Backend REST APIs & modular architecture'],['DATABASE','MongoDB Atlas']],
    features: [
      {title:'Modular REST APIs',description:'Backend endpoints organized by domain module to keep responsibilities separated and maintainable.'},
      {title:'JWT authentication & RBAC',description:'Token-based authentication with role-aware access for student, instructor, and administrative areas.'},
      {title:'Google OAuth',description:'Google sign-in integrated into the platform identity flow.'},
      {title:'PKR payment methods',description:'Local payment support for students enrolling in courses across Pakistan.'},
      {title:'Online examinations',description:'Backend support for assessments, exam submissions, and completion evaluation.'},
      {title:'QR certificates',description:'Certificates include QR codes to support credential checking and verification.'},
    ],
    layers:[{label:'01 / IDENTITY',title:'Client & authentication',detail:'JWT token flow · Google OAuth · Role-based access'},{label:'02 / APPLICATION',title:'Modular REST API',detail:'Authentication · Payments · Examinations · Certificates'},{label:'03 / PERSISTENCE',title:'MongoDB Atlas',detail:'Application records · Course and assessment data · Credentials'}],
    stack:[['BACKEND',['Node.js','Express.js','TypeScript','REST APIs']],['DATA',['MongoDB Atlas']],['IDENTITY',['JWT','Role-Based Access Control','Google OAuth']],['PLATFORM CAPABILITIES',['PKR Payments','Online Examinations','QR Certificates']]],
    process:[['01 · FOUNDATION','Modular backend structure','Organized backend responsibilities into domain modules and separated routing, validation, business logic, and data models.'],['02 · IDENTITY & ACCESS','Authentication and authorization','Worked with JWT verification, role-based access control, and Google OAuth support.'],['03 · LEARNING WORKFLOWS','Payments, examinations, and certificates','Implemented backend endpoints supporting PKR payment methods, online examination handling, and QR certificate generation.']],
    reflection:'Working across identity, payments, examinations, and certificates reinforced the value of clear module boundaries and consistent authorization checks across backend workflows.',
    challenge:'The project information documents the implemented backend areas, but does not provide a specific challenge log or decision record. Add verified examples here when available.'
  },
  'asora-ecommerce': {
    overview:'ASORA Ecommerce is a full-stack streetwear ecommerce application pairing a modern Next.js storefront with a dedicated TypeScript and Express API server.',
    purpose:'The documented architecture separates storefront presentation from relational product and order data, while using Redis alongside PostgreSQL for fast-access data operations.',
    facts:[['CATEGORY','Full-stack ecommerce application'],['FRONTEND','Next.js storefront'],['BACKEND','Node.js · TypeScript · Express'],['DATA LAYER','PostgreSQL · Prisma · Redis']],
    features:[
      {title:'Next.js storefront',description:'A modern streetwear ecommerce frontend focused on presenting the ASORA collection.'},
      {title:'Typed Express API',description:'Node.js and Express backend written in TypeScript for structured request handling.'},
      {title:'PostgreSQL data layer',description:'Relational database foundation for structured application data.'},
      {title:'Prisma ORM',description:'Type-safe database modeling and query access through Prisma.'},
      {title:'Redis integration',description:'Redis integrated alongside PostgreSQL as an in-memory data layer.'},
    ],
    layers:[{label:'01 / PRESENTATION',title:'Next.js storefront',detail:'Storefront interface · Product and catalog views · API client layer'},{label:'02 / SERVICES',title:'Node.js · TypeScript · Express',detail:'Typed REST endpoints · Application request handling'},{label:'03 / DATA',title:'PostgreSQL · Prisma · Redis',detail:'Relational persistence · ORM queries · In-memory data layer'}],
    stack:[['FRONTEND',['Next.js','React']],['BACKEND',['Node.js','TypeScript','Express.js']],['DATABASE & ORM',['PostgreSQL','Prisma']],['DATA LAYER',['Redis']]],
    process:[['01 · DATA MODELING','PostgreSQL and Prisma','Defined the relational data layer using PostgreSQL and Prisma for typed database access.'],['02 · BACKEND SERVICES','TypeScript Express API','Built the Node.js and Express API in TypeScript and integrated Redis alongside PostgreSQL.'],['03 · STOREFRONT','Next.js ecommerce experience','Built the streetwear storefront and connected it to the full-stack application architecture.']],
    reflection:'The project provided practical experience connecting a Next.js storefront to a typed Express backend and working with PostgreSQL, Prisma, and Redis as distinct parts of the application stack.',
    challenge:'A detailed challenge log or documented trade-off record was not included in the supplied project information. Add verified engineering examples here later.'
  },
  'university-job-board': {
    overview:'A complete job-board website built using Next.js as part of university Software Engineering coursework. The project is described as connecting students and employers through structured listings.',
    purpose:'The coursework applies software engineering concepts to a university-oriented job board. More detailed scope and implementation records were not included in the supplied project information.',
    facts:[['CATEGORY','University coursework'],['COURSE','Software Engineering'],['CONFIRMED TECHNOLOGY','Next.js'],['PROJECT SCOPE','Job-board website']],
    features:[{title:'Job-board website',description:'A complete website developed using Next.js as part of university Software Engineering coursework.'},{title:'Student and employer context',description:'The project is described as connecting students and employers through structured listings.'}],
    layers:[{label:'01 / APPLICATION',title:'Next.js job board',detail:'Confirmed application framework and website scope'}],
    stack:[['APPLICATION',['Next.js']]],
    process:[['01 · COURSEWORK','Software Engineering project','Developed a job-board website using Next.js as a university Software Engineering project.']],
    reflection:'This project offered an opportunity to apply software engineering coursework to a practical web application.',
    challenge:'Specific features, architecture layers, backend services, database choices, engineering challenges, and technical trade-offs were not confirmed in the supplied project details. This section is intentionally reserved for verified project notes.'
  }
};

export default function CaseStudy({slug}:{slug:string}) {
  const project=projects.find(p=>p.slug===slug); const data=caseData[slug];
  if (!project || !data) notFound();
  const index=projects.findIndex(p=>p.slug===slug); const previous=projects[(index+projects.length-1)%projects.length]; const next=projects[(index+1)%projects.length];
  const kind=slug==='msn-academy-lms'?'msn':slug==='asora-ecommerce'?'asora':'jobs';
  const projectJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: data.overview,
    creator: { '@type': 'Person', name: site.name },
    ...(project.live ? { url: project.live } : {}),
  };
  return <div className="page-shell case-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd).replace(/</g, '\\u003c') }} />
    <section className="case-hero container"><Link href="/#projects" className="back-link"><ArrowLeft size={15}/> BACK TO ALL PROJECTS</Link><div className="case-hero-grid"><div className="case-hero-copy"><span className="eyebrow"><i/> CASE STUDY · {project.number}</span><p className="case-category">{project.category}</p><h1>{project.title}</h1><p className="case-intro">{data.overview}</p><div className="case-actions">{project.live&&<a href={project.live} target="_blank" rel="noreferrer" className="button">Live Project <ArrowUpRight size={16}/></a>}{project.github&&<a href={project.github} target="_blank" rel="noreferrer" className="button button-outline">GitHub <Github size={16}/></a>}</div></div><div className="case-preview-frame"><ProjectPreview kind={kind}/></div></div><div className="tag-list case-tags">{project.stack.map(s=><span key={s}>{s}</span>)}</div></section>
    <section className="section container case-section"><Reveal className="case-section-heading"><span>01 / CONTEXT</span><h2>Project overview</h2></Reveal><div className="case-overview"><Reveal><span className="mini-label">WHAT THE PROJECT IS</span><p>{data.overview}</p><span className="mini-label">PURPOSE & SCOPE</span><p>{data.purpose}</p></Reveal><Reveal className="overview-facts">{data.facts.map(([k,v])=><div key={k}><span>{k}</span><b>{v}</b></div>)}</Reveal></div></section>
    <section className="section section-muted"><div className="container case-section"><Reveal className="case-section-heading"><span>02 / SYSTEM STRUCTURE</span><h2>Architecture & technical implementation</h2></Reveal><Reveal as="p" className="case-section-lead">{slug==='university-job-board'?'Only the confirmed application framework and project scope are represented below.':`A high-level view of the documented ${project.title} system components.`}</Reveal><div className={`architecture-board ${data.layers.length===1?'architecture-single':''}`}><div className="architecture-board-head"><span>SYSTEM ARCHITECTURE</span><span>DOCUMENTED COMPONENTS</span></div><div className="architecture-flow">{data.layers.map((layer,i)=><Reveal key={layer.label} className="architecture-node"><span>{layer.label}</span><h3>{layer.title}</h3><p>{layer.detail}</p>{i<data.layers.length-1&&<ArrowRight className="architecture-arrow"/>}</Reveal>)}</div><p className="architecture-note"><CheckCircle2 size={14}/> Diagram reflects only the architecture and technologies documented for this project.</p></div><Reveal className="case-section-heading case-subheading"><span>03 / CAPABILITIES</span><h2>Key features</h2></Reveal><Stagger className="case-feature-grid">{data.features.map((feature,i)=><StaggerItem as="article" key={feature.title}><span>0{i+1}</span><h3>{feature.title}</h3><p>{feature.description}</p></StaggerItem>)}</Stagger></div></section>
    <section className="section container case-section"><Reveal className="case-section-heading"><span>04 / TECHNOLOGY</span><h2>Technology stack</h2></Reveal><div className="technology-groups">{data.stack.map(([category,items])=><Reveal className="technology-group" key={category}><span>{category}</span><div className="tag-list">{items.map(item=><span key={item}>{item}</span>)}</div></Reveal>)}</div></section>
    <section className="section container case-section"><Reveal className="case-section-heading"><span>05 / EXECUTION</span><h2>Development notes</h2></Reveal><Stagger className="process-list">{data.process.map(([label,title,desc])=><StaggerItem as="article" key={label}><span>{label}</span><div><h3>{title}</h3><p>{desc}</p></div></StaggerItem>)}</Stagger><div className="case-reflection"><div><span className="mini-label">REFLECTION & LEARNINGS</span><h2>What this project reinforced.</h2></div><p>{data.reflection}</p></div><div className="case-challenge"><CircleDashed size={18}/><div><span className="mini-label">CHALLENGES & ENGINEERING DECISIONS</span><p>{data.challenge}</p></div></div></section>
    <Reveal as="section" className="case-navigation container"><div className="case-navigation-heading"><span className="mini-label">CONTINUE EXPLORING</span><h2>More selected work.</h2><Link href="/#projects" className="text-link">All projects <ArrowUpRight size={15}/></Link></div><div className="case-navigation-links"><Link href={`/projects/${previous.slug}`}><span><ArrowLeft size={14}/> PREVIOUS · {previous.number}</span><b>{previous.title}</b></Link><Link href={`/projects/${next.slug}`}><span>NEXT · {next.number} <ArrowRight size={14}/></span><b>{next.title}</b></Link></div></Reveal>
  </div>;
}
