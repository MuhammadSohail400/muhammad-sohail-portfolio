import { createPageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  FileText,
  Download,
} from 'lucide-react';

import ContactForm from '@/components/contact-form';
import { Reveal } from '@/components/motion/reveal';
import { site } from '@/lib/site';

export default function Contact() {
  return (
    <div className="page-shell">
      <section className="page-hero container contact-hero">
        <span className="eyebrow">
          <i /> GET IN TOUCH
        </span>

        <h1>
          Let&apos;s build
          <br />
          <span>something meaningful.</span>
        </h1>

        <p>
          I&apos;m open to learning opportunities, paid internships,
          collaborations, and interesting software engineering projects.
        </p>
      </section>

      <section className="section container contact-layout">
        <Reveal className="contact-details">
          <span className="mini-label">DIRECT CHANNELS</span>

          <h2>Connect directly.</h2>

          <p>
            Reach out via LinkedIn, review my repositories on GitHub,
            or send me an email.
          </p>

          {/* LinkedIn */}
          <a
            className="contact-channel"
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <span>
              <Linkedin />
            </span>

            <div>
              <small>LINKEDIN</small>
              <b>muhammad-sohail-a15a38248</b>
            </div>

            <ArrowUpRight />
          </a>

          {/* GitHub */}
          <a
            className="contact-channel"
            href={site.github}
            target="_blank"
            rel="noreferrer"
          >
            <span>
              <Github />
            </span>

            <div>
              <small>GITHUB</small>
              <b>github.com/MuhammadSohail400</b>
            </div>

            <ArrowUpRight />
          </a>

          {/* Email */}
          <a
            className="contact-channel"
            href={`mailto:${site.email}`}
          >
            <span>
              <Mail />
            </span>

            <div>
              <small>EMAIL</small>
              <b>{site.email}</b>
            </div>

            <ArrowUpRight />
          </a>

          {/* Location */}
          <div className="location-note">
            <MapPin size={16} />
            Karachi, Pakistan
          </div>

          {/* Resume Download */}
          <a
            className="contact-channel resume-download"
            href="/resume.pdf"
            download="Muhammad-Sohail-CV.pdf"
          >
            <span>
              <FileText />
            </span>

            <div>
              <small>MY RESUME</small>
              <b>Download Resume (PDF)</b>
            </div>

            <Download />
          </a>
        </Reveal>

        {/* Contact Form */}
        <Reveal className="form-panel" delay={0.1}>
          <div className="form-panel-head">
            <div>
              <span className="mini-label">SEND A MESSAGE</span>
              <h2>Start a conversation.</h2>
            </div>

            <span className="form-index">01 / 01</span>
          </div>

          <ContactForm />
        </Reveal>
      </section>
    </div>
  );
}
export const metadata: Metadata = createPageMetadata({ title: "Contact Muhammad Sohail", description: "Contact Muhammad Sohail about paid internships, software engineering opportunities, collaborations, and projects.", path: "/contact" });
