'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { gallery, galleryCategories, heroImages, type GalleryItem } from '@/data/images';
import { school } from '@/data/school';

export function Hero() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (heroImages.length < 2) return;
    const timer = window.setTimeout(() => setIndex(current => (current + 1) % heroImages.length), 5000);
    return () => window.clearTimeout(timer);
  }, [index]);
  function step(offset: number) {
    setIndex(current => (current + offset + heroImages.length) % heroImages.length);
  }
  return <section className="hero" aria-labelledby="hero-heading">
    {heroImages.map((image, position) => <Image key={image.src} src={image.src} alt={image.alt} aria-hidden={position !== index} fill preload={position === 0} loading={position === 0 ? undefined : 'eager'} sizes="100vw" quality={85} className={position === index ? 'hero-image is-active' : 'hero-image'} />)}
    <div className="hero-shade" />
    <div className="container hero-inner">
      <div className="hero-copy">
        <p className="eyebrow">Established {school.established}</p>
        <h1 id="hero-heading">Nurturing Young Minds,<br /> <em>Building Bright Futures</em></h1>
        <p className="hero-description">Gayatri Public School, Chhainsa, is committed to nurturing knowledge, discipline, moral values and confidence through a supportive educational environment.</p>
        <p className="hero-motto" lang="sa">{school.motto}</p>
        <div className="actions">
          <Link className="button button-gold" href="/about">Explore Our School</Link>
          <Link className="button button-outline-light" href="/admissions#enquiry">Admission Enquiry</Link>
        </div>
      </div>
      <div className="hero-controls">
        {heroImages.length > 1 && <>
          <button type="button" aria-label="Previous hero image" onClick={() => step(-1)}><ChevronLeft /></button>
          <span aria-label={`Image ${index + 1} of ${heroImages.length}`}>{index + 1} / {heroImages.length}</span>
          <button type="button" aria-label="Next hero image" onClick={() => step(1)}><ChevronRight /></button>
        </>}
      </div>
    </div>
  </section>;
}

export function Gallery({ preview = false }: { preview?: boolean }) {
  const [category, setCategory] = useState<(typeof galleryCategories)[number]>('All');
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const touchStart = useRef(0);
  const visible = gallery.filter(item => item.published && (category === 'All' || item.category === category));
  const items = preview ? visible.slice(0, 6) : visible;
  const item = items[index];
  function step(offset: number) { setIndex(current => (current + offset + items.length) % items.length); }
  function open(event: React.MouseEvent<HTMLButtonElement>, position: number) {
    trigger.current = event.currentTarget;
    setIndex(position);
    dialog.current?.showModal();
  }
  function card(photo: GalleryItem, position: number) {
    return <button className="gallery-item" type="button" key={photo.src} onClick={event => open(event, position)} aria-label={`View ${photo.title}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" />
      <span>{photo.title}<Maximize2 size={17} /></span>
    </button>;
  }
  return <>
    {gallery.some(photo => photo.published && photo.illustrative) && <p className="media-note">Images of campus, classroom activities and school life.</p>}
    {!preview && <div className="filters" role="group" aria-label="Filter gallery">{galleryCategories.map(label => <button key={label} type="button" aria-pressed={label === category} onClick={() => { setCategory(label); setIndex(0); }}>{label}</button>)}</div>}
    {items.length ? <div className="gallery-grid">{items.map(card)}</div> : <p className="empty-state">No images are available in this category.</p>}
    <dialog className="lightbox" ref={dialog} aria-label="Gallery image viewer" onClose={() => trigger.current?.focus()} onClick={event => {
      if (event.target === event.currentTarget) dialog.current?.close();
    }} onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        step(event.key === 'ArrowLeft' ? -1 : 1);
      }
    }}>
      {item && <div className="lightbox-wrap">
        <button className="lightbox-close" type="button" aria-label="Close image viewer" onClick={() => dialog.current?.close()}><X /></button>
        <div className="lightbox-image" onTouchStart={event => { touchStart.current = event.changedTouches[0].clientX; }} onTouchEnd={event => {
          const delta = event.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(delta) >= 45) step(delta > 0 ? -1 : 1);
        }}><Image src={item.src} alt={item.alt} fill sizes="90vw" /></div>
        <div className="lightbox-caption">
          <button type="button" aria-label="Previous image" disabled={items.length < 2} onClick={() => step(-1)}><ChevronLeft /></button>
          <p aria-live="polite">{item.title} · {index + 1} / {items.length}{item.date && <small>{item.date}</small>}</p>
          <button type="button" aria-label="Next image" disabled={items.length < 2} onClick={() => step(1)}><ChevronRight /></button>
        </div>
      </div>}
    </dialog>
  </>;
}
