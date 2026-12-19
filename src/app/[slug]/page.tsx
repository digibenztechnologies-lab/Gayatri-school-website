import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Mail, MapPin, Phone } from 'lucide-react';
import { DocumentTable, InfoTable, publishedPdf } from '@/components/Documents';
import { Enquiry } from '@/components/Enquiry';
import { Gallery } from '@/components/Media';
import { AdmissionBanner, ContactDetails, InnerHero, MapPanel, NoticeBoard, Values, Wings } from '@/components/SchoolSections';
import { academicDocuments, certificates, faculty, infrastructure, staffSummary, transferCertificates } from '@/data/documents';
import { images } from '@/data/images';
import { principalMessage } from '@/data/principal';
import { admissionSteps, metadataByPage, school, type SchoolPage } from '@/data/school';

type Props = { params: Promise<{ slug: string }> };
const sections = [
  ['general', 'General Information'],
  ['certificates', 'Documents and Certificates'],
  ['academic-documents', 'Academic and Administrative Documents'],
  ['staff', 'Staff Information'],
  ['infrastructure', 'Infrastructure Information'],
];
const academicIndex = (titles: string[]) => academicDocuments.filter(record => titles.includes(record.title));

export function generateStaticParams() {
  return Object.keys(metadataByPage).map(slug => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!Object.hasOwn(metadataByPage, slug)) notFound();
  const [title, description] = metadataByPage[slug as SchoolPage];
  return {
    title, description,
    alternates: process.env.SITE_URL ? { canonical: `/${slug}` } : undefined,
    openGraph: { title, description, images: process.env.SITE_URL ? [images.campus] : undefined, url: process.env.SITE_URL ? `/${slug}` : undefined },
  };
}

function Portrait() {
  return <figure className="portrait portrait-page">
    <Image src={images.portrait} alt={school.principal} fill sizes="(max-width: 768px) 100vw, 340px" />
  </figure>;
}

function About() {
  return <div className="section container">
    <div className="welcome-grid"><figure className="welcome-figure"><Image src={images.campus} alt="Illustrative campus courtyard" fill sizes="(max-width: 768px) 100vw, 50vw" /><figcaption>Illustrative image</figcaption></figure>
      <section><p className="eyebrow">Established {school.established}</p><h2>School Overview</h2><p>{school.introduction}</p><p>Gayatri Public School is an English-medium, co-educational school serving Nursery to Class VIII in Chhainsa, Ballabhgarh.</p></section>
    </div>
    <section id="vision" className="page-section"><h2>Vision &amp; Mission</h2><div className="two-grid">
      <article className="wing-card"><h3>Vision</h3><p>{school.vision}</p></article>
      <article className="wing-card"><h3>Mission</h3><p>{school.mission}</p></article>
    </div></section>
    <section className="page-section"><h2>Educational Values</h2><Values /></section>
    <section className="page-section two-grid">
      <div><h2>School Leadership</h2><p><strong>{school.principal}</strong><br />{school.designation}</p><Link className="button button-navy" href="/principal-message">Principal’s Message</Link></div>
      <div><h2>School at a Glance</h2><InfoTable title="School at a glance" rows={[
        { label: 'Established', value: school.established }, { label: 'Classes', value: school.grades }, { label: 'Medium', value: school.medium }, { label: 'School type', value: school.category },
      ]} /></div>
    </section>
  </div>;
}

