'use client';

import { useRef, useState, type FormEvent } from 'react';
import { Clipboard, Printer } from 'lucide-react';
import { profile } from '@/content/portfolio';

const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
const enquiries = ['Recruiting opportunity', 'Engineering collaboration', 'Project question', 'Other'];

export function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error' | 'draft'>('idle');
  const pending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get('website') || !String(data.get('message')).trim() || !String(data.get('name')).trim()) {
      setState('error');
      return;
    }
    data.delete('website');
    if (!endpoint) {
      const body = ['Name: ' + data.get('name'), 'Reply email: ' + data.get('email'), 'Company: ' + data.get('company'), '', String(data.get('message'))].join('\n');
      window.location.href = 'mailto:' + profile.email + '?subject=' + encodeURIComponent(String(data.get('enquiry'))) + '&body=' + encodeURIComponent(body);
      setState('draft');
      return;
    }
    pending.current = true;
    setState('sending');
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: data, signal: AbortSignal.timeout(15000) });
      const result = await response.json();
      if (!response.ok || result.ok === false || result.errors?.length) throw new Error('Delivery service rejected the message');
      setState('sent');
      form.reset();
    } catch {
      setState('error');
    } finally {
      pending.current = false;
    }
  }

  return <form className="panel" onSubmit={submit}>
    <label>Full name<input name="name" autoComplete="name" maxLength={100} required /></label>
    <label>Work email<input name="email" autoComplete="email" type="email" maxLength={254} required /></label>
    <label>Company<input name="company" autoComplete="organization" maxLength={100} /></label>
    <label>Enquiry type<select name="enquiry" required defaultValue=""><option value="" disabled>Select an enquiry</option>{enquiries.map(type => <option key={type}>{type}</option>)}</select></label>
    <label>Message<textarea name="message" rows={5} maxLength={2000} required /></label>
    <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <button className="button primary" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : endpoint ? 'Send message' : 'Open email draft'}</button>
    {!endpoint && <p className="fine">Your email app will open with a draft for you to send.</p>}
    <p role="status">{state === 'sent' && 'Your message was accepted by the delivery service.'}{state === 'error' && 'The message could not be submitted. Check the fields or use the direct email link.'}{state === 'draft' && 'If your email app did not open, use the direct email link.'}</p>
  </form>;
}

export function CopyEmail() {
  const [status, setStatus] = useState('');
  return <div><button type="button" className="button small" onClick={async () => {
    try { await navigator.clipboard.writeText(profile.email); setStatus('Email copied.'); }
    catch { setStatus('Copy unavailable. Select the email address to copy it.'); }
  }}><Clipboard size={15}/> Copy email</button><p role="status" className="fine">{status}</p></div>;
}

export function PrintButton() {
  return <button className="button print-button" onClick={() => window.print()}><Printer size={16}/> Print overview</button>;
}
