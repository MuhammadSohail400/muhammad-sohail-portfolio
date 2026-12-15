'use client';
import { FormEvent, useState } from 'react';
import { CheckCircle2, Send, AlertCircle } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { statusMessage } from '@/components/motion/variants';
import { site } from '@/lib/site';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'prepared'>('idle');
  const [error, setError] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const subject = String(data.get('subject') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please complete every field with a valid email address.');
      setStatus('idle');
      return;
    }
    if (!site.email || site.email === 'your.email@example.com') {
      setError('The portfolio email address has not been configured yet. Please contact me through LinkedIn or GitHub.');
      setStatus('idle');
      return;
    }
    setError('');
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailto;
    setStatus('prepared');
    form.reset();
  }
  return <form className="contact-form" onSubmit={submit}>
    <AnimatePresence initial={false}>
      {status === 'prepared' && <m.div key="ok" className="form-success" role="status" variants={statusMessage} initial="hidden" animate="show" exit="hidden"><CheckCircle2 size={18} /> Your email application should open with your message prepared.</m.div>}
      {error && <m.p key="err" className="form-error" role="alert" variants={statusMessage} initial="hidden" animate="show" exit="hidden"><AlertCircle size={16} /> {error}</m.p>}
    </AnimatePresence>
    <div className="form-row"><label htmlFor="contact-name">Full Name<input id="contact-name" name="name" placeholder="Your name" autoComplete="name" required /></label><label htmlFor="contact-email">Email Address<input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label></div>
    <label htmlFor="contact-subject">Subject<input id="contact-subject" name="subject" placeholder="What would you like to discuss?" required /></label>
    <label htmlFor="contact-message">Message<textarea id="contact-message" name="message" rows={5} placeholder="Tell me a little about your project or opportunity..." required /></label>
    <button className="button" type="submit">Prepare Message <Send size={16} /></button>
    <p className="form-note">No server-side email service is connected. This form prepares a message in your default email application.</p>
  </form>;
}
