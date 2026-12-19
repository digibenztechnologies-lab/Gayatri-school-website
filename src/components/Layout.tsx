import Image from 'next/image';
import Link from 'next/link';
import { Clock3, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { images } from '@/data/images';
import { school } from '@/data/school';
import { Navigation } from './Navigation';
import { FooterSocial } from './FooterSocial';

export function Header() {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header>
      <div className="utility">
        <div className="container utility-inner">
          <a href={school.tel}><Phone size={14} />{school.phone}</a>
          <a className="utility-email" href={`mailto:${school.email}`}><Mail size={15} />{school.email}</a>
          <span className="utility-hours"><Clock3 size={15} />{school.hours}</span>
          <div className="utility-end">
            <Link href="/public-disclosure"><FileText size={15} />Public Disclosure</Link>
            <a href={school.directions}><MapPin size={15} />Directions</a>
          </div>
        </div>
      </div>
      <div className="brand-bar">
        <div className="container brand-inner">
          <Link href="/" className="brand">
            <Image src={images.logo} alt="" width={63} height={69} unoptimized />
            <span><strong>{school.name}</strong><small>{school.locality}</small></span>
          </Link>
          <div className="brand-end">
            <div className="brand-motto"><span lang="sa">{school.motto}</span><small>Established {school.established}</small></div>
            <Link href="/admissions#enquiry" className="button button-navy">Admission Enquiry</Link>
          </div>
        </div>
      </div>
    </header>
    <Navigation />
  </>;
}

const quickLinks = [['Home', '/'], ['About Us', '/about'], ['Academics', '/academics'], ['Admissions', '/admissions'], ['Facilities', '/facilities'], ['Gallery', '/gallery'], ['Contact Us', '/contact']];
const documentLinks = [['Public Disclosure', '/public-disclosure'], ['Fee Structure', '/fee-structure'], ['Academic Calendar', '/academic-calendar'], ['Annual Report', '/annual-report'], ['School Management', '/school-management'], ['Transfer Certificates', '/transfer-certificates'], ['Notices', '/notices']];

export function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-brand">
        <Image src={images.logo} alt="" width={62} height={68} unoptimized />
        <h2>{school.name}</h2>
        <p>Established {school.established}</p>
        <p lang="sa" className="footer-motto">{school.motto}</p>
        <p>English-medium, co-educational school serving Nursery to Class VIII in Chhainsa.</p>
        <FooterSocial />
      </div>
      <div><h2>Explore</h2><ul>{quickLinks.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>
      <div><h2>School Documents</h2><ul>{documentLinks.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>
      <div><h2>Contact the School</h2>
        <ul className="footer-contact">
          <li><MapPin size={16} /><span>{school.address}</span></li>
          <li><Phone size={16} /><a href={school.tel}>{school.phone}</a></li>
          <li><Mail size={16} /><a href={`mailto:${school.email}`}>{school.email}</a></li>
          <li><Clock3 size={16} /><span>{school.hours}</span></li>
          <li><MapPin size={16} /><a href={school.directions}>Google Business Profile / Directions</a></li>
        </ul>
      </div>
    </div>
    <div className="container footer-bottom">
      <span>© {new Date().getFullYear()} {school.name}. All Rights Reserved.</span>
      <div><Link href="/privacy-policy">Privacy Policy</Link></div>
    </div>
  </footer>;
}
