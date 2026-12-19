'use client';

import { useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { school, wings } from '@/data/school';

const web3FormsAccessKey = '822bec5d-d61d-46b7-8202-1a6bb8885762';
const successMessage = 'Thank you for contacting Gayatri Public School! Your enquiry has been submitted successfully. Our school team will contact you shortly.';

export function Enquiry() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const submitting = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const data = {
      access_key: web3FormsAccessKey,
      subject: 'New Admission Enquiry - Gayatri Public School',
      name: String(values.get('name') || ''),
      phone: String(values.get('phone') || ''),
      grade: String(values.get('grade') || ''),
      email: String(values.get('email') || ''),
      message: String(values.get('message') || ''),
      consent: values.get('consent') ? 'Yes' : 'No',
    };
    submitting.current = true;
    setStatus('submitting');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const result: { success?: boolean } = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Submission failed');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      submitting.current = false;
    }
  }

  return <form className="enquiry-form" onSubmit={handleSubmit}>
    <p>Send your enquiry to the school team using this form. You can also call <a href={school.tel}>{school.phone}</a>.</p>
    <div className="field-grid">
      <label>Parent or guardian name<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Contact number<input name="phone" type="tel" autoComplete="tel" required maxLength={28} /></label>
      <label>Class interested in<select name="grade" defaultValue="" required><option value="" disabled>Select a class</option>{wings.flatMap(wing => wing.classes).map(grade => <option key={grade}>{grade}</option>)}</select></label>
      <label>Email (optional)<input name="email" type="email" autoComplete="email" maxLength={150} /></label>
    </div>
    <label>Message (optional)<textarea name="message" rows={4} maxLength={700} /></label>
    <label className="consent"><input type="checkbox" name="consent" required /><span>I agree to share these details with the school for this enquiry. <Link href="/privacy-policy">Read the privacy policy.</Link></span></label>
    <button className="button button-navy" type="submit" disabled={status === 'submitting'}>{status === 'submitting' ? 'Submitting…' : 'Submit'}</button>
    <div aria-live="polite" role="status">
      {status === 'success' && <p>{successMessage}</p>}
      {status === 'error' && <p>We couldn’t submit your enquiry. Please try again or call the school office.</p>}
    </div>
  </form>;
}
