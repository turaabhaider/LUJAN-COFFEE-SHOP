import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  ExternalLink,
  Navigation,
  ChevronRight,
  CheckCircle2,
  Maximize2
} from 'lucide-react';

/**
 * LUJAN COFFEE SHOP — Altamonte Springs, FL
 * Luxury Editorial Specialty Coffee Brand Experience
 *
 * Palette:
 * - Warm Cream: #F7F2E9
 * - Espresso Brown: #38251D
 * - Coffee Caramel: #B77A45
 * - Deep Charcoal: #24211E
 * - Soft Beige: #E8DCCB
 * - Pure White: #FFFFFF
 */

// Verified Business Constants (Strict adherence: no '+' in phone, no invented prices/hours)
const BUSINESS_INFO = {
  name: 'LUJAN COFFEE SHOP',
  tagline: 'Espresso Bar & Neighborhood Kitchen',
  addressLine1: '1161 E Altamonte Dr #1019',
  addressLine2: 'Altamonte Springs, FL 32701, USA',
  fullAddress: '1161 E Altamonte Dr #1019, Altamonte Springs, FL 32701, USA',
  phoneDisplay: '1 407-437-2368',
  phoneHref: 'tel:14074372368',
  rating: '4.8',
  reviewCount: 53,
  priceRange: '$1–10',
  openingNote: 'Opens at 9:00 AM',
  hoursDisclaimer: 'Verify daily closing hours before visiting',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=LUJAN+COFFEE+SHOP+1161+E+Altamonte+Dr+%231019+Altamonte+Springs+FL+32701',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=1161+E+Altamonte+Dr+%231019,+Altamonte+Springs,+FL+32701',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=1161%20E%20Altamonte%20Dr%20%231019,%20Altamonte%20Springs,%20FL%2032701&t=&z=15&ie=UTF8&iwloc=&output=embed'
};

