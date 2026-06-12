import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BookingBar from '@/components/BookingBar'
import ScrollReveal from '@/components/ScrollReveal'

const IMG = {
  hero: 'https://www.figma.com/api/mcp/asset/4e99ae0a-8e20-467b-899d-43d1c64e3e93',
  palace: 'https://www.figma.com/api/mcp/asset/5456a849-dbb1-43db-a4f3-05bcdf79fcee',
  midnightSilk: 'https://www.figma.com/api/mcp/asset/5206bcf3-d5fc-48d4-9ba6-f6dbfac5be9b',
  grandTourer: 'https://www.figma.com/api/mcp/asset/77be5cf9-c8f9-4d17-8fd9-60132ed938b6',
  heritageClassic: 'https://www.figma.com/api/mcp/asset/a92d710b-e477-4c0c-86e0-d0f298f3bea1',
  rodrigues1: 'https://www.figma.com/api/mcp/asset/f8cbf8c4-1546-44ac-8cae-4486ec380c40',
  rodrigues2: 'https://www.figma.com/api/mcp/asset/56875b30-7c77-4472-b638-2d010ebeb59c',
  rodrigues3: 'https://www.figma.com/api/mcp/asset/e79f923a-feee-4eb0-a5e3-180f186d1d38',
}

const cars = [
  { name: 'The Midnight Silk', detail: 'V12 ENGINE • BESPOKE LEATHER', image: IMG.midnightSilk, offset: false },
  { name: 'Grand Tourer', detail: 'ALL-WHEEL DRIVE • PANORAMIC ROOF', image: IMG.grandTourer, offset: true },
  { name: 'Heritage Classic', detail: 'VINTAGE TRIM • ANALOG CHRONO', image: IMG.heritageClassic, offset: false },
]

const stats = [
  { value: '30+', label: 'Years of Excellence' },
  { value: '15+', label: 'Curated Vehicles' },
  { value: '4.9', label: 'Guest Rating' },
  { value: '24/7', label: 'Concierge Support' },
]

