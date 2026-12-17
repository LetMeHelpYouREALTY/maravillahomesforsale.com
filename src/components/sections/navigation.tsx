'use client';

import { useState } from 'react';
import Link from 'next/link';
import SiteImage from '@/components/ui/site-image';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { AGENT_NAME, AGENT_PHOTO } from '@/lib/config/agent';
import { BUSINESS_INFO } from '@/lib/config/business-info';

export default function Navigation() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/homes', label: 'Homes for Sale' },
    { href: '/sell', label: 'Sell' },
    { href: '/about', label: 'About' },
    { href: '/buyers-guide', label: "Buyer's Guide" },
    { href: '/neighborhood', label: 'Neighborhood' },
    { href: '/schools', label: 'Schools' },
    { href: '/map-and-nearby-places', label: 'Map & Nearby' },
    { href: '/real-estate-services', label: 'Services' },
    { href: '/resources', label: 'Resources' },
    { href: '/contact', label: 'Contact' },
  ];

  const primaryDesktopLinks = navLinks.filter((link) =>
    ['/', '/homes', '/sell', '/neighborhood', '/contact'].includes(link.href)
  );
  const extraDesktopLinks = navLinks.filter(
    (link) => !primaryDesktopLinks.some((p) => p.href === link.href)
  );

  return (
    <nav className='bg-white/95 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center gap-4 min-h-16 py-2'>
          <Link
            href='/'
            className='flex items-center gap-2.5 shrink-0 min-w-0'
            aria-label={BUSINESS_INFO.name}
            title={BUSINESS_INFO.name}
          >
            <SiteImage
              src={AGENT_PHOTO.srcThumb}
              alt={AGENT_PHOTO.alt}
              width={40}
              height={40}
              className='h-9 w-9 xl:h-10 xl:w-10 rounded-full bg-white object-contain shrink-0'
              priority
            />
            <span className='min-w-0'>
              <span className='block text-base xl:text-xl font-semibold text-[#0A2540] leading-snug truncate max-w-[11rem] sm:max-w-none sm:whitespace-normal'>
                <span className='hidden sm:inline'>Maravilla Homes for Sale</span>
                <span className='sm:hidden'>Maravilla Homes</span>
              </span>
              <span className='hidden lg:block text-[11px] xl:text-xs font-medium text-[#3A8DDE] leading-tight'>
                {AGENT_NAME}, REALTOR®
              </span>
            </span>
          </Link>

          <div className='hidden xl:flex items-center gap-5 shrink'>
            {primaryDesktopLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className='text-sm text-[#0A2540] hover:text-[#3A8DDE] transition-colors whitespace-nowrap'
              >
                {link.label}
              </Link>
            ))}
            <details className='relative group'>
              <summary className='list-none cursor-pointer text-sm text-[#0A2540] hover:text-[#3A8DDE] whitespace-nowrap'>
                More
              </summary>
              <div className='absolute right-0 mt-2 w-48 rounded-md border bg-white shadow-lg py-2 z-50'>
                {extraDesktopLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className='block px-4 py-2 text-sm text-[#0A2540] hover:bg-[#F7F9FC]'
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </details>
          </div>

          <div className='flex items-center gap-2'>
            <div className='hidden md:block'>
              <Button
                asChild
                size='sm'
                className='bg-[#3A8DDE] hover:bg-[#2A7DCE] text-white whitespace-nowrap'
              >
                <Link href='/contact'>Consult</Link>
              </Button>
            </div>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild className='xl:hidden'>
                <Button variant='ghost' size='icon'>
                  <Menu className='h-6 w-6 text-[#0A2540]' />
                  <span className='sr-only'>Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side='right' className='w-[300px] sm:w-[400px]'>
                <div className='flex flex-col space-y-4 mt-8'>
                  <p className='text-2xl font-bold text-[#0A2540] mb-4'>Maravilla – Menu</p>
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className='text-[#0A2540] hover:text-[#3A8DDE] transition-colors duration-200 text-lg py-2'
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className='pt-4'>
                    <Button
                      asChild
                      className='w-full bg-[#3A8DDE] hover:bg-[#2A7DCE] text-white'
                    >
                      <Link href='/contact' onClick={() => setOpen(false)}>
                        Schedule a Consultation
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}