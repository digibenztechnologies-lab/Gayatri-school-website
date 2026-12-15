import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, CalendarDays, FileText, GraduationCap, Languages, Phone, Users, Quote } from 'lucide-react';
import { Gallery, Hero } from '@/components/Media';
import { AdmissionBanner, ContactDetails, FacilitiesList, MapPanel, NoticeBoard, SectionsHeading, Values, Wings } from '@/components/SchoolSections';
import { images } from '@/data/images';
import { school } from '@/data/school';

const title = 'Gayatri Public School Chhainsa | Nursery to Class 8 School in Ballabhgarh, Faridabad';
const description = 'Explore Gayatri Public School, Chhainsa, established in 1999. Learn about Nursery to Class VIII education, admissions, school information and contact details.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: process.env.SITE_URL ? { canonical: '/' } : undefined,
  openGraph: { title, description, images: process.env.SITE_URL ? [images.campus] : undefined, url: process.env.SITE_URL },
};

const quickLinks = [
  { title: 'Admission Enquiry', text: 'Speak with the school office', href: '/admissions#enquiry', Icon: GraduationCap },
  { title: 'Classes Offered', text: 'Nursery to Class VIII', href: '/academics#classes', Icon: BookOpen },
  { title: 'Public Disclosure', text: 'School information & documents', href: '/public-disclosure', Icon: FileText },
  { title: 'Contact School', text: 'Phone, email & directions', href: '/contact', Icon: Phone },
];

const highlights = [
  { title: school.established, text: 'Year Established', Icon: CalendarDays },
  { title: school.grades, text: 'Classes Offered', Icon: GraduationCap },
  { title: 'English Medium', text: 'Language of Instruction', Icon: Languages },
  { title: school.category, text: 'School Type', Icon: Users },
];

export default function HomePage() {
  return <>
    <Hero />
    <nav className="container quick-links" aria-label="Quick access">
      {quickLinks.map(({ title, text, href, Icon }) => <Link href={href} key={href}>
        <span className="quick-icon"><Icon size={23} aria-hidden="true" /></span><span><strong>{title}</strong><small>{text}</small></span>
      </Link>)}
    </nav>
    <section className="container section welcome-grid">
      <figure className="welcome-figure"><Image src={images.classroom} alt="Teacher leading a classroom lesson" fill sizes="(max-width: 768px) 100vw, 48vw" /><figcaption>Illustrative image</figcaption></figure>
      <div>
        <SectionsHeading label="Welcome to Gayatri" title="Gayatri Public School, Chhainsa" />
        <p>{school.introduction}</p>
        <Link className="button button-navy" href="/about">Know More</Link>
      </div>
    </section>
    <section className="highlights" aria-label="School highlights"><div className="container highlights-grid">
      {highlights.map(({ title, text, Icon }) => <div key={text}><Icon size={26} /><strong>{title}</strong><span>{text}</span></div>)}
    </div></section>
    <section className="section container leadership-grid">
      <figure className="portrait"><Image src={images.portrait} alt={school.principal} fill sizes="(max-width: 768px) 100vw, 36vw" /></figure>
      <div className="leadership-copy">
        <SectionsHeading label="School leadership" title="From the Principal’s Desk" />
        <Quote className="quote-mark" size={30} aria-hidden="true" />
        <blockquote lang="hi">हम शिक्षा के साथ-साथ अनुशासन, समर्पण, ईमानदारी, संस्कार और निरंतर सीखने की भावना को विशेष महत्व देते हैं।</blockquote>
        <p><strong>{school.principal}</strong><br />{school.designation}</p>
        <Link className="button button-navy" href="/principal-message">Read Full Message</Link>
      </div>
    </section>
    <section className="section section-tint"><div className="container">
      <SectionsHeading label="Academics" title="Learning at Every Stage" copy="Three academic wings serve children from Nursery through Class VIII." />
      <Wings />
    </div></section>
    <section className="section container"><SectionsHeading title="Our Core Values" /><Values /></section>
    <section className="section section-tint"><div className="container updates-grid">
      <div><SectionsHeading title="School Facilities" /><FacilitiesList /><Link className="text-link" href="/facilities">View Facilities</Link></div>
      <div><SectionsHeading title="Notices & Announcements" /><NoticeBoard /><Link className="text-link" href="/notices">View Notices</Link></div>
    </div></section>
    <section className="section container">
      <div className="section-top"><SectionsHeading title="Life at School" /><Link className="button button-outline" href="/gallery">View Full Gallery</Link></div>
      <Gallery preview />
    </section>
    <AdmissionBanner />
    <section className="section container location-grid">
      <div><SectionsHeading label="Contact" title="Visit the School" /><ContactDetails /></div>
      <MapPanel />
    </section>
  </>;
}
