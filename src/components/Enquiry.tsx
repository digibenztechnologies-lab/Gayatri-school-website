'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { school, wings } from '@/data/school';

export function Enquiry() {
  const [draft, setDraft] = useState('');
  return <form className="enquiry-form" onChange={() => draft && setDraft('')} onSubmit={event => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const lines = [
      `Parent or guardian: ${values.get('name')}`,
      `Phone: ${values.get('phone')}`,
      `Class: ${values.get('grade')}`,
    ];
    if (values.get('email')) lines.push(`Email: ${values.get('email')}`);
    if (values.get('message')) lines.push('', String(values.get('message')));
    setDraft(`mailto:${school.email}?subject=${encodeURIComponent('Admission enquiry')}&body=${encodeURIComponent(lines.join('\n'))}`);
  }}>
    <p>This form prepares an email draft. Open it in your email app to review and send it. You can also call <a href={school.tel}>{school.phone}</a>.</p>
    <div className="field-grid">
      <label>Parent or guardian name<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Contact number<input name="phone" type="tel" autoComplete="tel" required maxLength={28} /></label>
      <label>Class interested in<select name="grade" defaultValue="" required><option value="" disabled>Select a class</option>{wings.flatMap(wing => wing.classes).map(grade => <option key={grade}>{grade}</option>)}</select></label>
      <label>Email (optional)<input name="email" type="email" autoComplete="email" maxLength={150} /></label>
    </div>
    <label>Message (optional)<textarea name="message" rows={4} maxLength={700} /></label>
    <label className="consent"><input type="checkbox" name="consent" required /><span>I agree to share these details with the school for this enquiry. <Link href="/privacy-policy">Read the privacy policy.</Link></span></label>
    <button className="button button-navy" type="submit">Prepare Email Enquiry</button>
    <div aria-live="polite">{draft && <p><a className="button button-gold" href={draft}><Mail size={18} />Open Email Draft</a></p>}</div>
  </form>;
}
