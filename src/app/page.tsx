import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import PageLayout from '@/components/layout/page-layout';
import Hero from '@/components/sections/hero';
import KcmVideosSection from '@/components/sections/kcm-videos-section';
import LuxuryEstateGuide from '@/components/sections/luxury-estate-guide';
import HomepageListingsSlot from '@/components/layout/homepage-listings-slot';
import RecentSales from '@/components/sections/recent-sales';
import MarketSnapshot from '@/components/sections/market-snapshot';
import JustSoldGallery from '@/components/sections/just-sold-gallery';
import PropertyCategoriesSkeleton from '@/components/skeletons/property-categories-skeleton';
import CommunitiesSkeleton from '@/components/skeletons/communities-skeleton';
import BlogPostsSkeleton from '@/components/skeletons/blog-posts-skeleton';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BuyerSellerPaths from '@/components/sections/buyer-seller-paths';
import { KCM_VIDEOS_URL } from '@/data/guides';
import {
  generateMetadata as genMetadata,
  generateWebPageSchema,
  generateVideoGallerySchema,
} from '@/lib/metadata';
import { HOMEPAGE_OG_IMAGE } from '@/lib/config/agent';
import { KCM_VIDEO_ENTRIES } from '@/data/kcm-videos';
import SectionHeadingMedia from '@/components/SectionHeadingMedia';


const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.maravillahomesforsale.com'
).replace(/\/$/, '');

// Dynamically import heavy components with loading states
const DynamicHomeEvaluation = dynamic(
  () => import('@/components/sections/home-evaluation'),
  {
    loading: () => (
      <section className='py-20 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <div className='h-10 w-64 bg-gray-200 animate-pulse rounded mx-auto mb-4'></div>
            <div className='h-6 w-96 bg-gray-200 animate-pulse rounded mx-auto'></div>
          </div>
          <div className='max-w-2xl mx-auto'>
            <div className='h-96 bg-gray-100 animate-pulse rounded-xl'></div>
          </div>
        </div>
      </section>
    ),
    ssr: true,
  }
);

const DynamicPropertyCategories = dynamic(
  () => import('@/components/sections/property-categories'),
  {
    loading: () => <PropertyCategoriesSkeleton />,
    ssr: true,
  }
);

const DynamicFeaturedCommunities = dynamic(
  () => import('@/components/sections/featured-communities'),
  {
    loading: () => <CommunitiesSkeleton />,
    ssr: true,
  }
);

const DynamicBlogPosts = dynamic(
  () => import('@/components/sections/blog-posts'),
  {
    loading: () => <BlogPostsSkeleton />,
    ssr: true,
  }
);

// Incremental Static Regeneration - revalidate every hour for fresh market data
export const revalidate = 3600; // 1 hour

const homepageTitle =
  'Luxury Maravilla Homes for Sale | North Las Vegas | Dr. Jan Duffy';
const homepageDescription =
  'Luxury Maravilla estate homes in North Las Vegas ZIP 89031. Private tours, listing strategy, and market analysis from Dr. Jan Duffy, REALTOR®. Call (702) 500-1953.';

export const metadata = genMetadata({
  title: homepageTitle,
  description: homepageDescription,
  keywords:
    'Maravilla homes for sale, North Las Vegas real estate, Maravilla Las Vegas, Dr. Jan Duffy REALTOR, first-time home buyer North Las Vegas, homes for sale Maravilla',
  path: '/',
  image: HOMEPAGE_OG_IMAGE.src,
});

