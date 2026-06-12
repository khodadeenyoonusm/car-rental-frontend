import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { getVehicle, formatDate } from '@/lib/vehicles'

interface SearchParams {
  ref?: string
  vehicle?: string
  arrival?: string
  departure?: string
  total?: string
}

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const { ref, vehicle: vehicleName, arrival, departure, total } = await searchParams

  if (!ref || !vehicleName || !arrival || !departure || !total) notFound()

  const vehicle = getVehicle(vehicleName)
  if (!vehicle) notFound()

  const steps = [
    {
      label: 'Confirmation Email',
      description: 'A detailed booking confirmation has been sent to your email address.',
    },
    {
      label: 'Pre-Arrival Briefing',
      description: 'Your personal concierge will contact you 48 hours before arrival with route suggestions.',
    },
    {
      label: 'Vehicle Delivery',
      description: `Your ${vehicle.name} will be delivered to your location on ${formatDate(arrival)}, fully prepared.`,
    },
  ]

  return (
    <>
      <Navbar dark />

      <main className="min-h-screen bg-[#fbf9f8] pt-[81px]">
        {/* Dark hero */}
        <div className="bg-[#1b1c1b] py-24 px-6 text-center">
          <div className="max-w-[680px] mx-auto">
            {/* Check mark */}
            <div className="w-16 h-16 rounded-full border border-[#6e5d1b] flex items-center justify-center mx-auto mb-8">
              <svg width="28" height="22" viewBox="0 0 28 22" fill="none">
                <path d="M2 11L10 19L26 3" stroke="#6e5d1b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[3.3px] uppercase mb-4">
              Booking Confirmed
            </p>
            <h1 className="font-playfair text-[48px] lg:text-[56px] text-white tracking-[-1.12px] leading-[1.1] mb-6">
              Your Journey <em>Awaits</em>
            </h1>
            <p className="font-manrope text-[16px] text-white/60 leading-[26px]">
              Reference number
            </p>
            <p className="font-manrope font-bold text-[22px] text-white tracking-[3px] mt-1 mb-2">
              {ref}
            </p>
          </div>
        </div>

        {/* Booking details */}
        <section className="py-20 px-6">
          <div className="max-w-[800px] mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border border-[rgba(125,119,103,0.2)]">
              {/* Vehicle */}
              <div className="p-8 border-b sm:border-b-0 sm:border-r border-[rgba(125,119,103,0.2)]">
                <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[2.2px] uppercase mb-3">
                  Vehicle
                </p>
                <div className="aspect-[3/2] bg-[#dbdad9] overflow-hidden mb-4">
                  <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover" />
                </div>
                <p className="font-playfair text-[24px] text-[#1b1c1b]">{vehicle.name}</p>
                <p className="font-manrope text-[11px] text-[#4b4639]/60 tracking-[1px] uppercase mt-1">
                  {vehicle.detail}
                </p>
              </div>

              {/* Details */}
              <div className="p-8 flex flex-col gap-6">
                <div>
                  <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[2.2px] uppercase mb-3">
                    Dates
                  </p>
                  <p className="font-manrope text-[14px] text-[#1b1c1b]">
                    {formatDate(arrival)}
                  </p>
                  <p className="font-manrope text-[12px] text-[#4b4639]/60 my-1">to</p>
                  <p className="font-manrope text-[14px] text-[#1b1c1b]">
                    {formatDate(departure)}
                  </p>
                </div>

                <div className="pt-4 border-t border-[rgba(125,119,103,0.15)]">
                  <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[2.2px] uppercase mb-3">
                    Total Paid
                  </p>
                  <p className="font-playfair italic text-[36px] text-[#6e5d1b]">
                    €{parseInt(total).toLocaleString()}
                  </p>
                </div>

                <div className="pt-4 border-t border-[rgba(125,119,103,0.15)]">
                  <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[2.2px] uppercase mb-3">
                    Questions?
                  </p>
                  <a
                    href="mailto:concierge@anytime-rodrigues.com"
                    className="font-manrope text-[13px] text-[#1b1c1b] hover:text-[#6e5d1b] transition-colors"
                  >
                    concierge@anytime-rodrigues.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What happens next */}
        <section className="bg-[#efedec] py-20 px-6">
          <div className="max-w-[800px] mx-auto">
            <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[3.3px] uppercase mb-4 text-center">
              What Happens Next
            </p>
            <h2 className="font-playfair text-[36px] text-[#1b1c1b] tracking-[-0.72px] leading-[1.1] text-center mb-14">
              Your Concierge <em>Journey</em>
            </h2>
            <div className="space-y-0">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-6 pb-10">
                  <div className="flex flex-col items-center shrink-0">
                    <div className="w-8 h-8 rounded-full border border-[#6e5d1b] flex items-center justify-center">
                      <span className="font-manrope font-semibold text-[12px] text-[#6e5d1b]">{i + 1}</span>
                    </div>
                    {i < steps.length - 1 && <div className="w-px flex-1 mt-3 bg-[rgba(110,93,27,0.2)]" />}
                  </div>
                  <div className="pb-2">
                    <p className="font-manrope font-semibold text-[14px] text-[#1b1c1b] mb-2">{step.label}</p>
                    <p className="font-manrope text-[14px] text-[#4b4639] leading-[22px]">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6 text-center">
          <div className="max-w-[500px] mx-auto">
            <h2 className="font-playfair text-[32px] text-[#1b1c1b] tracking-[-0.64px] mb-4">
              Until we meet on the <em>island.</em>
            </h2>
            <p className="font-manrope text-[15px] text-[#4b4639] leading-[24px] mb-10">
              Rodrigues is waiting. We look forward to welcoming you with the grace of a true concierge service.
            </p>
            <Link
              href="/"
              className="inline-flex items-center h-[50px] px-12 bg-[#6e5d1b] font-manrope font-medium text-[11px] text-white tracking-[1.1px] uppercase hover:bg-[#5a4d17] transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
