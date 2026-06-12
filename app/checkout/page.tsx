import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CheckoutForm from '@/components/CheckoutForm'
import { getVehicle } from '@/lib/vehicles'

interface SearchParams {
  vehicle?: string
  arrival?: string
  departure?: string
  addons?: string
  total?: string
}

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const { vehicle: vehicleName, arrival, departure, addons, total } = await searchParams

  if (!vehicleName || !arrival || !departure || !total) notFound()
  if (!getVehicle(vehicleName)) notFound()

  const addonIds = addons ? addons.split(',') : []
  const totalNum = parseInt(total, 10)

  return (
    <>
      <Navbar dark />

      <main className="min-h-screen bg-[#fbf9f8] pt-[81px]">
        {/* Page header */}
        <div className="bg-[#1b1c1b] py-16 px-6">
          <div className="max-w-[1200px] mx-auto">
            <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[3.3px] uppercase mb-3">
              Step 2 of 2
            </p>
            <h1 className="font-playfair text-[40px] lg:text-[48px] text-white tracking-[-1px] leading-[1.1]">
              Secure <em>Payment</em>
            </h1>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12 py-20">
          <CheckoutForm
            vehicleName={decodeURIComponent(vehicleName)}
            arrival={arrival}
            departure={departure}
            addonIds={addonIds}
            total={totalNum}
          />
        </div>
      </main>

      <Footer />
    </>
  )
}
