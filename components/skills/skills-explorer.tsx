'use client';

import Image from 'next/image';
import { m } from 'motion/react';
import { handsOnSkills, learningSkills, type Skill } from '@/lib/skills';

function SkillLogo({ skill, size = 28 }: { skill: Skill; size?: number }) {
  return (
    <span className="hybrid-skill-logo" aria-hidden="true">
      <Image src={skill.logo} alt="" width={size} height={size} unoptimized />
    </span>
  );
}

function FeaturedSkillCard({ skill, index }: { skill: Skill; index: number }) {
  return (
    <m.article
      className="hybrid-skill-card hybrid-skill-card-featured"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, delay: index * 0.045 }}
      whileHover={{ y: -3 }}
    >
      <div className="hybrid-skill-card-top">
        <SkillLogo skill={skill} size={30} />
        {skill.tag ? <span className="hybrid-skill-tag">{skill.tag}</span> : null}
      </div>
      <div>
        <h3>{skill.name}</h3>
        {skill.description ? <p>{skill.description}</p> : null}
      </div>
    </m.article>
  );
}

function CompactSkillCard({ skill, index, learning = false }: { skill: Skill; index: number; learning?: boolean }) {
  return (
    <m.article
      className={`hybrid-skill-card hybrid-skill-card-compact${learning ? ' is-learning' : ''}`}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.36, delay: Math.min(index * 0.025, 0.2) }}
      whileHover={{ y: -2 }}
    >
      <SkillLogo skill={skill} size={26} />
      <span className="hybrid-skill-name">{skill.name}</span>
    </m.article>
  );
}

export default function SkillsExplorer() {
  const featured = handsOnSkills.filter((skill) => skill.featured);
  const supporting = handsOnSkills.filter((skill) => !skill.featured);
  const [python, ...learningTopics] = learningSkills;

  return (
    <section className="section section-muted skills-explorer-section" aria-labelledby="skills-explorer-title">
      <div className="container">
        <header className="skills-hybrid-heading">
          <div className="skills-hybrid-intro">
            <span className="eyebrow"><i aria-hidden="true" /> TECHNICAL STACK</span>
            <h2 id="skills-explorer-title">Technical <span>Expertise</span></h2>
            <p>Core full-stack tools I build with today alongside the AI engineering stack I am actively studying.</p>
          </div>
          <div className="skill-legend" aria-label="Skill status legend">
            <span><i className="legend-dot is-practice" aria-hidden="true" /> Hands-on</span>
            <span><i className="legend-dot is-learning" aria-hidden="true" /> Currently learning</span>
          </div>
        </header>

        <div className="skills-hybrid-layout">
          <section className="skills-hybrid-panel skills-hybrid-panel-practice" aria-labelledby="skills-practice-title">
            <header className="skills-hybrid-panel-heading">
              <div><i className="panel-status-dot is-practice" aria-hidden="true" /><h3 id="skills-practice-title">Hands-on Technologies</h3></div>
              <span>WEB &amp; BACKEND</span>
            </header>

            <div className="skills-featured-grid">
              {featured.map((skill, index) => <FeaturedSkillCard key={skill.name} skill={skill} index={index} />)}
            </div>

            <div className="skills-supporting-grid" aria-label="Additional hands-on technologies">
              {supporting.map((skill, index) => <CompactSkillCard key={skill.name} skill={skill} index={index} />)}
            </div>
          </section>

          <section className="skills-hybrid-panel skills-hybrid-panel-learning" aria-labelledby="skills-learning-title">
            <header className="skills-hybrid-panel-heading">
              <div><i className="panel-status-dot is-learning" aria-hidden="true" /><h3 id="skills-learning-title">Currently Learning</h3></div>
              <span>AI ENGINEERING</span>
            </header>

            {python ? (
              <m.article
                className="hybrid-skill-card hybrid-skill-card-python"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42 }}
                whileHover={{ y: -3 }}
              >
                <div className="hybrid-python-main">
                  <SkillLogo skill={python} size={34} />
                  <div><h4>{python.name}</h4><p>{python.description}</p></div>
                </div>
                <span className="hybrid-learning-pill">Studying</span>
              </m.article>
            ) : null}

            <div className="skills-learning-grid">
              {learningTopics.map((skill, index) => <CompactSkillCard key={skill.name} skill={skill} index={index} learning />)}
            </div>
            <p className="skills-learning-note">A growing area of study — not a claim of production-level experience.</p>
          </section>
        </div>
      </div>
    </section>
  );
}
