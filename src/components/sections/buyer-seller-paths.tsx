import Link from 'next/link';
import {
  ArrowRight,
  DollarSign,
  FileText,
  Home as HomeIcon,
  MapPin,
  TrendingUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

type PathCard = {
  href: string;
  label: string;
  description: string;
  ariaLabel: string;
  icon: typeof HomeIcon;
  iconClassName: string;
};

const buyerPaths: PathCard[] = [
  {
    href: '/homes',
    label: 'Browse Homes',
    description: 'View all available properties',
    ariaLabel: 'Browse homes for sale in Maravilla',
    icon: HomeIcon,
    iconClassName: 'text-[#3A8DDE]',
  },
  {
    href: '/neighborhood',
    label: 'Explore Maravilla',
    description: 'Learn about the neighborhood',
    ariaLabel: 'Explore Maravilla neighborhood',
    icon: MapPin,
    iconClassName: 'text-[#16B286]',
  },
  {
    href: '/market-data',
    label: 'Market Insights',
    description: 'Latest trends and statistics',
    ariaLabel: 'View market insights and trends',
    icon: TrendingUp,
    iconClassName: 'text-[#0A2540]',
  },
  {
    href: '#faqs',
    label: 'Common Questions',
    description: 'FAQs about Maravilla',
    ariaLabel: 'Jump to frequently asked questions',
    icon: ArrowRight,
    iconClassName: 'text-[#3A8DDE]',
  },
];

const sellerPaths: PathCard[] = [
  {
    href: '/home-valuation',
    label: 'Home Valuation',
    description: 'Estimate your Maravilla home value',
    ariaLabel: 'Request a home valuation in Maravilla',
    icon: DollarSign,
    iconClassName: 'text-[#16B286]',
  },
  {
    href: '/sell',
    label: 'Sell Your Home',
    description: 'List and market with Dr. Jan Duffy',
    ariaLabel: 'Learn about selling your home in Maravilla',
    icon: HomeIcon,
    iconClassName: 'text-[#3A8DDE]',
  },
  {
    href: '/guides/selling-house-winter-2026',
    label: 'Seller Guide',
    description: 'Pricing, prep, and timing tips',
    ariaLabel: 'Read the selling your house guide',
    icon: FileText,
    iconClassName: 'text-[#0A2540]',
  },
  {
    href: '/real-estate-services',
    label: 'Listing Services',
    description: 'Full-service representation',
    ariaLabel: 'View real estate services for sellers',
    icon: TrendingUp,
    iconClassName: 'text-[#3A8DDE]',
  },
];

const secondaryLinks = [
  { href: '/about', label: 'About Dr. Jan Duffy' },
  { href: '/buyers-guide', label: "Buyer's Guide" },
  { href: '/schools', label: 'Schools' },
  { href: '/resources', label: 'Resources' },
] as const;

function PathCardButton({ card }: { card: PathCard }) {
  const Icon = card.icon;
  return (
    <Link href={card.href} className='block' aria-label={card.ariaLabel}>
      <Button
        variant='outline'
        className='w-full h-auto py-6 flex-col gap-2 hover:bg-[#F7F9FC]'
      >
        <Icon className={`h-8 w-8 ${card.iconClassName}`} aria-hidden='true' />
        <span className='text-lg font-semibold'>{card.label}</span>
        <span className='text-sm text-gray-600 text-center'>
          {card.description}
        </span>
      </Button>
    </Link>
  );
}

function PathGroup({
  id,
  title,
  cards,
}: {
  id: string;
  title: string;
  cards: PathCard[];
}) {
  return (
    <div>
      <h3
        id={id}
        className='text-lg font-semibold text-[#0A2540] text-center mb-4'
      >
        {title}
      </h3>
      <ul className='grid sm:grid-cols-2 gap-6 list-none p-0 m-0'>
        {cards.map((card) => (
          <li key={card.href}>
            <PathCardButton card={card} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function BuyerSellerPaths() {
  return (
    <section
      className='py-12 bg-white border-b'
      aria-labelledby='buyer-seller-paths-heading'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <h2
          id='buyer-seller-paths-heading'
          className='text-2xl md:text-3xl font-semibold text-[#0A2540] text-center mb-8'
        >
          Paths for buyers and sellers
        </h2>
        <nav aria-label='Buyer and seller navigation shortcuts'>
          <div className='grid lg:grid-cols-2 gap-10 lg:gap-12'>
            <PathGroup id='paths-for-buyers' title='For buyers' cards={buyerPaths} />
            <PathGroup id='paths-for-sellers' title='For sellers' cards={sellerPaths} />
          </div>
          <p className='text-center text-gray-600 mt-8 text-sm'>
            {secondaryLinks.map((link, index) => (
              <span key={link.href}>
                {index > 0 ? (
                  <span className='text-gray-400 mx-2' aria-hidden='true'>
                    ·
                  </span>
                ) : null}
                <Link
                  href={link.href}
                  className='text-[#3A8DDE] hover:underline font-medium'
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </p>
        </nav>
      </div>
    </section>
  );
}