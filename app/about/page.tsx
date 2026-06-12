import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

const IMG = {
  hero: 'https://www.figma.com/api/mcp/asset/4226d4fb-c3ca-4723-af4b-4f3cc4f1cf68',
  luxuryCar: 'https://www.figma.com/api/mcp/asset/b46b77e3-e455-4552-bd86-16e317cc058f',
  maintenance: 'https://www.figma.com/api/mcp/asset/5caa3bdd-647a-40d8-ad9b-1263481b520d',
  concierge: 'https://www.figma.com/api/mcp/asset/2578f4be-4c67-4155-973d-a27a7b234a40',
  amenities: 'https://www.figma.com/api/mcp/asset/ed9b1d4e-3af4-422e-b82b-f4d328579c0f',
  beach: 'https://www.figma.com/api/mcp/asset/6551b42c-4e5e-4527-b793-8133dc0a2098',
  roads: 'https://www.figma.com/api/mcp/asset/bed9ffbd-63c5-4197-8da6-62be7fa3a8a5',
}

const standards = [
  {
    image: IMG.maintenance,
    title: 'Meticulous\nMaintenance',
    body: 'Each vehicle undergoes a rigorous 50-point technical check and aesthetic detailing before every handover, ensuring a pristine start to your island adventure right from the airport.',
  },
  {
    image: IMG.concierge,
    title: 'Personalized Rental\nConcierge',
    body: 'Your journey begins where you decide. We facilitate seamless island-wide delivery, personalized vehicle orientations, and 24/7 local support for a truly carefree experience.',
  },
  {
    image: IMG.amenities,
    title: 'Island Adventure\nReady',
    body: 'Equipped with local insight and rugged reliability, our vehicles are prepared for the unique terrain of Rodrigues, featuring offline maps and curated recommendations for hidden gems.',
  },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* ─── Hero Storytelling ─────────────────────────────────────── */}
      <section className="relative h-screen min-h-[700px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMG.hero}
            alt="Rodrigues Island aerial view"
            className="w-full h-[130%] object-cover object-center absolute -top-[15%]"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, rgba(27,28,27,0.6) 0%, rgba(27,28,27,0) 60%)' }}
          />
        </div>

        <div className="relative h-full flex flex-col justify-end px-6 sm:px-8 lg:px-[432px] pb-24">
          <p className="font-manrope font-medium text-[11px] text-white/80 tracking-[4.4px] uppercase mb-4">
            Defining Exclusive Travel
          </p>
          <h1 className="font-playfair text-[48px] sm:text-[56px] lg:text-[64px] text-white tracking-[-1.28px] leading-[1.1] mb-8">
            Our <em>Story</em>
          </h1>
          <div className="w-24 h-px bg-[rgba(220,197,120,0.5)]" />
        </div>
      </section>

      {/* ─── Our Philosophy ────────────────────────────────────────── */}
      <section className="bg-[#fbf9f8] py-32">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Text */}
            <div>
              <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase mb-8">
                Our Philosophy
              </p>
              <h2 className="font-playfair text-[48px] lg:text-[64px] text-[#1b1c1b] tracking-[-1.28px] leading-[1.25] mb-8">
                The Freedom
                <br />
                of the
                <br />
                Island Roads.
              </h2>
              <p className="font-manrope font-light text-[18px] text-[#4b4639] leading-[29.25px] tracking-[0.18px] mb-10">
                At Anytime, we believe a vehicle is the key to unlocking the true spirit of
                Rodrigues. We have built a local trusted service that provides the freedom to
                explore our volcanic landscapes and pristine coasts with total confidence
                and comfort.
              </p>
              <Link
                href="/fleet"
                className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase border-b border-[rgba(110,93,27,0.4)] pb-1 hover:border-[#6e5d1b] transition-colors"
              >
                View the Collection
              </Link>
            </div>

            {/* Image + badge */}
            <div className="relative mt-8 lg:mt-0">
              <div className="aspect-[3/4] bg-[#e9e8e7] overflow-hidden">
                <img
                  src={IMG.luxuryCar}
                  alt="Luxury car detail"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="absolute -bottom-8 -left-8 bg-[#e9e8e7] border border-[rgba(125,119,103,0.1)] p-8 w-[256px] h-[256px] flex flex-col justify-center"
                style={{ boxShadow: '0 1px 1px rgba(0,0,0,0.05)' }}
              >
                <div className="font-playfair italic text-[32px] text-[#6e5d1b] mb-2">1994</div>
                <div className="font-manrope font-medium text-[11px] text-[#4b4639] tracking-[1.65px] uppercase">
                  Established Excellence
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Premium Local Standards ───────────────────────────────── */}
      <section className="bg-[#f5f3f2] py-32">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-20">
            <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase mb-6">
              Refined Excellence
            </p>
            <h2 className="font-playfair italic text-[48px] lg:text-[64px] text-[#1b1c1b] tracking-[-1.28px] leading-[1.1]">
              Premium Local Standards
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {standards.map((item, i) => (
              <div key={i} className={`${i === 1 ? 'md:mt-12' : ''}`}>
                <div className="aspect-square bg-[#dbdad9] overflow-hidden mb-8">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-playfair text-[32px] text-[#1b1c1b] leading-tight mb-4">
                  {item.title.split('\n').map((line, j) => (
                    <span key={j}>
                      {line}
                      {j < item.title.split('\n').length - 1 && <br />}
                    </span>
                  ))}
                </h3>
                <p className="font-manrope text-[14px] text-[#4b4639] leading-[22.75px] tracking-[0.14px]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Island Heritage ───────────────────────────────────────── */}
      <section className="bg-[#fbf9f8] py-32 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            {/* Text */}
            <div>
              <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase mb-8">
                Island Heritage
              </p>
              <h2 className="font-playfair text-[48px] lg:text-[64px] text-[#1b1c1b] tracking-[-1.28px] leading-[1.1] mb-8">
                The Heart of <em>Rodrigues</em>
              </h2>
              <p className="font-manrope font-light text-[18px] text-[#4b4639] leading-[32.4px] tracking-[0.18px] mb-12">
                Anytime was born from a deep love for the unique topography and soul of
                Rodrigues Island. We don&apos;t just provide cars; we provide the keys to secret
                lagoons, hidden peaks, and the slow-paced rhythm of island life.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="font-playfair text-[64px] text-[#6e5d1b] tracking-[-1.28px] leading-[1.1]">
                    15+
                  </div>
                  <div className="font-manrope font-medium text-[11px] text-[#4b4639] tracking-[1.65px] uppercase">
                    Bespoke Models
                  </div>
                </div>
                <div>
                  <div className="font-playfair text-[64px] text-[#6e5d1b] tracking-[-1.28px] leading-[1.1]">
                    2.4k
                  </div>
                  <div className="font-manrope font-medium text-[11px] text-[#4b4639] tracking-[1.65px] uppercase">
                    Curated Journeys
                  </div>
                </div>
              </div>
            </div>

            {/* Images */}
            <div className="flex flex-col gap-6">
              <div className="aspect-[16/9] bg-[#dbdad9] overflow-hidden">
                <img
                  src={IMG.beach}
                  alt="Pristine Rodrigues beach"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[16/9] bg-[#dbdad9] overflow-hidden">
                <img
                  src={IMG.roads}
                  alt="Island roads"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
