import { createPageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react';
import Link from 'next/link';
import SectionHeading from '@/components/section-heading';
import CertificationCollection from '@/components/certifications/certification-collection';
import { professionalMilestones } from '@/lib/certifications';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/reveal';

export default function CertificationsPage() {
  return (
    <div className="page-shell certifications-page">
      <section className="page-hero container">
        <span className="eyebrow"><i /> PROFESSIONAL DEVELOPMENT</span>
        <h1>Certifications <br /><span>&amp; Credentials.</span></h1>
        <p>A curated record of verified learning, technical credentials, and professional milestones. Only confirmed credentials are published here.</p>
        <div className="certifications-hero-meta"><span>VERIFIED CREDENTIALS</span><span>·</span><span>CONTINUOUS LEARNING</span></div>
      </section>

      <section className="section container" aria-labelledby="credential-collection-title">
        <SectionHeading eyebrow="01 / CERTIFICATE COLLECTION" title="Learning, documented." description="A central place for credentials that can be checked against their original issuer or certificate file." />
        <div aria-label="Certificate collection"><CertificationCollection /></div>
      </section>

      {professionalMilestones.length > 0 && (
        <section className="section section-muted">
          <div className="container">
            <SectionHeading eyebrow="02 / PROFESSIONAL MILESTONES" title="Progress beyond certificates." description="Selected, confirmed milestones from professional development." />
            <Stagger className="milestone-grid">
              {professionalMilestones.map((milestone) => <StaggerItem as="article" className="milestone-card" key={milestone.id}>
                <BriefcaseBusiness aria-hidden="true" /><span className="mini-label">{milestone.organization}</span><h3>{milestone.title}</h3><p>{milestone.description}</p>
                {milestone.date && <small>{milestone.date}</small>}
                {milestone.href && <Link href={milestone.href}>Explore milestone <ArrowUpRight size={14} /></Link>}
              </StaggerItem>)}
            </Stagger>
          </div>
        </section>
      )}

      <section className="section container certification-experience-note">
        <Reveal>
          <span className="mini-label">EXPERIENCE IS DOCUMENTED SEPARATELY</span>
          <h2>Professional experience has its own place.</h2>
          <p>The MSN Academy internship and its completion letter remain part of the Experience record, rather than being listed as a technical certification.</p>
          <Link href="/experience" className="text-link">Explore experience <ArrowUpRight size={16} /></Link>
        </Reveal>
      </section>
    </div>
  );
}

export const metadata: Metadata = createPageMetadata({ title: "Certifications & Credentials", description: "Review verified professional certifications and learning credentials published by Muhammad Sohail.", path: "/certifications" });
