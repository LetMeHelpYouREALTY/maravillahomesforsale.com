import { Suspense } from 'react';
import RealScoutOfficeWidget from '@/components/sections/realscout-office-widget';
import ListingsSkeleton from '@/components/skeletons/listings-skeleton';
import SectionHeadingMedia from '@/components/SectionHeadingMedia';

/**
 * Dr. Jan Duffy office listings (RealScout) — placed directly under the page hero.
 */
export default function OfficeListingsSection() {
  return (
    <section
      className='py-12 md:py-16 bg-[#F7F9FC] border-b border-gray-200'
      aria-labelledby='office-listings-heading'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-8'>
          <h2 id='office-listings-heading' className='text-2xl md:text-3xl font-semibold text-[#0A2540] mb-2'>
            Maravilla listings from Dr. Jan Duffy
          </h2>
          <SectionHeadingMedia heading='Maravilla Listings from Dr. Jan Duffy' />
          <p className='text-base md:text-lg text-gray-600 max-w-2xl mx-auto'>
            Browse current office listings. Dr. Jan Duffy, REALTOR®, licensed since 2008 · 35 years in Las Vegas.
          </p>
        </div>
        <div className='bg-white rounded-xl p-4 sm:p-8 shadow-lg border border-gray-200'>
          <Suspense fallback={<ListingsSkeleton />}>
            <RealScoutOfficeWidget
              agentEncodedId='QWdlbnQtMjI1MDUw'
              showMap={true}
              listingsPerPage='12'
            />
          </Suspense>
        </div>
      </div>
    </section>
  );
}