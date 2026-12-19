import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, GraduationCap, HeartHandshake, Landmark, MapPin, Mail, Phone, ShieldCheck, Sparkles, Target, Users, Clock3, Bell } from 'lucide-react';
import { images } from '@/data/images';
import { facilities, notices } from '@/data/documents';
import { school, values, wings } from '@/data/school';
import { publishedPdf } from './Documents';
import { MobileHeroSlides } from './HeroSlides';

export function SectionsHeading({ label, title, copy }: { label?: string; title: string; copy?: string }) {
  return <header className="section-heading">
    {label && <p className="eyebrow">{label}</p>}
    <h2>{title}</h2>
    {copy && <p className="section-copy">{copy}</p>}
  </header>;
}

export function InnerHero({ title, image = images.campus, copy, className = '', mobileSlider = false }: { title: string; image?: string; copy?: string; className?: string; mobileSlider?: boolean }) {
  return <section className={`inner-hero ${className}`.trim()}>
    <Image src={image} alt="" fill sizes="100vw" className="inner-hero-image" preload />
    {mobileSlider && <MobileHeroSlides />}
    <div className="inner-shade" />
    <div className="container inner-hero-content">
      <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav>
      <h1>{title}</h1>
      {copy && <p>{copy}</p>}
    </div>
  </section>;
}

export function Wings() {
  const icons = [Sparkles, BookOpen, GraduationCap];
  return <div className="wing-grid">{wings.map((wing, index) => {
    const Icon = icons[index];
    return <article className="wing-card" key={wing.title}>
      <Icon size={27} aria-hidden="true" /><p className="eyebrow">{wing.range}</p>
      <h3>{wing.title}</h3><p>{wing.description}</p>
      <ul className="grade-tags">{wing.classes.map(grade => <li key={grade}>{grade}</li>)}</ul>
    </article>;
  })}</div>;
}

export function Values() {
  const icons = [BookOpen, Target, ShieldCheck, HeartHandshake, Sparkles, Users];
  return <ul className="values-grid">{values.map((value, index) => {
    const Icon = icons[index];
    return <li key={value}><Icon size={25} aria-hidden="true" />{value}</li>;
  })}</ul>;
}

export function FacilitiesList() {
  const approved = facilities.filter(facility => facility.published);
  return approved.length ? <div className="facility-grid">{approved.map(facility =>
    <article className="wing-card" key={facility.title}>
      {facility.image && <Image src={facility.image} alt={facility.alt || ''} width={720} height={405} />}
      <h3>{facility.title}</h3>{facility.description && <p>{facility.description}</p>}
    </article>
  )}</div> : <div className="empty-state"><Landmark size={23} /><p>Facility details will be published once confirmed by the school.</p></div>;
}

export function NoticeBoard() {
  const published = notices.filter(notice => notice.published).sort((a, b) => b.date.localeCompare(a.date));
  return <div className="notice-board">
    {published.length ? <ul>{published.map(notice => {
      const file = publishedPdf(notice.pdf);
      return <li key={`${notice.title}-${notice.date}`}><time dateTime={notice.date}>{notice.date}</time><h3>{notice.title}</h3><p>{notice.description}</p>
        {notice.session && <small>Academic session {notice.session}</small>}{file && <p><a href={file}>View notice PDF</a></p>}
      </li>;
    })}</ul> : <div className="empty-state"><Bell size={22} /><p>School announcements will be updated here.</p></div>}
  </div>;
}

export function ContactDetails() {
  return <ul className="contact-details">
    <li><MapPin /><div><strong>School address</strong><p>{school.address}</p></div></li>
    <li><Phone /><div><strong>Phone</strong><p><a href={school.tel}>{school.phone}</a></p></div></li>
    <li><Mail /><div><strong>Email</strong><p><a href={`mailto:${school.email}`}>{school.email}</a></p></div></li>
    <li><Clock3 /><div><strong>School timings</strong><p>{school.hours}</p></div></li>
  </ul>;
}

export function MapPanel() {
  return school.mapEmbed ? <iframe className="map-panel" src={school.mapEmbed} title="Map of Gayatri Public School" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /> :
    <div className="map-panel placeholder-map"><MapPin size={33} /><strong>Chhainsa, Ballabhgarh</strong><span>Faridabad, Haryana</span><a href={school.directions} className="button button-navy">Get Directions</a></div>;
}

export function AdmissionBanner() {
  return <section className="admission-banner"><div className="container admission-banner-inner">
    <div><h2>Begin Your Child’s Learning Journey</h2><p>Contact the school office to learn about class availability and the admission process.</p></div>
    <div className="actions"><Link href="/admissions#enquiry" className="button button-gold">Enquire Now</Link><a href={school.tel} className="button button-outline-light"><Phone size={17} />Call School</a></div>
  </div></section>;
}
