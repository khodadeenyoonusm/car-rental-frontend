import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import FleetBookingBar from '@/components/FleetBookingBar'

const IMG = {
  hero: 'https://www.figma.com/api/mcp/asset/4e99ae0a-8e20-467b-899d-43d1c64e3e93',
  midnightSilk: 'https://www.figma.com/api/mcp/asset/5206bcf3-d5fc-48d4-9ba6-f6dbfac5be9b',
  grandTourer: 'https://www.figma.com/api/mcp/asset/77be5cf9-c8f9-4d17-8fd9-60132ed938b6',
  heritageClassic: 'https://www.figma.com/api/mcp/asset/a92d710b-e477-4c0c-86e0-d0f298f3bea1',
}

const CATEGORY_MAP: Record<string, string> = {
  'Heritage Luxury Sedan': 'Grand Luxury',
  'The Midnight Silk': 'Grand Luxury',
  'Grand Tourer': 'Performance',
  'Heritage Classic': 'Classic Collection',
}

const vehicles = [
  {
    name: 'The Midnight Silk',
    category: 'Grand Luxury',
    specs: ['V12 Engine', 'Bespoke Leather', 'Massaging Seats', 'Panoramic Sunroof'],
    detail: 'V12 ENGINE • BESPOKE LEATHER',
    description:
      'An obsidian masterpiece in motion. The Midnight Silk redefines what luxury travel means, wrapping every journey in deep, resonant silence and unparalleled refinement.',
    price: 'from €480 / day',
    image: IMG.midnightSilk,
  },
  {
    name: 'Grand Tourer',
    category: 'Performance',
    specs: ['All-Wheel Drive', 'Panoramic Roof', 'Sport Suspension', 'Heads-up Display'],
    detail: 'ALL-WHEEL DRIVE • PANORAMIC ROOF',
    description:
      'Built for those who refuse to choose between power and elegance. The Grand Tourer commands every road on Rodrigues with confident authority and breathtaking style.',
    price: 'from €380 / day',
    image: IMG.grandTourer,
  },
  {
    name: 'Heritage Classic',
    category: 'Classic Collection',
    specs: ['Vintage Trim', 'Analog Chrono', 'Hand-stitched Interior', 'Curated Audio'],
    detail: 'VINTAGE TRIM • ANALOG CHRONO',
    description:
      'A living piece of automotive history. The Heritage Classic carries the spirit of another era through Rodrigues\' timeless landscapes, turning every drive into a moving tableau.',
    price: 'from €320 / day',
    image: IMG.heritageClassic,
  },
]

interface SearchParams {
  arrival?: string
  departure?: string
  collection?: string
  category?: string
}

export default async function FleetPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const { arrival, departure, collection, category } = params

  const activeCategory = category || (collection ? CATEGORY_MAP[collection] : null)

  const filtered = activeCategory && activeCategory !== 'All Categories'
    ? vehicles.filter((v) => v.category === activeCategory)
    : vehicles

  return (
    <>
      <Navbar />

      {/* ─── Hero ──────────────────────────────────────────────────── */}
      <section className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMG.hero}
            alt="The Fleet"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(27,28,27,0.3) 0%, rgba(27,28,27,0.5) 100%)' }}
          />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-4">
          <p className="font-manrope font-medium text-[11px] text-white/80 tracking-[4.4px] uppercase mb-4">
            Curated Selection
          </p>
          <h1 className="font-playfair text-[48px] sm:text-[56px] lg:text-[64px] text-white tracking-[-1.28px] leading-[1.1]">
            The <em>Collection</em>
          </h1>
        </div>
      </section>

      {/* ─── Booking / filter bar ──────────────────────────────────── */}
      <FleetBookingBar
        initialArrival={arrival}
        initialDeparture={departure}
        initialCategory={activeCategory ?? 'All Categories'}
      />

      {/* ─── Vehicle Cards ─────────────────────────────────────────── */}
      <section className="bg-[#fbf9f8] py-24">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-playfair italic text-[24px] text-[#4b4639] mb-4">No vehicles match your selection.</p>
              <Link
                href="/fleet"
                className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase border-b border-[rgba(110,93,27,0.4)] pb-1 hover:border-[#6e5d1b] transition-colors"
              >
                View All Vehicles
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-20">
              {filtered.map((vehicle, i) => (
                <div
                  key={vehicle.name}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                    i % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                  }`}
                >
                  {/* Image */}
                  <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="aspect-[3/2] bg-[#dbdad9] overflow-hidden group">
                      <img
                        src={vehicle.image}
                        alt={vehicle.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[2.2px] uppercase mb-4">
                      {vehicle.category}
                    </p>
                    <h2 className="font-playfair text-[40px] lg:text-[48px] text-[#1b1c1b] tracking-[-1px] leading-[1.1] mb-2">
                      {vehicle.name}
                    </h2>
                    <p className="font-manrope font-medium text-[11px] text-[#4b4639]/70 tracking-[1.65px] uppercase mb-6">
                      {vehicle.detail}
                    </p>
                    <p className="font-manrope text-[16px] text-[#4b4639] leading-[26px] mb-8">
                      {vehicle.description}
                    </p>
                    <ul className="grid grid-cols-2 gap-3 mb-8">
                      {vehicle.specs.map((spec) => (
                        <li key={spec} className="flex items-center gap-3">
                          <span className="w-4 h-px bg-[#6e5d1b] shrink-0" />
                          <span className="font-manrope text-[12px] text-[#4b4639] tracking-[0.5px]">{spec}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between pt-6 border-t border-[rgba(125,119,103,0.2)]">
                      <span className="font-playfair italic text-[24px] text-[#6e5d1b]">
                        {vehicle.price}
                      </span>
                      <Link
                        href={`/book?vehicle=${encodeURIComponent(vehicle.name)}${arrival ? `&arrival=${arrival}` : ''}${departure ? `&departure=${departure}` : ''}`}
                        className="font-manrope font-medium text-[11px] text-white tracking-[1.1px] uppercase bg-[#6e5d1b] h-[43px] px-8 flex items-center hover:bg-[#5a4d17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6e5d1b] transition-colors cursor-pointer"
                      >
                        Reserve Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── Concierge CTA ─────────────────────────────────────────── */}
      <section className="bg-[#1b1c1b] py-24">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[3.3px] uppercase mb-6">
            Bespoke Service
          </p>
          <h2 className="font-playfair text-[40px] lg:text-[48px] text-white tracking-[-1px] leading-[1.1] mb-6">
            Need a Tailored <em>Experience?</em>
          </h2>
          <p className="font-manrope text-[16px] text-white/60 leading-[26px] mb-10">
            Our concierge team crafts bespoke itineraries and can source vehicles beyond our
            standard collection for truly extraordinary requirements.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center h-[50px] px-12 border border-white/40 font-manrope font-medium text-[11px] text-white tracking-[1.1px] uppercase hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors cursor-pointer"
          >
            Contact Our Concierge
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}
