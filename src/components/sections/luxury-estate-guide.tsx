import Link from 'next/link';
import SiteImage from '@/components/ui/site-image';
import { BUSINESS_INFO } from '@/lib/config/business-info';

export default function LuxuryEstateGuide() {
  return (
    <section
      className='py-20 bg-[#F5F1EA] border-b border-[#E2D9CA]'
      aria-labelledby='estate-guide-heading'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid lg:grid-cols-12 gap-12 items-start'>
          <div className='lg:col-span-5'>
            <figure className='relative h-72 md:h-[420px] w-full overflow-hidden rounded-sm shadow-lg'>
              <SiteImage
                src='/images/luxury/interior-great-room.jpg'
                alt='Luxury desert-modern great room and kitchen in a North Las Vegas estate home'
                fill
                className='object-cover'
                sizes='(max-width: 1024px) 100vw, 40vw'
              />
            </figure>
          </div>
          <div className='lg:col-span-7'>
            <p className='text-sm uppercase tracking-[0.2em] text-[#8B7355] mb-3'>
              Berkshire Hathaway HomeServices Nevada Properties
            </p>
            <h2
              id='estate-guide-heading'
              className='text-3xl md:text-4xl font-semibold text-[#0A2540] mb-6 leading-tight'
            >
              Luxury representation for Maravilla estate homes
            </h2>
            <p className='text-lg text-[#3D4F5F] leading-relaxed mb-8'>
              Dr. Jan Duffy guides buyers and sellers through Maravilla and North Las
              Vegas with pricing discipline, private showings, and listing strategy
              backed by MLS data—not generic templates.
            </p>

            <div className='space-y-8'>
              <div>
                <h3 className='text-xl font-semibold text-[#0A2540] mb-2'>
                  Residences from 1,519 to 2,947 square feet
                </h3>
                <p className='text-[#3D4F5F] leading-relaxed'>
                  Seventeen floor plans span single- and two-story desert-contemporary
                  elevations. Call {BUSINESS_INFO.phone.display} for current inventory,
                  lot position, and upgrade packages on active listings.
                </p>
              </div>
              <div>
                <h3 className='text-xl font-semibold text-[#0A2540] mb-2'>
                  Master-planned amenities and corridor access
                </h3>
                <p className='text-[#3D4F5F] leading-relaxed'>
                  Seven community parks, regional open space, and trail connectivity pair
                  with I-15 and I-215 access for commuters and Nellis-area professionals.
                  Explore the{' '}
                  <Link href='/neighborhood' className='text-[#8B7355] underline-offset-2 hover:underline'>
                    neighborhood guide
                  </Link>{' '}
                  and{' '}
                  <Link href='/amenities' className='text-[#8B7355] underline-offset-2 hover:underline'>
                    amenities
                  </Link>
                  .
                </p>
              </div>
              <div>
                <h3 className='text-xl font-semibold text-[#0A2540] mb-2'>
                  School zones by address (CCSD)
                </h3>
                <p className='text-[#3D4F5F] leading-relaxed'>
                  This site covers Clark County School District zones for homebuyers—not
                  commercial school properties. Confirm assignments for any listing before
                  you write an offer on the{' '}
                  <Link href='/schools' className='text-[#8B7355] underline-offset-2 hover:underline'>
                    schools page
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}