import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  Coffee,
  MapPin,
  Phone,
  Clock,
  Star,
  ArrowUpRight,
  Menu as MenuIcon,
  X,
  Heart,
  Sparkles,
  Utensils,
  Home as HomeIcon,
  Navigation,
  ChevronRight,
  CheckCircle2,
  Maximize2
} from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  category: 'Cold Coffee' | 'Fresh Bites';
  badge: string;
  description: string;
  details: string;
  priceLabel: string;
  image: string;
  alt: string;
}

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  span: string;
  aspect: string;
  image: string;
}

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const BUSINESS_INFO = {
  name: 'LUJAN COFFEE SHOP',
  tagline: 'Espresso Bar & Neighborhood Kitchen',
  addressLine1: '1161 E Altamonte Dr #1019',
  addressLine2: 'Altamonte Springs, FL 32701, USA',
  fullAddress: '1161 E Altamonte Dr #1019, Altamonte Springs, FL 32701, USA',
  phoneDisplay: '1 407-437-2368',
  phoneHref: 'tel:14074372368',
  instagramUrl: 'https://www.instagram.com/lujan_coffee/',
  instagramHandle: '@lujan_coffee',
  rating: '4.8',
  reviewCount: 53,
  priceRange: '$1–10',
  openingNote: 'Opens at 9:00 AM',
  hoursDisclaimer: 'Verify daily hours before visiting',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=LUJAN+COFFEE+SHOP+1161+E+Altamonte+Dr+%231019+Altamonte+Springs+FL+32701',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=1161+E+Altamonte+Dr+%231019,+Altamonte+Springs,+FL+32701',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=1161%20E%20Altamonte%20Dr%20%231019,%20Altamonte%20Springs,%20FL%2032701&t=&z=15&ie=UTF8&iwloc=&output=embed'
};

const MENU_ITEMS: MenuItem[] = [
  {
    id: 'cold-brew',
    name: 'Cold Brew',
    category: 'Cold Coffee',
    badge: 'House Favorite',
    description:
      'Slow-steeped in small batches for an ultra-smooth, low-acidity profile with naturally sweet notes of dark cocoa and toasted caramel.',
    details:
      'Crafted daily and served over crystal ice. Enjoy it black to appreciate its velvety clarity or customized with your choice of milk.',
    priceLabel: '$1–10 · Ask in-store for size pricing',
    image:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=1200&q=85',
    alt: 'Artisan Cold Brew coffee poured over crystal clear ice in a glass'
  },
  {
    id: 'iced-coffee',
    name: 'Iced Coffee',
    category: 'Cold Coffee',
    badge: 'Refreshing Classic',
    description:
      'Freshly brewed specialty roast chilled to perfection and poured over ice for a crisp, aromatic, and revitalizing Florida afternoon pick-me-up.',
    details:
      'Brewed fresh throughout the morning to preserve bright aromatics and balanced body. Available unsweetened or lightly sweetened to taste.',
    priceLabel: '$1–10 · Ask in-store for size pricing',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=85',
    alt: 'Chilled iced coffee swirling with cream in a tall glass'
  },
  {
    id: 'savory-pastry',
    name: 'Savory Pastry',
    category: 'Fresh Bites',
    badge: 'Baked Fresh',
    description:
      'Delicate, golden-baked flaky layers crafted with rich savory fillings—made to pair effortlessly with a morning espresso or cold brew.',
    details:
      'Warm from the oven with crisp, buttery lamination and comforting savory flavors. Rotating daily selections available while fresh batches last.',
    priceLabel: '$1–10 · Ask in-store for daily selection',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85',
    alt: 'Golden flaky artisan savory pastries arranged on warm linen'
  },
  {
    id: 'hawaiian-empanadas',
    name: 'Hawaiian Empanadas',
    category: 'Fresh Bites',
    badge: 'Community Signature',
    description:
      'Our beloved golden-crusted empanadas inspired by island warmth—featuring a crisp, tender pastry shell with a crave-worthy savory-sweet filling.',
    details:
      'A signature favorite praised by our regulars. Handcrafted with care in our family kitchen and served warm for breakfast or lunch.',
    priceLabel: '$1–10 · Ask in-store for daily pricing',
    image:
      'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1200&q=85',
    alt: 'Golden baked empanadas served warm on rustic stoneware'
  }
];

