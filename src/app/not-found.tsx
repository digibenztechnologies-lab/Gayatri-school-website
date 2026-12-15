import Link from 'next/link';

export default function NotFound() {
  return <section className="section container"><h1>Page not found</h1><p>Use the school navigation or return to the homepage.</p><Link href="/" className="button button-navy">Go to Homepage</Link></section>;
}