export default function Home() {
  return (
    <PageLayout>
      <article>
        <Hero />
        <HomepageListingsSlot placement='home' />
        <LuxuryEstateGuide />

        <BuyerSellerPaths />


        {/* Market Data Preview - Moved up to show market strength early */}
        <section
          className='py-16 bg-linear-to-r from-[#0A2540] to-[#1a3a5c]'
          aria-labelledby='market-overview-heading'
        >
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
            <h2
              id='market-overview-heading'
              className='text-3xl font-bold text-white mb-4'
            >
              Maravilla market overview
            </h2>
            <SectionHeadingMedia
              heading='Maravilla market overview'
              linkedHeadingId='market-overview-heading'
            />
            <h3 className='text-xl text-[#E8DCC8] font-medium mb-4'>
              ZIP 89031 median sold range (public data)
            </h3>
            <p className='text-lg text-white/90 mb-8 max-w-3xl mx-auto'>
              Public ZIP 89031 figures as of September 2026 put median sold prices
              in the mid-$400s. Maravilla floor plans differ — call for current comps.
            </p>
            <div className='grid md:grid-cols-4 gap-6 mb-8'>
              <div className='bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20'>
                <div className='text-3xl font-bold text-white mb-1'>~$415K–$437K</div>
                <div className='text-white/90 text-sm'>ZIP 89031 median sold range</div>
              </div>
              <div className='bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20'>
                <div className='text-3xl font-bold text-white mb-1'>~38–44</div>
                <div className='text-white/90 text-sm'>Days on market (ZIP)</div>
              </div>
              <div className='bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20'>
                <div className='text-3xl font-bold text-white mb-1'>1,519–2,947</div>
                <div className='text-white/90 text-sm'>Maravilla square footage</div>
              </div>
              <div className='bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20'>
                <div className='text-3xl font-bold text-white mb-1'>17</div>
                <div className='text-white/90 text-sm'>Floor plans in community</div>
              </div>
            </div>
            <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
              <Button
                asChild
                className='bg-[#16B286] hover:bg-[#15A276] text-white'
              >
                <Link href='/market-data'>
                  View Full Market Report <ArrowRight className='ml-2 h-4 w-4' />
                </Link>
              </Button>
              <Button
                asChild
                variant='outline'
                className='bg-white/10 hover:bg-white/20 text-white border-white/30'
              >
                <a href={KCM_VIDEOS_URL} target='_blank' rel='noopener noreferrer'>
                  <Play className='mr-2 h-4 w-4' aria-hidden /> Watch: Home Sales Picked Up Coming into 2026
                </a>
              </Button>
            </div>
          </div>
        </section>

        <MarketSnapshot />
        <Suspense fallback={<PropertyCategoriesSkeleton />}>
          <DynamicPropertyCategories />
        </Suspense>
        <Suspense fallback={<CommunitiesSkeleton />}>
          <DynamicFeaturedCommunities />
        </Suspense>
        <DynamicHomeEvaluation />
        <JustSoldGallery />
        <RecentSales />
        <Suspense fallback={<BlogPostsSkeleton />}>
          <DynamicBlogPosts />
        </Suspense>

        <KcmVideosSection limit={4} heading='Latest Market Videos' />

        {/* Strategic Internal Links for Sitelinks Optimization */}
        <section className='py-12 bg-gray-50 border-t border-gray-200'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <nav aria-label='Site navigation' className='text-center'>
              <h2 className='sr-only'>Maravilla – Site Navigation</h2>
              <ul className='flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm'>
                <li>
                  <Link
                    href='/homes'
                    className='text-[#0A2540] hover:text-[#3A8DDE] hover:underline transition-colors font-medium'
                  >
                    Homes for Sale
                  </Link>
                </li>
                <li>
                  <Link
                    href='/neighborhood'
                    className='text-[#0A2540] hover:text-[#3A8DDE] hover:underline transition-colors font-medium'
                  >
                    Neighborhood Guide
                  </Link>
                </li>
                <li>
                  <Link
                    href='/market-data'
                    className='text-[#0A2540] hover:text-[#3A8DDE] hover:underline transition-colors font-medium'
                  >
                    Market Data
                  </Link>
                </li>
                <li>
                  <Link
                    href='/market-insights'
                    className='text-[#0A2540] hover:text-[#3A8DDE] hover:underline transition-colors font-medium'
                  >
                    Market Insights
                  </Link>
                </li>
                <li>
                  <Link
                    href='/home-valuation'
                    className='text-[#0A2540] hover:text-[#3A8DDE] hover:underline transition-colors font-medium'
                  >
                    Home Valuation
                  </Link>
                </li>
                <li>
                  <Link
                    href='/sell'
                    className='text-[#0A2540] hover:text-[#3A8DDE] hover:underline transition-colors font-medium'
                  >
                    Sell Your Home
                  </Link>
                </li>
                <li>
                  <Link
                    href='/homes'
                    className='text-[#0A2540] hover:text-[#3A8DDE] hover:underline transition-colors font-medium'
                  >
                    New Construction
                  </Link>
                </li>
                <li>
                  <Link
                    href='/schools'
                    className='text-[#0A2540] hover:text-[#3A8DDE] hover:underline transition-colors font-medium'
                  >
                    Schools
                  </Link>
                </li>
                <li>
                  <Link
                    href='/neighborhood'
                    className='text-[#0A2540] hover:text-[#3A8DDE] hover:underline transition-colors font-medium'
                  >
                    HOA Information
                  </Link>
                </li>
                <li>
                  <Link
                    href='/contact'
                    className='text-[#0A2540] hover:text-[#3A8DDE] hover:underline transition-colors font-medium'
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </section>
      </article>

      {/* Structured Data - FAQ schema is output by PageFAQSection in layout */}
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            generateWebPageSchema({
              name: homepageTitle,
              description: homepageDescription,
              url: baseUrl,
            }),
            generateVideoGallerySchema(
              KCM_VIDEO_ENTRIES.map((v) => ({
                id: v.id,
                title: v.title,
                description: v.description,
                url: v.url,
              })),
              'Maravilla Homes for Sale: Latest Market Videos'
            ),
          ]),
        }}
      />
    </PageLayout>
  );
}
