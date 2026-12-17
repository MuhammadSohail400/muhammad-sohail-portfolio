'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, m } from 'motion/react';
import { ArrowDownToLine, ArrowUpRight, Award, BadgeCheck, CalendarDays, ExternalLink, X } from 'lucide-react';
import { certifications, type Certification } from '@/lib/certifications';
import { Reveal } from '@/components/motion/reveal';

type Props = { compact?: boolean };

function CredentialCard({ item, onOpen }: { item: Certification; onOpen: (item: Certification, trigger: HTMLButtonElement) => void }) {
  return (
    <article className="credential-card">
      <button className="credential-card-button" type="button" onClick={(event) => onOpen(item, event.currentTarget)} aria-label={`Preview ${item.title}`}>
        <span className="credential-card-icon"><Award aria-hidden="true" /></span>
        <span className="credential-card-topline"><span>{item.category}</span><BadgeCheck aria-hidden="true" /></span>
        <span className="credential-card-title">{item.title}</span>
        <span className="credential-card-issuer">{item.issuer}</span>
        <span className="credential-card-meta">
          {item.issuedOn && <span><CalendarDays aria-hidden="true" /> {item.issuedOn}</span>}
          <span className="credential-card-open">Preview <ArrowUpRight aria-hidden="true" /></span>
        </span>
      </button>
      <div className="credential-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
    </article>
  );
}

export default function CertificationCollection({ compact = false }: Props) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selected, setSelected] = useState<Certification | null>(null);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const categories = Array.from(new Set(certifications.map((item) => item.category)));
  const visible = activeCategory === 'All' ? certifications : certifications.filter((item) => item.category === activeCategory);

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  const openPreview = (item: Certification, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelected(item);
  };

  useEffect(() => {
    if (!selected) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const close = () => setSelected(null);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'Tab') {
        const dialog = document.querySelector<HTMLElement>('[data-credential-dialog]');
        const focusable = dialog?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    const closeButton = document.querySelector<HTMLButtonElement>('[data-credential-close]');
    closeButton?.focus();
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      (triggerRef.current ?? previous)?.focus();
    };
  }, [selected]);

  return (
    <>
      {!compact && categories.length > 1 && (
        <div className="credential-filters" role="group" aria-label="Filter certifications by category">
          {['All', ...categories].map((category) => (
            <button key={category} type="button" className={activeCategory === category ? 'active' : ''} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>
          ))}
        </div>
      )}

      {visible.length > 0 ? (
        <div className="credential-grid">
          {visible.map((item) => <CredentialCard key={item.id} item={item} onOpen={openPreview} />)}
        </div>
      ) : (
        <Reveal className={`credential-empty${compact ? ' credential-empty-compact' : ''}`}>
          <span className="credential-empty-icon"><Award aria-hidden="true" /></span>
          <div>
            <span className="mini-label">VERIFIED RECORDS ONLY</span>
            <h3>Credentials will appear here.</h3>
            <p>No certificate files or verified credential records were included in the supplied project. This collection is ready for genuine certificates when you add them.</p>
          </div>
          {!compact && <span className="credential-empty-status">0 PUBLISHED</span>}
        </Reveal>
      )}

      {portalRoot && createPortal(
        <AnimatePresence>
          {selected && (
            <m.div className="credential-modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
              <m.section className="credential-dialog" role="dialog" aria-modal="true" aria-labelledby="credential-dialog-title" data-credential-dialog initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.2 }}>
                <div className="credential-dialog-head"><div><span className="mini-label">CREDENTIAL PREVIEW</span><h2 id="credential-dialog-title">{selected.title}</h2><p>{selected.issuer}</p></div><button type="button" data-credential-close className="credential-close" aria-label="Close certificate preview" onClick={() => setSelected(null)}><X aria-hidden="true" /></button></div>
                <div className="credential-viewer">
                  {selected.assetPath && selected.assetType === 'image' ? <Image src={selected.assetPath} alt={`${selected.title} certificate`} fill sizes="(max-width: 700px) 90vw, 760px" style={{ objectFit: 'contain' }} /> : selected.assetPath && selected.assetType === 'pdf' ? <iframe title={`${selected.title} PDF certificate`} src={selected.assetPath} /> : <div className="credential-no-preview"><Award aria-hidden="true" /><p>A certificate preview has not been added for this credential.</p></div>}
                </div>
                {selected.credentialId && <p className="credential-id">Credential ID: <span>{selected.credentialId}</span></p>}
                <div className="credential-dialog-actions">
                  {(selected.credentialUrl || selected.assetPath) && <a className="button button-outline" href={selected.credentialUrl || selected.assetPath} target="_blank" rel="noreferrer">View original <ExternalLink size={15} /></a>}
                  {selected.assetPath && <a className="button" href={selected.assetPath} download>Download <ArrowDownToLine size={15} /></a>}
                </div>
              </m.section>
            </m.div>
          )}
        </AnimatePresence>,
        portalRoot,
      )}
    </>
  );
}
