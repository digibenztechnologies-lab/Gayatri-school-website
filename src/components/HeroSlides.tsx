'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { heroImages } from '@/data/images';

export function useHeroSlides(enabled = true) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!enabled || heroImages.length < 2) return;
    const timer = window.setTimeout(() => setIndex(current => (current + 1) % heroImages.length), 5000);
    return () => window.clearTimeout(timer);
  }, [enabled, index]);
  function step(offset: number) {
    setIndex(current => (current + offset + heroImages.length) % heroImages.length);
  }
  return { index, step };
}

export function HeroSlideImages({ index, mobile = false }: { index: number; mobile?: boolean }) {
  return heroImages.map((image, position) => <Image
    key={image.src}
    src={image.src}
    alt={mobile ? '' : image.alt}
    aria-hidden={mobile || position !== index}
    fill
    preload={!mobile && position === 0}
    loading={!mobile && position === 0 ? undefined : 'eager'}
    sizes="100vw"
    quality={85}
    className={`${mobile ? 'inner-hero-slide' : 'hero-image'}${position === index ? ' is-active' : ''}`}
  />);
}

export function MobileHeroSlides() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 670px)');
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const { index } = useHeroSlides(mobile);
  if (!mobile) return null;
  return <div className="mobile-hero-slides" aria-hidden="true">
    <HeroSlideImages index={index} mobile />
  </div>;
}