function Principal() {
  return <div className="section container principal-layout">
    <aside><Portrait /><h2>{school.principal}</h2><p>{school.designation}</p></aside>
    <article className="principal-message">
      <div lang="hi"><h2>प्रधानाचार्य का संदेश</h2>{principalMessage.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      <div className="principal-signature"><strong>{school.principal}</strong><p>{school.designation}</p></div>
    </article>
  </div>;
}

function Academics() {
  return <>
    <div className="section container">
      <section id="classes"><h2>Classes Offered</h2><p>The school offers Nursery, kindergarten and Classes I through VIII. English is the medium of instruction.</p><p><strong>Academic session</strong> · {school.session}</p><Wings /></section>
      <section className="page-section"><h2>Learning Objectives</h2><ul className="content-list"><li>Build confidence in reading, numeracy and communication.</li><li>Encourage curiosity and independent thinking.</li><li>Develop responsible study habits and respect for others.</li></ul></section>
      <section className="page-section" id="resources"><h2>Academic Resources</h2><DocumentTable title="Academic resources" documents={academicIndex(['Curriculum', 'Annual academic calendar', 'Prescribed books list', 'Assessment information'])} /></section>
    </div>
    <AdmissionBanner />
  </>;
}

function Admissions() {
  return <div className="section container">
    <div className="two-grid">
      <section id="process"><h2>Admission Process</h2><p>Families can enquire about Nursery to Class VIII directly with the school office.</p><ol className="process-list">{admissionSteps.map(step => <li key={step}>{step}</li>)}</ol></section>
      <aside className="contact-card"><h2>School Office</h2><ContactDetails /></aside>
    </div>
    <section className="page-section"><h2>Admission Documents</h2><DocumentTable title="Admission documents" documents={academicIndex(['Admission form', 'Fee structure', 'Admission policy', 'Age eligibility'])} /></section>
    <section className="page-section two-grid" id="enquiry">
      <div><h2>Admission Enquiry</h2><Enquiry /></div>
      <div className="faq"><h2>Frequently Asked Questions</h2>
        <details><summary>Which classes can I enquire about?</summary><p>Contact the office about Nursery through Class VIII. The school will confirm class availability.</p></details>
        <details><summary>How do I get the admission form?</summary><p>Ask the school office for the current form and the list of documents required for your child’s class.</p></details>
        <details><summary>How can I confirm fees and age eligibility?</summary><p>The school office will confirm the current fee structure and any age requirements.</p></details>
      </div>
    </section>
  </div>;
}

function Disclosure() {
  const general = [
    ['Official school name', school.officialName], ['School address', school.address],
    ['Establishment year', school.established],
    ['Board information', school.boardVerified ? school.board : `${school.board} (school-supplied, verification pending)`],
    ['Affiliation or recognition reference', school.referenceVerified ? school.reference : ''],
    ['School code', school.code], ['UDISE+ code', school.udiseVerified ? school.udise : ''],
    ['Recognition validity', school.recognitionValidity], ['Principal', school.principal],
    ['Principal qualification', school.qualification], ['School contact number', school.phone],
    ['Email address', school.email], ['Medium of instruction', school.medium], ['School category', school.category],
    ['Classes offered', school.grades],
  ].map(([label, value]) => ({ label, value }));
  return <div className="section container disclosure-layout">
    <nav className="disclosure-nav" aria-label="Disclosure sections"><h2>On this page</h2><ul>{sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul></nav>
    <div className="disclosure-content">
      <section id="general"><h2>General Information</h2><InfoTable title="General school information" rows={general} /></section>
      <section id="certificates" className="page-section"><h2>Documents and Certificates</h2><DocumentTable title="Documents and certificates" documents={certificates} /></section>
      <section id="academic-documents" className="page-section"><h2>Academic and Administrative Documents</h2><DocumentTable title="Academic and administrative documents" documents={academicDocuments.slice(0, 9)} /><p>Class X and XII board results are not applicable to this Nursery–VIII school.</p></section>
      <section id="staff" className="page-section"><h2>Staff Information</h2><InfoTable title="Staff information" pendingPdf rows={[{ label: 'Principal qualification', value: school.qualification }, ...staffSummary]} /></section>
      <section id="infrastructure" className="page-section"><h2>Infrastructure Information</h2><InfoTable title="Infrastructure information" pendingPdf rows={infrastructure} /></section>
    </div>
  </div>;
}

const learningSpaces = [
  ['Peaceful and Positive Learning', 'A welcoming, orderly atmosphere helps students feel comfortable, respected and ready to learn.'],
  ['Academic Excellence', 'Lessons encourage conceptual understanding, steady academic progress and attention to each student’s learning needs.'],
  ['Holistic Development', 'Academic learning is complemented by opportunities to develop interests, character and personality.'],
  ['Creative and Sporting Activities', 'Creative pursuits, cultural programmes and sports give students opportunities to participate and build teamwork.'],
  ['Student Friendly Learning', 'Learning experiences encourage questions, creativity, collaboration and active participation.'],
  ['Confidence and Responsibility', 'Everyday school life supports communication, discipline, confidence and responsible behaviour.'],
];

function Facilities() {
  return <section className="section container">
    <h2>Learning Spaces and Activities</h2>
    <p className="section-copy">The school aims to support learning and personal growth through a positive, participatory environment.</p>
    <div className="facility-grid">{learningSpaces.map(([title, description]) =>
      <article className="wing-card" key={title}><h3>{title}</h3><p>{description}</p></article>
    )}</div>
  </section>;
}

function StaffDirectory() {
  const published = faculty.filter(member => member.published);
  return <section className="section container">
    {published.length ? <div className="facility-grid">{published.map(member => <article key={member.name} className="wing-card">
      {member.portrait && <Image src={member.portrait} alt={member.name} width={360} height={460} />}
      <h2>{member.name}</h2><p>{member.designation}</p><p>{member.qualification}</p>{member.teaching && <p>{member.teaching}</p>}
    </article>)}</div> : <div className="empty-state"><p>The faculty directory will be updated when staff profiles are approved for publication.</p></div>}
  </section>;
}

function Contact() {
  return <>
    <section className="section container two-grid">
      <div><h2>{school.name}</h2><ContactDetails />
        <div className="actions"><a className="button button-navy" href={school.tel}><Phone size={17} />Call School</a><a className="button button-outline" href={`mailto:${school.email}`}><Mail size={17} />Email</a><a className="button button-outline" href={school.directions}><MapPin size={17} />Get Directions</a></div>
        <p><a className="text-link" href={school.directions}>Google Business Profile</a></p>
      </div><MapPanel />
    </section><AdmissionBanner />
  </>;
}

function Privacy() {
  return <article className="section container prose">
    <h2>Admission enquiries</h2><p>The enquiry form prepares a draft in your browser. Its contents are sent to the school only when you send the draft from your email application. Use the form for parent or guardian contact information and the class you are interested in. Please keep identity documents and sensitive student information out of the message.</p>
    <h2>External links</h2><p>The directions link opens a third-party map service. That service applies its own privacy terms.</p>
    <h2>Privacy questions</h2><p>Contact the school office at <a href={`mailto:${school.email}`}>{school.email}</a>.</p>
  </article>;
}

const documentPages = {
  'fee-structure': ['Fee structure'],
  'academic-calendar': ['Annual academic calendar'],
  'annual-report': ['School annual report'],
  'school-management': ['School Management Committee', 'Parent Teacher Association'],
};

function PageContent({ slug }: { slug: SchoolPage }) {
  switch (slug) {
    case 'about': return <About />;
    case 'principal-message': return <Principal />;
    case 'academics': return <Academics />;
    case 'admissions': return <Admissions />;
    case 'public-disclosure': return <Disclosure />;
    case 'facilities': return <Facilities />;
    case 'faculty': return <StaffDirectory />;
    case 'gallery': return <section className="section container"><Gallery /></section>;
    case 'notices': return <section className="section container"><NoticeBoard /></section>;
    case 'contact': return <Contact />;
    case 'privacy-policy': return <Privacy />;
    case 'sitemap': return <section className="section container"><ul className="site-index"><li><Link href="/">Home</Link></li>{Object.entries(metadataByPage).filter(([path]) => path !== 'sitemap').map(([path, [title]]) => <li key={path}><Link href={`/${path}`}>{title}</Link></li>)}</ul></section>;
    case 'transfer-certificates': {
      const documents = transferCertificates.filter(record => record.published && publishedPdf(record.file));
      return <section className="section container"><h2>Request a Transfer Certificate</h2>
        <p>Contact the school office for the procedure and to receive your records privately.</p>
        {documents.length ? <DocumentTable title="Approved transfer certificate documents" documents={documents} /> : <p className="empty-state">No transfer certificate documents are currently published.</p>}
        <a className="button button-navy" href={school.tel}>Call the School Office</a>
      </section>;
    }
    default: return <section className="section container">
      <DocumentTable title={metadataByPage[slug][0]} documents={academicIndex(documentPages[slug])} />
      <p className="page-note">For current information, <Link href="/contact">contact the school office</Link>.</p>
    </section>;
  }
}

export default async function SchoolPageRoute({ params }: Props) {
  const { slug } = await params;
  if (!Object.hasOwn(metadataByPage, slug)) notFound();
  const page = slug as SchoolPage;
  const [title, description] = metadataByPage[page];
  return <>
    <InnerHero title={title} copy={description} image={page === 'academics' ? images.classroom : undefined} className={page === 'academics' ? 'academics-hero' : undefined} />
    <PageContent slug={page} />
  </>;
}