// Signature Menu Items (Strictly verified items with placeholder price range)
const MENU_ITEMS = [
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

// Why Choose Us Pillars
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

// Verified Customer Testimonials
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

// Editorial Masonry Gallery
const GALLERY_ITEMS = [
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

// Animation Variants
const fadeUpVariant = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [orderNote, setOrderNote] = useState('');
  const [selectedPickupItems, setSelectedPickupItems] = useState(['Cold Brew', 'Hawaiian Empanadas']);
  const [orderPrepared, setOrderPrepared] = useState(false);

  // Inject Google Fonts for luxury editorial serif & modern sans-serif typography
  useEffect(() => {
    const linkId = 'lujan-editorial-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }
    document.title = 'LUJAN COFFEE SHOP | Specialty Espresso & Hawaiian Empanadas in Altamonte Springs, FL';
  }, []);

  // Handle transparent-to-cream navbar transition on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when modal or mobile drawer is open
  useEffect(() => {
    const hasOverlay = mobileMenuOpen || selectedMenuItem || orderModalOpen || lightboxItem;
    document.body.style.overflow = hasOverlay ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen, selectedMenuItem, orderModalOpen, lightboxItem]);

  const filteredMenu =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const togglePickupItem = (itemName) => {
    setOrderPrepared(false);
    setSelectedPickupItems((prev) =>
      prev.includes(itemName) ? prev.filter((i) => i !== itemName) : [...prev, itemName]
    );
  };

  const scrollToSection = (e, href) => {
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
    <div
      className="min-h-screen bg-[#F7F2E9] text-[#24211E] selection:bg-[#B77A45] selection:text-white overflow-x-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* Editorial Typography Helper Styles */}
      <style>{`
        .font-editorial {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* =====================================================================
          1. NAVIGATION BAR (Transparent over Hero -> Solid Warm Cream on Scroll)
      ===================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#F7F2E9]/95 backdrop-blur-md border-b border-[#E8DCCB] py-3.5 shadow-[0_4px_24px_rgba(56,37,29,0.06)]'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Wordmark */}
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

          {/* Desktop Navigation */}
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

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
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

      {/* Mobile Navigation Drawer */}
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

      {/* =====================================================================
          2. FULL-VIEWPORT LUXURY HERO SECTION
      ===================================================================== */}
      <section
        id="home"
        className="relative min-h-[92vh] lg:min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#24211E]"
      >
        {/* Oversized Specialty Coffee Photography with Subtle Scale Motion */}
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=2200&q=90"
            alt="Handcrafted specialty coffee pour in warm morning light at LUJAN COFFEE SHOP"
            className="w-full h-full object-cover object-center"
          />
          {/* Refined Espresso Vignette Overlay (No harsh synthetic gradients) */}
          <div className="absolute inset-0 bg-[#24211E]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#24211E]/85 via-[#24211E]/25 to-[#24211E]/50" />
        </motion.div>

        {/* Hero Editorial Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-20 w-full">
          <div className="max-w-3xl">
            {/* Rating Pill Indicator */}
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

            {/* Editorial Headline */}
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

            {/* Supporting Narrative */}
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

            {/* Primary & Secondary CTAs */}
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

            {/* Subtle Location & Opening Quick Strip */}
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
                <span>Opens at 9:00 AM · {BUSINESS_INFO.priceRange}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. FEATURED MENU SECTION
      ===================================================================== */}
      <section id="menu" className="py-24 lg:py-32 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        {/* Section Header */}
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

          {/* Interactive Category Filter */}
          <div
            className="inline-flex flex-wrap items-center gap-2 bg-[#E8DCCB]/65 p-1.5 rounded-full border border-[#E8DCCB] self-start lg:self-end"
            role="tablist"
            aria-label="Filter Menu Categories"
          >
            {['All', 'Cold Coffee', 'Fresh Bites'].map((category) => {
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

        {/* Product Cards Grid */}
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
              {/* Product Photography */}
              <div className="relative aspect-[4/4] overflow-hidden bg-[#E8DCCB]/40">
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

              {/* Product Content */}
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

                {/* Price Placeholder & Details Trigger (No Invented Prices) */}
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

        {/* Menu Footer Note */}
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

      {/* =====================================================================
          4. OUR STORY (Two-Column Editorial Layout)
      ===================================================================== */}
      <section
        id="story"
        className="py-24 lg:py-32 bg-[#E8DCCB]/45 border-y border-[#E8DCCB]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Lifestyle Photography Column */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-[2rem] overflow-hidden shadow-[0_24px_60px_rgba(56,37,29,0.14)] aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1300&q=85"
                  alt="Warm barista craft and welcoming coffee atmosphere at LUJAN COFFEE SHOP"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Floating Editorial Accent Card */}
              <div className="hidden sm:block absolute -bottom-7 -right-6 max-w-xs bg-[#38251D] text-[#F7F2E9] p-6 rounded-2xl shadow-xl border border-[#B77A45]/30">
                <p className="font-editorial italic text-xl leading-snug text-[#E8DCCB]">
                  “Where quality coffee, delicious food, and genuine family hospitality come
                  together.”
                </p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-[#B77A45] font-semibold">
                  Family-Owned · Altamonte Springs
                </p>
              </div>
            </motion.div>

            {/* Storytelling Column */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B77A45] block mb-4">
                Our Story
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#38251D] leading-[1.08] uppercase">
                MORE THAN JUST A COFFEE SHOP.
              </h2>

              <div className="mt-7 space-y-5 text-[#24211E]/80 text-base sm:text-lg leading-relaxed">
                <p>
                  At <strong className="font-semibold text-[#38251D]">LUJAN COFFEE SHOP</strong>, we
                  believe the best neighborhood spots are built on warmth, sincerity, and the
                  simple joy of sharing something made with care. As a proud family-owned local
                  espresso bar in Altamonte Springs, every guest who walks through our doors is
                  welcomed like part of the family.
                </p>
                <p>
                  Whether you are stopping in at 9:00 AM for a smooth, slow-steeped cold brew, a
                  chilled iced coffee, or a warm plate of our beloved{' '}
                  <span className="text-[#38251D] font-medium">Hawaiian empanadas</span> and
                  flaky savory pastries, our goal is to offer a calm, uplifting pause in your day.
                </p>
                <p>
                  No rushed assembly lines—just honest craft, heartfelt conversation, and a
                  little happiness in every cup.
                </p>
              </div>

              {/* Authenticity Metrics Strip */}
              <div className="mt-10 pt-8 border-t border-[#38251D]/15 grid grid-cols-3 gap-4">
                <div>
                  <p className="font-editorial text-3xl sm:text-4xl font-bold text-[#38251D]">
                    4.8<span className="text-[#B77A45]">/5</span>
                  </p>
                  <p className="text-xs text-[#24211E]/70 mt-1">Google Rating</p>
                </div>
                <div>
                  <p className="font-editorial text-3xl sm:text-4xl font-bold text-[#38251D]">
                    100%
                  </p>
                  <p className="text-xs text-[#24211E]/70 mt-1">Family-Owned</p>
                </div>
                <div>
                  <p className="font-editorial text-3xl sm:text-4xl font-bold text-[#38251D]">
                    9 AM
                  </p>
                  <p className="text-xs text-[#24211E]/70 mt-1">Opening Time</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. WHY CHOOSE US (Four Architectural Feature Blocks)
      ===================================================================== */}
      <section className="py-24 lg:py-28 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B77A45] block mb-3">
            The Lujan Experience
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#38251D] leading-tight">
            Crafted Around Community
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {VALUE_PILLARS.map((pillar, index) => {
            const IconComponent = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 rounded-3xl bg-white border border-[#E8DCCB] hover:border-[#B77A45]/50 shadow-[0_8px_25px_rgba(56,37,29,0.03)] hover:shadow-[0_18px_40px_rgba(56,37,29,0.08)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#F7F2E9] border border-[#E8DCCB] flex items-center justify-center text-[#B77A45] mb-6">
                    <IconComponent className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#38251D] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#24211E]/75 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F7F2E9] flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#B77A45] font-semibold">
                  <span>0{index + 1}</span>
                  <span className="h-[1px] w-6 bg-[#B77A45]/40" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          6. CUSTOMER REVIEWS (Verified Google Rating & Excerpts)
      ===================================================================== */}
      <section
        id="reviews"
        className="py-24 lg:py-32 bg-[#38251D] text-[#F7F2E9] px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B77A45] block mb-3">
                Community Words
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight">
                Loved by Altamonte Springs
              </h2>
            </div>

            {/* Verified Google Rating Badge */}
            <div className="bg-[#24211E]/70 border border-[#E8DCCB]/20 rounded-2xl px-6 py-5 flex items-center gap-5 self-start lg:self-end">
              <div>
                <div className="flex items-center gap-1 text-[#E6A95C] mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#E6A95C] text-[#E6A95C]" />
                  ))}
                </div>
                <p className="text-sm text-[#E8DCCB]">
                  <strong className="text-white font-semibold">4.8 / 5</strong> based on{' '}
                  <strong className="text-white font-semibold">53 Google reviews</strong>
                </p>
              </div>
              <a
                href={BUSINESS_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full bg-[#B77A45] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#a36937] transition-colors inline-flex items-center gap-1.5 shrink-0"
              >
                <span>Google Reviews</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Authentic Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {REVIEWS.map((review, idx) => (
              <motion.blockquote
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.12 }}
                className="p-8 sm:p-10 rounded-3xl bg-[#24211E]/60 border border-[#E8DCCB]/15 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-1 text-[#E6A95C]" aria-label="5 out of 5 stars">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#E6A95C] text-[#E6A95C]" />
                      ))}
                    </div>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#B77A45] font-semibold">
                      {review.highlight}
                    </span>
                  </div>

                  <p className="font-editorial text-2xl sm:text-3xl italic text-[#F7F2E9] leading-relaxed">
                    “{review.quote}”
                  </p>
                </div>

                <footer className="mt-8 pt-5 border-t border-[#E8DCCB]/10 flex items-center justify-between text-xs text-[#E8DCCB]/75">
                  <span className="font-medium text-[#F7F2E9]">{review.author}</span>
                  <span>Verified Google Review</span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. EDITORIAL MASONRY GALLERY
      ===================================================================== */}
      <section id="gallery" className="py-24 lg:py-32 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B77A45] block mb-3">
              Visual Journal
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#38251D] leading-tight">
              Inside LUJAN COFFEE SHOP
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#24211E]/75 max-w-md">
            A glimpse into our daily pours, chilled cold brews, golden Hawaiian empanadas, and
            warm neighborhood atmosphere.
          </p>
        </div>

        {/* Sophisticated Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 lg:gap-6 auto-rows-[250px]">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
              onClick={() => setLightboxItem(item)}
              className={`group relative rounded-3xl overflow-hidden bg-[#E8DCCB] border border-[#E8DCCB] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B77A45] ${item.span}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#24211E]/80 via-[#24211E]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div className="self-end w-9 h-9 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#E8DCCB] font-medium block">
                    {item.category}
                  </span>
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-white mt-0.5">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* =====================================================================
          8. LOCATION, HOURS & CONTACT SECTION
      ===================================================================== */}
      <section
        id="contact"
        className="py-24 lg:py-32 bg-[#E8DCCB]/50 border-t border-[#E8DCCB] px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Business Details & Action Card */}
            <div className="lg:col-span-5 bg-white rounded-[2rem] p-8 sm:p-10 border border-[#E8DCCB] shadow-[0_14px_40px_rgba(56,37,29,0.05)] flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B77A45] block mb-3">
                  Visit Our Shop
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#38251D] leading-tight">
                  {BUSINESS_INFO.name}
                </h2>
                <p className="mt-2 text-sm text-[#24211E]/70">
                  {BUSINESS_INFO.tagline} · Altamonte Springs
                </p>

                <div className="mt-8 space-y-6">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#F7F2E9] border border-[#E8DCCB] flex items-center justify-center text-[#B77A45] shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-[#24211E]/55 font-semibold">
                        Address
                      </p>
                      <p className="text-base font-medium text-[#38251D] mt-1">
                        {BUSINESS_INFO.addressLine1}
                      </p>
                      <p className="text-sm text-[#24211E]/80">{BUSINESS_INFO.addressLine2}</p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#F7F2E9] border border-[#E8DCCB] flex items-center justify-center text-[#B77A45] shrink-0 mt-0.5">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-[#24211E]/55 font-semibold">
                        Phone
                      </p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-base font-semibold text-[#38251D] hover:text-[#B77A45] transition-colors mt-1 inline-block"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  {/* Verified Opening Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#F7F2E9] border border-[#E8DCCB] flex items-center justify-center text-[#B77A45] shrink-0 mt-0.5">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-[#24211E]/55 font-semibold">
                        Opening Hours
                      </p>
                      <p className="text-base font-semibold text-[#38251D] mt-1">
                        {BUSINESS_INFO.openingNote}
                      </p>
                      <p className="text-xs text-[#24211E]/65 mt-0.5">
                        {BUSINESS_INFO.hoursDisclaimer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Get Directions & Call Now */}
              <div className="mt-10 pt-7 border-t border-[#E8DCCB] grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-5 rounded-full bg-[#38251D] text-[#F7F2E9] font-semibold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#B77A45] transition-colors shadow-sm"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="py-3.5 px-5 rounded-full bg-[#F7F2E9] border border-[#38251D]/25 text-[#38251D] font-semibold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#E8DCCB] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#B77A45]" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            {/* Interactive Google Maps Embed */}
            <div className="lg:col-span-7 rounded-[2rem] overflow-hidden border border-[#E8DCCB] shadow-[0_14px_40px_rgba(56,37,29,0.06)] min-h-[380px] lg:min-h-[520px] bg-[#E8DCCB] relative">
              <iframe
                title="LUJAN COFFEE SHOP Location Map — 1161 E Altamonte Dr #1019, Altamonte Springs, FL 32701"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="w-full h-full border-0 min-h-[380px] lg:min-h-[520px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. FOOTER (No unverified social media handles)
      ===================================================================== */}
      <footer className="bg-[#24211E] text-[#E8DCCB] pt-16 pb-12 px-5 sm:px-8 lg:px-12 border-t border-[#38251D]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#38251D] border border-[#B77A45]/40 flex items-center justify-center text-[#F7F2E9]">
                  <Coffee className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-editorial text-2xl font-bold tracking-[0.14em] text-white leading-none">
                    LUJAN
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#B77A45] mt-1">
                    Coffee Shop
                  </p>
                </div>
              </div>
              <p className="mt-5 text-sm text-[#E8DCCB]/75 leading-relaxed max-w-sm">
                A family-owned neighborhood espresso bar and coffee shop in Altamonte Springs,
                Florida—serving handcrafted coffee, cold brew, savory pastries, and Hawaiian
                empanadas.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 text-xs text-[#E8DCCB]">
                <span className="text-[#E6A95C]">★★★★★</span>
                <span>4.8/5 on Google ({BUSINESS_INFO.reviewCount} reviews)</span>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-white mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="text-[#E8DCCB]/75 hover:text-[#B77A45] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Google Review Link Column */}
            <div className="lg:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-white mb-4">
                Visit &amp; Connect
              </h3>
              <div className="space-y-3 text-sm text-[#E8DCCB]/80">
                <p>{BUSINESS_INFO.fullAddress}</p>
                <p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-white font-medium hover:text-[#B77A45] transition-colors"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </p>
                <p className="text-xs text-[#E8DCCB]/65">
                  {BUSINESS_INFO.openingNote} ({BUSINESS_INFO.hoursDisclaimer})
                </p>
                <div className="pt-2">
                  <a
                    href={BUSINESS_INFO.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B77A45] hover:text-white transition-colors"
                  >
                    <span>Read or Leave a Google Review</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DCCB]/60">
            <p>© {new Date().getFullYear()} LUJAN COFFEE SHOP. All rights reserved.</p>
            <p>Altamonte Springs, Florida · Family-Owned Specialty Coffee</p>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          INTERACTIVE MODAL 1: MENU ITEM DETAIL VIEW
      ===================================================================== */}
      <AnimatePresence>
        {selectedMenuItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMenuItem(null)}
            className="fixed inset-0 z-50 bg-[#24211E]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F7F2E9] text-[#24211E] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#E8DCCB]"
            >
              <div className="relative h-64 sm:h-72">
                <img
                  src={selectedMenuItem.image}
                  alt={selectedMenuItem.alt}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedMenuItem(null)}
                  aria-label="Close item details"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#24211E]/70 text-white hover:bg-[#38251D] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <span className="absolute bottom-4 left-6 px-3.5 py-1.5 rounded-full bg-[#F7F2E9] text-[#38251D] text-xs font-semibold uppercase tracking-wider">
                  {selectedMenuItem.badge}
                </span>
              </div>

              <div className="p-7 sm:p-9">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B77A45]">
                  {selectedMenuItem.category}
                </span>
                <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#38251D] mt-1">
                  {selectedMenuItem.name}
                </h3>
                <p className="mt-4 text-[#24211E]/85 leading-relaxed">
                  {selectedMenuItem.description}
                </p>
                <p className="mt-3 text-sm text-[#24211E]/70 leading-relaxed">
                  {selectedMenuItem.details}
                </p>

                <div className="mt-6 p-4 rounded-2xl bg-[#E8DCCB]/60 border border-[#E8DCCB] flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#38251D]">
                    Menu Range
                  </span>
                  <span className="text-sm font-semibold text-[#38251D]">
                    {selectedMenuItem.priceLabel}
                  </span>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = selectedMenuItem.name;
                      setSelectedMenuItem(null);
                      setSelectedPickupItems((prev) =>
                        prev.includes(chosen) ? prev : [...prev, chosen]
                      );
                      setOrderPrepared(false);
                      setOrderModalOpen(true);
                    }}
                    className="flex-1 py-3.5 px-6 rounded-full bg-[#38251D] text-[#F7F2E9] font-semibold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#B77A45] transition-colors cursor-pointer"
                  >
                    Add to Call-Ahead Inquiry
                  </button>
                  <a
                    href={BUSINESS_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-6 rounded-full border border-[#38251D]/25 text-[#38251D] font-semibold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#E8DCCB] transition-colors text-center"
                  >
                    Visit In-Store
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          INTERACTIVE MODAL 2: ORDER NOW / CALL-AHEAD & VISIT PLANNER
      ===================================================================== */}
      <AnimatePresence>
        {orderModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOrderModalOpen(false)}
            className="fixed inset-0 z-50 bg-[#24211E]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F7F2E9] text-[#24211E] rounded-3xl max-w-lg w-full p-7 sm:p-9 shadow-2xl border border-[#E8DCCB] max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B77A45]">
                    LUJAN COFFEE SHOP
                  </span>
                  <h3 className="font-editorial text-3xl font-semibold text-[#38251D] mt-1">
                    Order Ahead or Visit Us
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

              <p className="mt-3 text-sm text-[#24211E]/75 leading-relaxed">
                Select the favorites you&apos;re craving below to prepare your quick call-ahead
                order with our family counter in Altamonte Springs ({BUSINESS_INFO.priceRange}).
              </p>

              {/* Selectable Menu Favorites */}
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#38251D] mb-3">
                  Select Favorites
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {MENU_ITEMS.map((item) => {
                    const selected = selectedPickupItems.includes(item.name);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => togglePickupItem(item.name)}
                        className={`p-3 rounded-2xl border text-left text-xs sm:text-sm font-medium transition-all cursor-pointer flex items-center justify-between ${
                          selected
                            ? 'bg-[#38251D] text-[#F7F2E9] border-[#38251D]'
                            : 'bg-white text-[#38251D] border-[#E8DCCB] hover:border-[#B77A45]'
                        }`}
                      >
                        <span>{item.name}</span>
                        {selected && <CheckCircle2 className="w-4 h-4 text-[#B77A45] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Preferences */}
              <div className="mt-5">
                <label
                  htmlFor="order-notes"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#38251D] mb-2"
                >
                  Preferences (Ice level, milk choice, pickup time)
                </label>
                <input
                  id="order-notes"
                  type="text"
                  value={orderNote}
                  onChange={(e) => {
                    setOrderPrepared(false);
                    setOrderNote(e.target.value);
                  }}
                  placeholder="e.g., Light ice, oat milk, arriving in 15 mins"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8DCCB] text-sm text-[#24211E] focus:outline-none focus:border-[#B77A45]"
                />
              </div>

              {/* Summary Box */}
              <div className="mt-5 p-4 rounded-2xl bg-[#E8DCCB]/55 border border-[#E8DCCB] text-xs text-[#38251D] space-y-1">
                <p className="font-semibold">
                  Your Selection:{' '}
                  <span className="font-normal">
                    {selectedPickupItems.length > 0
                      ? selectedPickupItems.join(', ')
                      : 'Ask our barista for daily specials'}
                  </span>
                </p>
                {orderNote && (
                  <p className="font-semibold">
                    Notes: <span className="font-normal">{orderNote}</span>
                  </p>
                )}
                <p className="text-[#24211E]/65 pt-1">
                  {BUSINESS_INFO.openingNote} · {BUSINESS_INFO.hoursDisclaimer}
                </p>
              </div>

              {orderPrepared && (
                <div className="mt-4 p-3.5 rounded-xl bg-[#38251D] text-[#F7F2E9] text-xs flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B77A45] shrink-0" />
                  <span>
                    Order summary ready! Tap <strong>Call Shop to Place Order</strong> below to
                    connect directly with our counter.
                  </span>
                </div>
              )}

              {/* Direct Call & Directions Actions */}
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  onClick={() => setOrderPrepared(true)}
                  className="w-full py-3.5 px-6 rounded-full bg-[#B77A45] text-white font-semibold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#a36937] transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Shop to Place Order ({BUSINESS_INFO.phoneDisplay})</span>
                </a>

                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-6 rounded-full bg-white border border-[#38251D]/20 text-[#38251D] font-semibold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#E8DCCB]/60 transition-colors flex items-center justify-center gap-2"
                >
                  <Navigation className="w-4 h-4 text-[#B77A45]" />
                  <span>Get Directions to 1161 E Altamonte Dr #1019</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          INTERACTIVE MODAL 3: GALLERY LIGHTBOX
      ===================================================================== */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-[#24211E]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#24211E] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close photo preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#24211E]/75 text-white hover:bg-[#B77A45] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full max-h-[75vh] object-cover"
              />
              <div className="p-6 flex items-center justify-between bg-[#24211E] text-white">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#B77A45]">
                    {lightboxItem.category}
                  </span>
                  <h3 className="font-editorial text-2xl font-semibold mt-0.5">
                    {lightboxItem.title}
                  </h3>
                </div>
                <span className="text-xs text-[#E8DCCB]/70 hidden sm:inline">
                  LUJAN COFFEE SHOP · Altamonte Springs
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}