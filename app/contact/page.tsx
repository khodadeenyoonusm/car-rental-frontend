import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'

const IMG = {
  beach: 'https://www.figma.com/api/mcp/asset/6551b42c-4e5e-4527-b793-8133dc0a2098',
}

const contactDetails = [
  {
    label: 'Concierge Email',
    value: 'concierge@anytime-rodrigues.com',
    link: 'mailto:concierge@anytime-rodrigues.com',
  },
  {
    label: 'Reservations',
    value: '+230 832 XXXX',
    link: 'tel:+230832XXXX',
  },
  {
    label: 'Address',
    value: 'Port Mathurin, Rodrigues Island, Republic of Mauritius',
    link: null,
  },
  {
    label: 'Office Hours',
    value: 'Monday – Saturday: 07:00 – 19:00\nSunday: 08:00 – 14:00',
    link: null,
  },
]

interface SearchParams {
  vehicle?: string
  arrival?: string
  departure?: string
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams

  return (
    <>
      <Navbar />

      {/* ─── Hero ──────────────────────────────────────────────────── */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMG.beach}
            alt="Rodrigues Island"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(27,28,27,0.2) 0%, rgba(27,28,27,0.55) 100%)' }}
          />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-4">
          <p className="font-manrope font-medium text-[11px] text-white/80 tracking-[4.4px] uppercase mb-4">
            We&apos;re Here to Help
          </p>
          <h1 className="font-playfair text-[48px] sm:text-[56px] lg:text-[64px] text-white tracking-[-1.28px] leading-[1.1]">
            Get in <em>Touch</em>
          </h1>
        </div>
      </section>

      {/* ─── Contact Section ───────────────────────────────────────── */}
      <section className="bg-[#fbf9f8] py-32">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Contact form */}
            <ContactForm
              defaultVehicle={params.vehicle}
              defaultArrival={params.arrival}
              defaultDeparture={params.departure}
            />

            {/* Contact info */}
            <div>
              <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase mb-8">
                Our Details
              </p>
              <h2 className="font-playfair text-[40px] lg:text-[48px] text-[#1b1c1b] tracking-[-1px] leading-[1.1] mb-10">
                Always <em>Available</em>
              </h2>

              <div className="flex flex-col gap-8 mb-12">
                {contactDetails.map((detail) => (
                  <div key={detail.label} className="border-b border-[rgba(125,119,103,0.15)] pb-8">
                    <div className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase mb-2">
                      {detail.label}
                    </div>
                    {detail.link ? (
                      <a
                        href={detail.link}
                        className="font-manrope text-[16px] text-[#1b1c1b] leading-[26px] hover:text-[#6e5d1b] transition-colors"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="font-manrope text-[16px] text-[#4b4639] leading-[26px] whitespace-pre-line">
                        {detail.value}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div
                className="aspect-[4/3] overflow-hidden flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #e9e8e7 0%, #d5d3d0 100%)' }}
              >
                <div className="text-center">
                  <div className="font-playfair italic text-[32px] text-[#6e5d1b] mb-2">Rodrigues</div>
                  <div className="font-manrope text-[11px] text-[#4b4639]/60 tracking-[1.65px] uppercase">
                    Mauritius · Indian Ocean
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Quote banner ──────────────────────────────────────────── */}
      <section className="bg-[#efedec] py-20">
        <div className="max-w-[700px] mx-auto px-6 text-center">
          <p className="font-playfair italic text-[28px] lg:text-[32px] text-[#4b4639] leading-[52px]">
            &ldquo;Your island adventure begins with a conversation.&rdquo;
          </p>
          <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[2.2px] uppercase mt-6">
            THE ANYTIME CONCIERGE TEAM
          </p>
        </div>
      </section>

      <Footer />
    </>
  )
}
