'use client';

import Link from 'next/link';
import SiteImage from '@/components/ui/site-image';
import { AGENT_NAME, AGENT_PHOTO } from '@/lib/config/agent';
import { BUSINESS_INFO } from '@/lib/config/business-info';

export default function Hero() {
  const backgroundImage = '/images/luxury/hero-home.jpg';

  return (
    <section className='relative min-h-[92vh] flex items-center justify-center overflow-hidden'>
      <div className='absolute inset-0 w-full h-full'>
        <div className='absolute inset-0 bg-[#050D18]' aria-hidden />
        <div className='absolute inset-0 w-full h-full'>
          <SiteImage
            src={backgroundImage}
            alt='Luxury desert-modern estate home exterior in Maravilla, North Las Vegas'
            fill
            priority
            fetchPriority='high'
            className='object-cover'
            sizes='100vw'
            quality={75}
            aria-hidden='true'
          />
        </div>
      </div>

      <div
        className='absolute inset-0 bg-gradient-to-r from-[#050D18]/92 via-[#0A2540]/75 to-[#0A2540]/35 z-[1]'
        aria-hidden
      />

      <div className='relative z-10 text-center text-white max-w-4xl mx-auto px-4 pt-24 pb-16'>
        <p className='text-sm md:text-base uppercase tracking-[0.25em] text-[#E8DCC8] mb-4 animate-fade-in'>
          North Las Vegas · ZIP 89031
        </p>
        <h1 className='text-4xl md:text-6xl lg:text-7xl font-semibold mb-6 leading-[1.1] animate-fade-in luxury-hero-title'>
          Luxury Maravilla homes, represented with precision
        </h1>

        <p className='speakable text-lg md:text-xl mb-8 text-[#E8E6E1] max-w-2xl mx-auto leading-relaxed animate-fade-in-delay-2'>
          Private tours, listing strategy, and market analysis for Maravilla estate homes.
          Call {BUSINESS_INFO.phone.display}.
        </p>

        <div className='flex justify-center mb-6 animate-fade-in-delay-2'>
          <SiteImage
            src={AGENT_PHOTO.src}
            alt={AGENT_PHOTO.alt}
            width={160}
            height={160}
            className='h-28 w-28 md:h-36 md:w-36 rounded-full bg-white/95 object-contain shadow-2xl ring-2 ring-[#C9A962]/80'
            priority
          />
        </div>
        <p className='text-sm md:text-base text-white/90 mb-8'>
          {AGENT_NAME}, REALTOR® · Licensed since 2008 · 35 years in Las Vegas
        </p>

        <div className='flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-2'>
          <Link
            href='/contact'
            className='bg-[#C9A962] text-[#0A2540] px-8 py-4 rounded-sm text-lg font-semibold hover:bg-[#D4B87A] transition-colors shadow-lg'
            aria-label='Schedule a private consultation with Dr. Jan Duffy'
          >
            Schedule a Private Consultation
          </Link>
          <Link
            href='/homes'
            className='border border-white/40 text-white px-8 py-4 rounded-sm text-lg font-semibold hover:bg-white/10 transition-colors'
            aria-label='View Maravilla homes for sale'
          >
            View Listings
          </Link>
        </div>
      </div>
    </section>
  );
}