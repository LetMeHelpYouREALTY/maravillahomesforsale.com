'use client';

import { usePathname } from 'next/navigation';
import OfficeListingsSection from '@/components/sections/office-listings-section';

type HomepageListingsSlotProps = {
  /** inner = after PageMediaBanner on non-home routes; home = after Hero on `/` */
  placement: 'inner' | 'home';
};

export default function HomepageListingsSlot({ placement }: HomepageListingsSlotProps) {
  const pathname = usePathname() ?? '/';
  const isHome = pathname === '/';

  if (placement === 'inner' && !isHome) {
    return <OfficeListingsSection />;
  }

  if (placement === 'home' && isHome) {
    return <OfficeListingsSection />;
  }

  return null;
}