const services = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M14 3L17.5 10.5L25.5 11.5L20 17L21.5 25L14 21L6.5 25L8 17L2.5 11.5L10.5 10.5L14 3Z" stroke="#6e5d1b" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'White-Glove Delivery',
    body: 'Your chosen vehicle arrives at any location on the island — airport, hotel, or villa — immaculately prepared.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="10" stroke="#6e5d1b" strokeWidth="1.5"/>
        <path d="M14 8v6l4 2" stroke="#6e5d1b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: '24/7 Island Support',
    body: 'A dedicated local concierge is available around the clock, from route planning to immediate roadside assistance.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M14 4C8.477 4 4 8.477 4 14s4.477 10 10 10 10-4.477 10-10S19.523 4 14 4Z" stroke="#6e5d1b" strokeWidth="1.5"/>
        <path d="M14 4c-2.5 4-2.5 16 0 20M14 4c2.5 4 2.5 16 0 20M4 14h20" stroke="#6e5d1b" strokeWidth="1.5"/>
      </svg>
    ),
    title: 'Island Route Curation',
    body: 'Exclusive offline maps and hand-written guides to secluded beaches, hidden trails, and ancestral villages.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="4" y="8" width="20" height="14" rx="1.5" stroke="#6e5d1b" strokeWidth="1.5"/>
        <path d="M10 8V6a4 4 0 018 0v2" stroke="#6e5d1b" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="14" cy="15" r="2" stroke="#6e5d1b" strokeWidth="1.5"/>
      </svg>
    ),
    title: 'Fully Inclusive Rates',
    body: 'Every reservation includes unlimited mileage, comprehensive insurance, and bespoke in-car amenities.',
  },
]

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ─── Hero Section ──────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={IMG.hero}
            alt="Luxury car on Rodrigues Island"
            className="w-full h-[130%] object-cover object-center absolute -top-[15%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/50" />
        </div>

        {/* Hero content */}
        <div className="relative flex-1 flex flex-col items-center justify-center text-white text-center px-4 pb-48">
          <p className="animate-fade-in stagger-1 font-manrope font-medium text-[10px] text-white/80 tracking-[4px] uppercase mb-6">
            Rodrigues Island · Est. 1994
          </p>
          <h1
            className="animate-fade-in-up stagger-2 font-playfair text-[48px] sm:text-[56px] lg:text-[72px] text-white leading-[1.08] tracking-[-1.44px] mb-6"
            style={{ textShadow: '0 2px 24px rgba(0,0,0,0.2)' }}
          >
            A Private Residence
            <br />
            <em>for the Open Road.</em>
          </h1>
          <p className="animate-fade-in stagger-3 font-manrope text-[13px] text-white/80 tracking-[0.5px] max-w-[480px] leading-relaxed">
            Experience Rodrigues Island with the grace of a bespoke concierge service.
          </p>
          <div className="animate-fade-in stagger-4 flex items-center gap-6 mt-8">
            <Link
              href="/fleet"
              className="h-[48px] px-10 border border-white/50 flex items-center font-manrope font-medium text-[11px] text-white tracking-[1.4px] uppercase hover:bg-white/15 transition-colors cursor-pointer"
            >
              Explore Fleet
            </Link>
            <Link
              href="/about"
              className="font-manrope font-medium text-[11px] text-white/80 tracking-[1.4px] uppercase border-b border-white/30 pb-px hover:text-white hover:border-white/60 transition-colors cursor-pointer"
            >
              Our Story
            </Link>
          </div>
        </div>

        {/* Booking bar */}
        <div className="relative pb-10">
          <BookingBar />
        </div>
      </section>

      {/* ─── Trust Stats Strip ─────────────────────────────────────── */}
      <div className="bg-[#1b1c1b] border-y border-white/5">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            {stats.map((s, i) => (
              <div key={s.label} className={`py-8 px-6 text-center ${i === 0 ? '' : ''}`}>
                <div className="font-playfair italic text-[36px] text-[#6e5d1b] leading-none mb-1">
                  {s.value}
                </div>
                <div className="font-manrope text-[10px] text-white/50 tracking-[1.5px] uppercase mt-2">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── The Palace Standard ───────────────────────────────────── */}
      <section className="bg-[#fbf9f8] py-32">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Text */}
            <ScrollReveal direction="left">
              <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[3.3px] uppercase mb-8">
                Our Commitment
              </p>
              <h2 className="font-playfair text-[48px] lg:text-[64px] text-[#1b1c1b] tracking-[-1.28px] leading-[1.1] mb-8">
                The Palace <em>Standard</em>
              </h2>
              <p className="font-manrope text-[16px] text-[#4b4639] leading-[26px] mb-10">
                We transcend the utility of car rentals, offering a curated fleet that mirrors
                the elegance of a five-star suite. Every vehicle is meticulously prepared,
                featuring artisanal fragrances, chilled local refreshments, and a personal
                digital concierge tailored to your journey.
              </p>
              <Link
                href="/about"
                className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase border-b border-[rgba(110,93,27,0.4)] pb-1 hover:border-[#6e5d1b] transition-colors cursor-pointer"
              >
                DISCOVER OUR SERVICES
              </Link>
            </ScrollReveal>

            {/* Image */}
            <ScrollReveal direction="right" delay={150}>
              <div className="relative mt-8 lg:mt-0">
                <div className="aspect-[4/5] bg-[#e9e8e7] overflow-hidden">
                  <img
                    src={IMG.palace}
                    alt="Palace Standard service"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div
                  className="absolute -bottom-8 -left-8 bg-white p-8 w-[200px]"
                  style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}
                >
                  <div className="font-playfair italic text-[32px] text-[#1b1c1b] leading-none mb-2">01</div>
                  <div className="font-manrope text-[10px] text-[#1b1c1b]/60 tracking-[1px] uppercase leading-[15px]">
                    PERSONALIZED DELIVERY
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── Services Grid ─────────────────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[3.3px] uppercase mb-6">
                What We Offer
              </p>
              <h2 className="font-playfair text-[40px] lg:text-[52px] text-[#1b1c1b] tracking-[-1.04px] leading-[1.1]">
                Beyond the <em>Ordinary</em>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((svc, i) => (
              <ScrollReveal key={svc.title} delay={i * 100}>
                <div className="group border border-[rgba(125,119,103,0.12)] p-8 hover:border-[rgba(110,93,27,0.35)] hover:shadow-lg transition-all duration-400 cursor-default h-full">
                  <div className="mb-6 w-12 h-12 flex items-center justify-center border border-[rgba(110,93,27,0.2)] group-hover:border-[rgba(110,93,27,0.5)] transition-colors">
                    {svc.icon}
                  </div>
                  <h3 className="font-playfair text-[20px] text-[#1b1c1b] leading-tight mb-3">
                    {svc.title}
                  </h3>
                  <p className="font-manrope text-[14px] text-[#4b4639] leading-[22px]">
                    {svc.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Automotive Elegance Fleet ─────────────────────────────── */}
      <section className="bg-[#fbf9f8] py-32 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="text-center mb-20">
              <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[3.3px] uppercase mb-6">
                The Collection
              </p>
              <h2 className="font-playfair text-[48px] lg:text-[64px] text-[#1b1c1b] tracking-[-1.28px] leading-[1.1]">
                Automotive <em>Elegance</em>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            {cars.map((car, i) => (
              <ScrollReveal key={car.name} delay={i * 120}>
                <Link
                  href="/fleet"
                  className={`group block cursor-pointer ${car.offset ? 'md:-mt-12' : ''}`}
                >
                  <div className="aspect-[8/5] bg-[#dbdad9] overflow-hidden">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="text-center mt-8 pb-4 border-b border-transparent group-hover:border-[rgba(110,93,27,0.2)] transition-colors">
                    <h3 className="font-playfair text-[32px] text-[#1b1c1b] leading-tight group-hover:text-[#6e5d1b] transition-colors duration-300">
                      {car.name}
                    </h3>
                    <p className="font-manrope font-medium text-[11px] text-[#4b4639]/70 tracking-[1.65px] mt-2 uppercase">
                      {car.detail}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={400}>
            <div className="text-center mt-14">
              <Link
                href="/fleet"
                className="inline-flex items-center gap-3 font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase border border-[rgba(110,93,27,0.4)] h-[46px] px-10 hover:bg-[#6e5d1b] hover:text-white transition-all duration-300 cursor-pointer"
              >
                View Full Collection
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── The Rodrigues Experience ──────────────────────────────── */}
      <section className="bg-white py-32">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Image mosaic */}
            <ScrollReveal direction="left">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-4">
                  <div className="aspect-square bg-[#dbdad9] overflow-hidden">
                    <img src={IMG.rodrigues1} alt="Rodrigues island experience" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="aspect-[2/3] bg-[#dbdad9] overflow-hidden">
                    <img src={IMG.rodrigues2} alt="Island food and culture" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  </div>
                </div>
                <div className="mt-10">
                  <div className="aspect-[2/3] bg-[#dbdad9] overflow-hidden h-full">
                    <img src={IMG.rodrigues3} alt="Hidden coastal routes" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Text */}
            <ScrollReveal direction="right" delay={150}>
              <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[3.3px] uppercase mb-8">
                The Rodrigues Experience
              </p>
              <h2 className="font-playfair text-[48px] lg:text-[64px] text-[#1b1c1b] tracking-[-1.28px] leading-[1.25] mb-8">
                Beyond the
                <br />
                <em>Standard
                <br />
                Journey.</em>
              </h2>
              <p className="font-manrope font-light text-[18px] text-[#4b4639] leading-[29.25px] tracking-[0.18px] mb-10">
                Rodrigues is not a destination to be rushed; it is a landscape to be felt.
                Our local expertise allows us to curate routes that bypass the expected,
                leading you to secluded coves and ancestral kitchens that only a true
                islander knows.
              </p>
              <ul className="space-y-4">
                {[
                  'OFF-ROAD EXPLORATION',
                  'HIDDEN COASTAL ROUTES',
                  'UNLIMITED ISLAND ADVENTURE',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-4">
                    <span className="w-14 h-px bg-[#6e5d1b] shrink-0" />
                    <span className="font-manrope font-medium text-[11px] text-[#1b1c1b]/60 tracking-[1.65px] uppercase">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── Dark CTA Band ─────────────────────────────────────────── */}
      <section
        className="relative py-28 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1b1c1b 0%, #2a2b1f 50%, #1b1c1b 100%)' }}
      >
        {/* Subtle decorative lines */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full opacity-10"
            style={{ background: 'linear-gradient(to bottom, transparent, #6e5d1b, transparent)' }}
          />
          <div
            className="absolute left-0 top-1/2 -translate-y-1/2 h-px w-full opacity-10"
            style={{ background: 'linear-gradient(to right, transparent, #6e5d1b, transparent)' }}
          />
        </div>

        <div className="relative max-w-[900px] mx-auto px-6 text-center">
          <ScrollReveal>
            <p className="font-manrope font-medium text-[10px] text-[#6e5d1b] tracking-[4px] uppercase mb-6">
              Begin Your Journey
            </p>
            <h2 className="font-playfair text-[40px] lg:text-[56px] text-white tracking-[-1.12px] leading-[1.1] mb-6">
              Your Island Awaits,<br />
              <em>Your Story Begins Here.</em>
            </h2>
            <p className="font-manrope text-[16px] text-white/55 leading-[26px] mb-10 max-w-[520px] mx-auto">
              Reserve your vehicle today and let our concierge craft an unforgettable
              Rodrigues experience tailored exclusively for you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/fleet"
                className="inline-flex items-center h-[50px] px-12 bg-[#6e5d1b] font-manrope font-semibold text-[11px] text-white tracking-[1.4px] uppercase hover:bg-[#9a8228] transition-all duration-300 cursor-pointer hover:shadow-lg hover:-translate-y-px"
              >
                Reserve Now
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center h-[50px] px-12 border border-white/30 font-manrope font-medium text-[11px] text-white tracking-[1.4px] uppercase hover:bg-white/10 transition-colors cursor-pointer"
              >
                Contact Concierge
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── Voices of the Journey ─────────────────────────────────── */}
      <section className="bg-[#efedec] py-32">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-playfair italic text-[32px] text-[#1b1c1b] mb-10">
              Voices of the Journey
            </h2>
            <div className="font-playfair text-[56px] text-[#6e5d1b] leading-none mb-4 select-none">&ldquo;</div>
            <blockquote className="font-playfair italic text-[22px] lg:text-[30px] text-[#4b4639] leading-[1.7]">
              Anytime didn&apos;t just provide a car; they provided the key
              to a Rodrigues I never knew existed. From the chilled
              lemongrass tea waiting in the console to the private
              route through the hills, it was pure poetry.
            </blockquote>
            <div className="mt-10 flex items-center justify-center gap-4">
              <span className="w-8 h-px bg-[#6e5d1b]/40" />
              <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[2.2px] uppercase">
                ELENA K. — PARIS
              </p>
              <span className="w-8 h-px bg-[#6e5d1b]/40" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </>
  )
}