const VALUE_PILLARS = [
  {
    icon: Heart,
    title: 'Family-Owned Hospitality',
    description:
      'Run with pride by a local family who greets every guest like a neighbor, remembering your name and how you take your morning cup.'
  },
  {
    icon: Coffee,
    title: 'Quality Coffee',
    description:
      'Thoughtfully dialed-in espresso, slow-steeped cold brew, and freshly brewed coffees crafted with patience, precision, and care.'
  },
  {
    icon: Utensils,
    title: 'Delicious Fresh Bites',
    description:
      'From our famous Hawaiian empanadas to flaky savory pastries, every bite is prepared to complement our coffee menu.'
  },
  {
    icon: HomeIcon,
    title: 'Welcoming Neighborhood Atmosphere',
    description:
      'A sunlit, unhurried Altamonte Springs haven designed for quiet mornings, friendly conversation, and moments that brighten your day.'
  }
];

const REVIEWS = [
  {
    id: 'rev-1',
    quote: 'Amazing services, amazing food, amazing coffee, amazing Hawaiian empanadas!!',
    author: 'Local Google Reviewer',
    highlight: 'Hawaiian Empanadas & Coffee',
    rating: 5
  },
  {
    id: 'rev-2',
    quote: 'Superb service and lovely family runs this mom and pop coffee spot.',
    author: 'Local Google Reviewer',
    highlight: 'Family Hospitality',
    rating: 5
  }
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Handcrafted Espresso & Pour',
    category: 'Specialty Coffee',
    span: 'md:col-span-2 md:row-span-2',
    aspect: 'aspect-[4/3] md:aspect-auto md:h-full',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85'
  },
  {
    id: 'gal-2',
    title: 'Slow-Steeped Cold Brew',
    category: 'Cold Brew',
    span: 'md:col-span-1 md:row-span-1',
    aspect: 'aspect-[4/3]',
    image:
      'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 'gal-3',
    title: 'Golden Hawaiian Empanadas',
    category: 'Hawaiian Empanadas',
    span: 'md:col-span-1 md:row-span-1',
    aspect: 'aspect-[4/3]',
    image:
      'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 'gal-4',
    title: 'Chilled Morning Iced Coffee',
    category: 'Iced Coffee',
    span: 'md:col-span-1 md:row-span-1',
    aspect: 'aspect-[4/3]',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 'gal-5',
    title: 'Warm Cafe Interior & Light',
    category: 'Interior & Atmosphere',
    span: 'md:col-span-1 md:row-span-1',
    aspect: 'aspect-[4/3]',
    image:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 'gal-6',
    title: 'Artisan Savory Pastries',
    category: 'Savory Pastries',
    span: 'md:col-span-2 md:row-span-1',
    aspect: 'aspect-[16/9]',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=85'
  }
];

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' }
];

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay,
      ease: easeCurve
    }
  })
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'All' | 'Cold Coffee' | 'Fresh Bites'>('All');
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [orderNote, setOrderNote] = useState('');
  const [selectedPickupItems, setSelectedPickupItems] = useState<string[]>([
    'Cold Brew',
    'Hawaiian Empanadas'
  ]);
  const [orderPrepared, setOrderPrepared] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const hasOverlay = Boolean(mobileMenuOpen || selectedMenuItem || orderModalOpen || lightboxItem);
    document.body.style.overflow = hasOverlay ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen, selectedMenuItem, orderModalOpen, lightboxItem]);

  const filteredMenu =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const togglePickupItem = (itemName: string) => {
    setOrderPrepared(false);
    setSelectedPickupItems((prev) =>
      prev.includes(itemName) ? prev.filter((i) => i !== itemName) : [...prev, itemName]
    );
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F2E9] text-[#24211E] selection:bg-[#B77A45] selection:text-white overflow-x-hidden">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#F7F2E9]/95 backdrop-blur-md border-b border-[#E8DCCB] py-3.5 shadow-[0_4px_24px_rgba(56,37,29,0.06)]'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, '#home')}
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="LUJAN COFFEE SHOP Home"
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
                isScrolled
                  ? 'border-[#38251D]/20 bg-[#38251D] text-[#F7F2E9]'
                  : 'border-white/35 bg-white/10 backdrop-blur-sm text-white group-hover:bg-white/20'
              }`}
            >
              <Coffee className="w-4 h-4 stroke-[2]" />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-editorial text-xl sm:text-2xl font-bold tracking-[0.14em] leading-none transition-colors duration-300 ${
                  isScrolled ? 'text-[#38251D]' : 'text-white'
                }`}
              >
                LUJAN
              </span>
              <span
                className={`text-[10px] uppercase tracking-[0.26em] mt-1 font-medium transition-colors duration-300 ${
                  isScrolled ? 'text-[#B77A45]' : 'text-[#E8DCCB]'
                }`}
              >
                Coffee Shop
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 hover:after:w-full after:transition-all after:duration-300 ${
                  isScrolled
                    ? 'text-[#38251D]/85 hover:text-[#38251D] after:bg-[#B77A45]'
                    : 'text-white/90 hover:text-white after:bg-[#E8DCCB]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow LUJAN COFFEE SHOP on Instagram"
              title="Instagram @lujan_coffee"
              className={`p-2.5 rounded-full border transition-all duration-300 ${
                isScrolled
                  ? 'border-[#38251D]/20 text-[#38251D] hover:bg-[#B77A45] hover:text-white hover:border-[#B77A45]'
                  : 'border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-[#F7F2E9] hover:text-[#38251D]'
              }`}
            >
              <InstagramIcon className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => {
                setOrderPrepared(false);
                setOrderModalOpen(true);
              }}
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                isScrolled
                  ? 'bg-[#38251D] text-[#F7F2E9] hover:bg-[#B77A45] shadow-sm'
                  : 'bg-[#F7F2E9] text-[#38251D] hover:bg-[#B77A45] hover:text-white shadow-md'
              }`}
            >
              <span>Order Now</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className={`lg:hidden p-2.5 rounded-full border transition-colors cursor-pointer ${
                isScrolled
                  ? 'border-[#38251D]/20 text-[#38251D] hover:bg-[#E8DCCB]/60'
                  : 'border-white/30 text-white hover:bg-white/15'
              }`}
            >
              <MenuIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#24211E]/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto h-full w-[84%] max-w-sm bg-[#F7F2E9] text-[#38251D] p-7 flex flex-col justify-between shadow-2xl border-l border-[#E8DCCB]"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#E8DCCB]">
                  <div>
                    <p className="font-editorial text-2xl font-bold tracking-[0.14em] text-[#38251D]">
                      LUJAN
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-[#B77A45]">
                      Altamonte Springs, FL
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close menu"
                    className="p-2.5 rounded-full bg-[#E8DCCB]/70 text-[#38251D] hover:bg-[#E8DCCB]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-2" aria-label="Mobile Navigation">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="font-editorial text-2xl font-semibold text-[#38251D] hover:text-[#B77A45] py-2.5 px-2 rounded-lg transition-colors flex items-center justify-between"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-4 h-4 text-[#B77A45]" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#E8DCCB] space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setOrderPrepared(false);
                    setOrderModalOpen(true);
                  }}
                  className="w-full py-3.5 px-5 rounded-full bg-[#38251D] text-[#F7F2E9] font-semibold text-sm tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#B77A45] transition-colors"
                >
                  <span>Order Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-5 rounded-full border border-[#38251D]/25 text-[#38251D] font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#E8DCCB]/60 transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-[#B77A45]" />
                  <span>Instagram ({BUSINESS_INFO.instagramHandle})</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="w-full py-3 px-5 rounded-full border border-[#38251D]/25 text-[#38251D] font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#E8DCCB]/60 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#B77A45]" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section
        id="home"
        className="relative min-h-[92vh] lg:min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#24211E]"
      >
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: easeCurve }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=2200&q=90"
            alt="Handcrafted specialty coffee pour in warm morning light at LUJAN COFFEE SHOP"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#24211E]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#24211E]/85 via-[#24211E]/25 to-[#24211E]/50" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-20 w-full">
          <div className="max-w-3xl">
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#38251D]/80 backdrop-blur-md border border-[#E8DCCB]/25 text-[#F7F2E9] text-xs sm:text-sm font-medium tracking-wide mb-7"
            >
              <span className="text-[#E6A95C] tracking-widest" aria-hidden="true">
                ★★★★★
              </span>
              <span>4.8/5 — Loved by Our Community</span>
            </motion.div>

            <motion.h1
              variants={fadeUpVariant}
              initial="hidden"
              animate="visible"
              custom={0.22}
              className="font-editorial text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold text-white leading-[1.06] tracking-[0.02em] uppercase"
            >
              GOOD COFFEE.{' '}
              <span className="block text-[#E8DCCB] italic font-medium">
                GOOD PEOPLE.
              </span>
              GOOD MOMENTS.
            </motion.h1>

            <motion.p
              variants={fadeUpVariant}
              initial="hidden"
              animate="visible"
              custom={0.35}
              className="mt-6 text-base sm:text-lg lg:text-xl text-[#F7F2E9]/90 leading-relaxed max-w-xl font-normal"
            >
              Your neighborhood coffee spot, serving handcrafted coffee, delicious bites, and a
              little happiness in every cup.
            </motion.p>

            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              animate="visible"
              custom={0.48}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <a
                href="#menu"
                onClick={(e) => scrollToSection(e, '#menu')}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#B77A45] text-white font-semibold text-sm tracking-wider uppercase hover:bg-[#a36937] transition-all duration-300 shadow-lg"
              >
                <span>Explore Our Menu</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-[#F7F2E9]/35 text-white font-semibold text-sm tracking-wider uppercase hover:bg-[#F7F2E9] hover:text-[#38251D] transition-all duration-300"
              >
                <MapPin className="w-4 h-4" />
                <span>Find Our Shop</span>
              </a>
            </motion.div>

            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              animate="visible"
              custom={0.6}
              className="mt-12 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-[#E8DCCB]"
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#B77A45] shrink-0" />
                <span>1161 E Altamonte Dr #1019, Altamonte Springs, FL</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#B77A45] shrink-0" />
                <span>
                  {BUSINESS_INFO.openingNote} · {BUSINESS_INFO.priceRange}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="menu" className="py-24 lg:py-32 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B77A45] block mb-3">
              Handcrafted Daily · {BUSINESS_INFO.priceRange}
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#38251D] leading-[1.08] tracking-tight">
              Signature Sips &amp; Kitchen Favorites
            </h2>
            <p className="mt-4 text-[#24211E]/75 text-base sm:text-lg leading-relaxed">
              Every beverage is brewed with care and paired alongside warm, golden bites made for
              our Altamonte Springs community.
            </p>
          </motion.div>

          <div
            className="inline-flex flex-wrap items-center gap-2 bg-[#E8DCCB]/65 p-1.5 rounded-full border border-[#E8DCCB] self-start lg:self-end"
            role="tablist"
            aria-label="Filter Menu Categories"
          >
            {(['All', 'Cold Coffee', 'Fresh Bites'] as const).map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                    active
                      ? 'bg-[#38251D] text-[#F7F2E9] shadow-sm'
                      : 'text-[#38251D]/75 hover:text-[#38251D]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-8">
          {filteredMenu.map((item, idx) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              onClick={() => setSelectedMenuItem(item)}
              className="group bg-white rounded-3xl overflow-hidden border border-[#E8DCCB] shadow-[0_10px_30px_rgba(56,37,29,0.04)] hover:shadow-[0_20px_45px_rgba(56,37,29,0.11)] transition-all duration-500 flex flex-col cursor-pointer"
            >
              <div className="relative aspect-square overflow-hidden bg-[#E8DCCB]/40">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#F7F2E9]/95 backdrop-blur-sm text-[#38251D] text-[11px] font-semibold tracking-wider uppercase border border-[#E8DCCB]">
                    {item.badge}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B77A45]">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-[1.7rem] font-semibold text-[#38251D] group-hover:text-[#B77A45] transition-colors">
                    {item.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#24211E]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8DCCB]/80 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#38251D]">{BUSINESS_INFO.priceRange}</p>
                    <p className="text-[11px] text-[#24211E]/60">Ask in-store for menu pricing</p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-[#F7F2E9] group-hover:bg-[#38251D] text-[#38251D] group-hover:text-white flex items-center justify-center transition-colors duration-300 shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 p-6 sm:p-7 rounded-2xl bg-[#E8DCCB]/45 border border-[#E8DCCB] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <Sparkles className="w-5 h-5 text-[#B77A45] shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-sm text-[#38251D]/85">
              Looking for espresso classics, custom milk options, or today&apos;s fresh-baked
              batch? Call ahead or stop by our Altamonte Springs counter.
            </p>
          </div>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#38251D] hover:text-[#B77A45] transition-colors shrink-0"
          >
            <Phone className="w-4 h-4 text-[#B77A45]" />
            <span>Call {BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </section>

      <section id="story" className="py-24 lg:py-32 bg-[#E8DCCB]/45 border-y border-[#E8DCCB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6 relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(56,37,29,0.14)] aspect-[4/5] bg-[#38251D]">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=85"
                  alt="Warm, welcoming interior of LUJAN COFFEE SHOP in Altamonte Springs"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 bg-[#38251D] text-[#F7F2E9] p-6 rounded-2xl shadow-xl max-w-xs border border-[#B77A45]/30">
                <p className="font-editorial italic text-xl leading-snug text-[#E8DCCB]">
                  &ldquo;A genuine family-run coffee shop where neighbors gather over warm bites and
                  crafted coffee.&rdquo;
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.22em] text-[#B77A45] font-semibold">
                  Altamonte Springs, FL
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B77A45] block">
                Our Story · Family-Owned &amp; Operated
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#38251D] leading-[1.08] uppercase">
                MORE THAN JUST A COFFEE SHOP.
              </h2>
              <p className="text-base sm:text-lg text-[#24211E]/80 leading-relaxed">
                At <strong>LUJAN COFFEE SHOP</strong>, coffee is never rushed and hospitality is never
                an afterthought. As a proud family-owned local spot on East Altamonte Drive, we
                built our shop around a simple promise: serve thoughtfully crafted coffee and
                comforting, fresh bites in a space that feels like home.
              </p>
              <p className="text-base text-[#24211E]/75 leading-relaxed">
                Whether you&apos;re stopping in for a smooth cold brew before work, cooling down with
                iced coffee on a sunny Florida afternoon, or sharing warm Hawaiian empanadas and
                savory pastries with friends, our family is glad you&apos;re here.
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, '#contact')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#38251D] text-[#F7F2E9] text-xs sm:text-sm font-semibold tracking-wider uppercase hover:bg-[#B77A45] transition-colors"
                >
                  <span>Visit Our Shop</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#38251D]/25 text-[#38251D] text-xs sm:text-sm font-semibold tracking-wide hover:bg-white transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-[#B77A45]" />
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-28 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B77A45] block mb-3">
            Why Choose Us
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#38251D] leading-tight">
            Crafted With Care From First Pour to Last Bite
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {VALUE_PILLARS.map((pillar, index) => {
            const IconComponent = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="bg-white rounded-3xl p-7 border border-[#E8DCCB] shadow-[0_8px_24px_rgba(56,37,29,0.04)] hover:border-[#B77A45]/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#F7F2E9] border border-[#E8DCCB] flex items-center justify-center text-[#B77A45] mb-6">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-[#38251D] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#24211E]/75 leading-relaxed">{pillar.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section
        id="reviews"
        className="py-24 lg:py-32 bg-[#38251D] text-[#F7F2E9] px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#E6A95C] block mb-3">
                Community Love
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight">
                Rated {BUSINESS_INFO.rating}/5 Across {BUSINESS_INFO.reviewCount} Google Reviews
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="px-5 py-3 rounded-2xl bg-white/10 border border-white/15 flex items-center gap-3">
                <span className="text-[#E6A95C] text-base tracking-wider" aria-hidden="true">
                  ★★★★★
                </span>
                <span className="text-sm font-semibold text-white">
                  {BUSINESS_INFO.rating} / 5 ({BUSINESS_INFO.reviewCount} reviews)
                </span>
              </div>
              <a
                href={BUSINESS_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#B77A45] text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:bg-[#a36937] transition-colors"
              >
                <span>Read Google Reviews</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {REVIEWS.map((review, index) => (
              <motion.blockquote
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
                className="bg-[#24211E]/75 border border-[#E8DCCB]/15 rounded-3xl p-8 sm:p-10 flex flex-col justify-between"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-[#E6A95C] mb-5"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#E6A95C] text-[#E6A95C]" />
                    ))}
                  </div>
                  <p className="font-editorial italic text-2xl sm:text-3xl text-white leading-snug">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs sm:text-sm text-[#E8DCCB]/80">
                  <span>{review.author}</span>
                  <span className="text-[#E6A95C] font-medium">{review.highlight}</span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="py-24 lg:py-32 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B77A45] block mb-3">
              Visual Journal
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#38251D] leading-tight">
              Inside LUJAN COFFEE SHOP
            </h2>
          </div>
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#38251D] hover:text-[#B77A45] transition-colors"
          >
            <InstagramIcon className="w-4 h-4 text-[#B77A45]" />
            <span>Follow {BUSINESS_INFO.instagramHandle}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[240px] gap-5">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className={`group relative rounded-3xl overflow-hidden bg-[#E8DCCB]/40 text-left focus:outline-none focus:ring-2 focus:ring-[#B77A45] cursor-pointer ${item.span}`}
            >
              <img
                src={item.image}
                alt={`${item.title} - ${item.category}`}
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#24211E]/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-white">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#E8DCCB] block">
                    {item.category}
                  </span>
                  <p className="font-editorial text-xl font-semibold leading-tight">{item.title}</p>
                </div>
                <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="py-24 lg:py-32 bg-[#E8DCCB]/45 border-t border-[#E8DCCB] px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B77A45] block mb-3">
              Visit &amp; Connect
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#38251D] leading-tight">
              Find Us in Altamonte Springs
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 bg-white rounded-3xl p-8 sm:p-10 border border-[#E8DCCB] shadow-[0_12px_36px_rgba(56,37,29,0.05)] flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[#B77A45] font-semibold">
                    {BUSINESS_INFO.tagline}
                  </p>
                  <h3 className="font-editorial text-3xl font-bold text-[#38251D] mt-1">
                    {BUSINESS_INFO.name}
                  </h3>
                </div>

                <div className="flex items-start gap-3.5 text-sm text-[#24211E]/85">
                  <MapPin className="w-5 h-5 text-[#B77A45] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#38251D]">{BUSINESS_INFO.addressLine1}</p>
                    <p>{BUSINESS_INFO.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-sm text-[#24211E]/85">
                  <Phone className="w-5 h-5 text-[#B77A45] shrink-0 mt-0.5" />
                  <div>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-semibold text-[#38251D] hover:text-[#B77A45] transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    <p className="text-xs text-[#24211E]/65">Call for pickup or questions</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-sm text-[#24211E]/85">
                  <Clock className="w-5 h-5 text-[#B77A45] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#38251D]">{BUSINESS_INFO.openingNote}</p>
                    <p className="text-xs text-[#24211E]/65">{BUSINESS_INFO.hoursDisclaimer}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-sm text-[#24211E]/85">
                  <InstagramIcon className="w-5 h-5 text-[#B77A45] shrink-0" />
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#38251D] hover:text-[#B77A45] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{BUSINESS_INFO.instagramHandle}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E8DCCB] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#38251D] text-[#F7F2E9] text-xs font-semibold tracking-wider uppercase hover:bg-[#B77A45] transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full border border-[#38251D] text-[#38251D] text-xs font-semibold tracking-wider uppercase hover:bg-[#38251D] hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#E8DCCB] shadow-[0_12px_36px_rgba(56,37,29,0.06)] min-h-[360px] bg-white">
              <iframe
                title="LUJAN COFFEE SHOP Map Location"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="w-full h-full min-h-[360px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#24211E] text-[#F7F2E9] pt-16 pb-10 px-5 sm:px-8 lg:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <p className="font-editorial text-3xl font-bold tracking-[0.14em] text-white">
                {BUSINESS_INFO.name}
              </p>
              <p className="text-sm text-[#E8DCCB]/75 max-w-sm leading-relaxed">
                Family-owned specialty coffee shop in Altamonte Springs, Florida, serving crafted
                coffee, savory pastries, and Hawaiian empanadas.
              </p>
              <div className="pt-2">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#E6A95C] hover:text-white transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>Instagram: {BUSINESS_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B77A45] font-semibold">
                Navigation
              </p>
              <ul className="space-y-2.5 text-sm text-[#E8DCCB]/80">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3 text-sm text-[#E8DCCB]/80">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B77A45] font-semibold">
                Shop Details
              </p>
              <p>{BUSINESS_INFO.fullAddress}</p>
              <p>
                <a href={BUSINESS_INFO.phoneHref} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                {BUSINESS_INFO.openingNote} · {BUSINESS_INFO.hoursDisclaimer}
              </p>
              <p className="pt-1">
                <a
                  href={BUSINESS_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#E6A95C] hover:text-white transition-colors"
                >
                  <span>
                    Google Reviews ({BUSINESS_INFO.rating}/5)
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DCCB]/60">
            <p>
              © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
            </p>
            <p>Altamonte Springs, Florida</p>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {selectedMenuItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMenuItem(null)}
            className="fixed inset-0 z-50 bg-[#24211E]/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F7F2E9] rounded-3xl max-w-2xl w-full overflow-hidden border border-[#E8DCCB] shadow-2xl"
            >
              <div className="relative h-64 sm:h-72 bg-[#38251D]">
                <img
                  src={selectedMenuItem.image}
                  alt={selectedMenuItem.alt}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedMenuItem(null)}
                  aria-label="Close item details"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#24211E]/75 text-white flex items-center justify-center hover:bg-[#24211E] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-7 sm:p-8 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B77A45]">
                    {selectedMenuItem.category} · {selectedMenuItem.badge}
                  </span>
                  <span className="text-xs font-semibold text-[#38251D]">
                    {BUSINESS_INFO.priceRange}
                  </span>
                </div>
                <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#38251D]">
                  {selectedMenuItem.name}
                </h3>
                <p className="text-sm sm:text-base text-[#24211E]/85 leading-relaxed">
                  {selectedMenuItem.details}
                </p>
                <div className="pt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const itemName = selectedMenuItem.name;
                      setSelectedMenuItem(null);
                      if (!selectedPickupItems.includes(itemName)) {
                        setSelectedPickupItems((prev) => [...prev, itemName]);
                      }
                      setOrderPrepared(false);
                      setOrderModalOpen(true);
                    }}
                    className="px-6 py-3 rounded-full bg-[#38251D] text-[#F7F2E9] text-xs font-semibold uppercase tracking-wider hover:bg-[#B77A45] transition-colors cursor-pointer"
                  >
                    Add to Pickup List
                  </button>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#38251D]/25 text-[#38251D] text-xs font-semibold uppercase tracking-wider hover:bg-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#B77A45]" />
                    <span>Call Shop</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {orderModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOrderModalOpen(false)}
            className="fixed inset-0 z-50 bg-[#24211E]/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F7F2E9] rounded-3xl max-w-lg w-full p-7 sm:p-8 border border-[#E8DCCB] shadow-2xl space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B77A45]">
                    Pickup &amp; Visit Prep
                  </span>
                  <h3 className="font-editorial text-3xl font-semibold text-[#38251D] mt-1">
                    Plan Your Order at LUJAN
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOrderModalOpen(false)}
                  aria-label="Close order modal"
                  className="p-2 rounded-full bg-[#E8DCCB]/70 text-[#38251D] hover:bg-[#E8DCCB] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#38251D]/75">
                  Select Featured Items
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {MENU_ITEMS.map((item) => {
                    const checked = selectedPickupItems.includes(item.name);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => togglePickupItem(item.name)}
                        className={`p-3 rounded-2xl border text-left text-xs sm:text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#38251D] text-[#F7F2E9] border-[#38251D]'
                            : 'bg-white text-[#38251D] border-[#E8DCCB] hover:border-[#B77A45]'
                        }`}
                      >
                        <span>{item.name}</span>
                        {checked && <CheckCircle2 className="w-4 h-4 text-[#E6A95C] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="order-note"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#38251D]/75"
                >
                  Notes for Calling Ahead (Optional)
                </label>
                <input
                  id="order-note"
                  type="text"
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="e.g., Less ice, extra napkins..."
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-[#E8DCCB] text-sm text-[#24211E] focus:outline-none focus:border-[#B77A45]"
                />
              </div>

              {orderPrepared ? (
                <div className="p-4 rounded-2xl bg-white border border-[#B77A45]/40 text-sm text-[#38251D] space-y-2">
                  <p className="font-semibold">Your pickup checklist is ready:</p>
                  <p className="text-xs text-[#24211E]/80">
                    {selectedPickupItems.length > 0
                      ? selectedPickupItems.join(', ')
                      : 'No items selected yet'}
                    {orderNote ? ` — Note: ${orderNote}` : ''}
                  </p>
                  <p className="text-xs text-[#B77A45]">
                    Call {BUSINESS_INFO.phoneDisplay} to check availability before heading over.
                  </p>
                </div>
              ) : null}

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOrderPrepared(true)}
                  className="flex-1 py-3.5 px-5 rounded-full bg-[#B77A45] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#a36937] transition-colors cursor-pointer"
                >
                  Prepare Pickup List
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#38251D] text-[#F7F2E9] text-xs font-semibold uppercase tracking-wider hover:bg-[#24211E] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}

        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-[#24211E]/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full bg-[#24211E] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            >
              <div className="relative max-h-[75vh] flex items-center justify-center bg-black">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="max-h-[75vh] w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close photo preview"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 sm:p-6 flex items-center justify-between gap-4 text-white">
                <div>
                  <span className="text-xs uppercase tracking-[0.22em] text-[#E6A95C]">
                    {lightboxItem.category}
                  </span>
                  <h3 className="font-editorial text-2xl font-semibold">{lightboxItem.title}</h3>
                </div>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-[#E6A95C]" />
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}