import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BookingOptions from '@/components/BookingOptions'
import { getVehicle } from '@/lib/vehicles'

interface SearchParams {
  vehicle?: string
  arrival?: string
  departure?: string
}

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const { vehicle: vehicleName, arrival, departure } = await searchParams

  if (!vehicleName || !arrival || !departure) notFound()

  const vehicle = getVehicle(vehicleName)
  if (!vehicle) notFound()

  return (
    <>
      <Navbar dark />

      <main className="min-h-screen bg-[#fbf9f8] pt-[81px]">
        {/* Page header */}
        <div className="bg-[#1b1c1b] py-16 px-6">
          <div className="max-w-[1200px] mx-auto">
            <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[3.3px] uppercase mb-3">
              Step 1 of 2
            </p>
            <h1 className="font-playfair text-[40px] lg:text-[48px] text-white tracking-[-1px] leading-[1.1]">
              Customise Your <em>Journey</em>
            </h1>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12 py-20">
          <BookingOptions vehicle={vehicle} arrival={arrival} departure={departure} />
        </div>
      </main>

      <Footer />
    </>
  )
}
