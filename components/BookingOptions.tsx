'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ADDONS, calcDays, formatDate } from '@/lib/vehicles'
import type { Vehicle } from '@/lib/vehicles'

interface BookingOptionsProps {
  vehicle: Vehicle
  arrival: string
  departure: string
}

export default function BookingOptions({ vehicle, arrival, departure }: BookingOptionsProps) {
  const router = useRouter()
  const days = calcDays(arrival, departure)
  const [selectedAddons, setSelectedAddons] = useState<Set<string>>(new Set())

  function toggleAddon(id: string) {
    setSelectedAddons((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const addonCostPerDay = ADDONS.filter((a) => selectedAddons.has(a.id)).reduce(
    (sum, a) => sum + a.pricePerDay,
    0,
  )
  const baseTotal = vehicle.pricePerDay * days
  const addonTotal = addonCostPerDay * days
  const grandTotal = baseTotal + addonTotal

  function handleProceed() {
    const params = new URLSearchParams({
      vehicle: encodeURIComponent(vehicle.name),
      arrival,
      departure,
      total: grandTotal.toString(),
    })
    if (selectedAddons.size > 0) {
      params.set('addons', Array.from(selectedAddons).join(','))
    }
    router.push(`/checkout?${params.toString()}`)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 lg:gap-16">
      {/* Left — vehicle + add-ons */}
      <div>
        {/* Vehicle image */}
        <div className="aspect-[3/2] bg-[#dbdad9] overflow-hidden mb-10">
          <img
            src={vehicle.image}
            alt={vehicle.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Vehicle info */}
        <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[2.2px] uppercase mb-2">
          {vehicle.category}
        </p>
        <h2 className="font-playfair text-[36px] text-[#1b1c1b] tracking-[-0.72px] leading-[1.1] mb-2">
          {vehicle.name}
        </h2>
        <p className="font-manrope font-medium text-[11px] text-[#4b4639]/70 tracking-[1.65px] uppercase mb-6">
          {vehicle.detail}
        </p>
        <p className="font-manrope text-[16px] text-[#4b4639] leading-[26px] mb-8">
          {vehicle.description}
        </p>
        <ul className="grid grid-cols-2 gap-3 pb-10 border-b border-[rgba(125,119,103,0.15)]">
          {vehicle.specs.map((spec) => (
            <li key={spec} className="flex items-center gap-3">
              <span className="w-4 h-px bg-[#6e5d1b] shrink-0" />
              <span className="font-manrope text-[12px] text-[#4b4639] tracking-[0.5px]">{spec}</span>
            </li>
          ))}
        </ul>

        {/* Add-ons */}
        <div className="pt-10">
          <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[3.3px] uppercase mb-6">
            Optional Extras
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ADDONS.map((addon) => {
              const active = selectedAddons.has(addon.id)
              return (
                <button
                  key={addon.id}
                  onClick={() => toggleAddon(addon.id)}
                  className="text-left p-5 border transition-all duration-200 cursor-pointer"
                  style={{
                    borderColor: active ? '#6e5d1b' : 'rgba(125,119,103,0.25)',
                    background: active ? 'rgba(110,93,27,0.04)' : 'transparent',
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-manrope font-semibold text-[13px] text-[#1b1c1b] mb-1">
                        {addon.label}
                      </div>
                      <div className="font-manrope text-[12px] text-[#4b4639]/70 leading-[18px]">
                        {addon.description}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-playfair italic text-[18px] text-[#6e5d1b]">
                        +€{addon.pricePerDay}
                      </div>
                      <div className="font-manrope text-[10px] text-[#4b4639]/60 tracking-[0.5px]">per day</div>
                    </div>
                  </div>
                  <div
                    className="mt-4 w-5 h-5 border flex items-center justify-center transition-colors"
                    style={{
                      borderColor: active ? '#6e5d1b' : 'rgba(125,119,103,0.4)',
                      background: active ? '#6e5d1b' : 'transparent',
                    }}
                  >
                    {active && (
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Right — booking summary */}
      <div className="lg:sticky lg:top-[100px] self-start">
        <div className="bg-white p-8" style={{ boxShadow: '0 1px 20px rgba(0,0,0,0.06)' }}>
          <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[3.3px] uppercase mb-6">
            Your Booking
          </p>

          {/* Dates */}
          <div className="space-y-4 pb-6 border-b border-[rgba(125,119,103,0.15)]">
            <div className="flex justify-between items-start gap-4">
              <span className="font-manrope text-[11px] text-[#4b4639]/70 tracking-[1px] uppercase">Arrival</span>
              <span className="font-manrope text-[13px] text-[#1b1c1b] text-right">{formatDate(arrival)}</span>
            </div>
            <div className="flex justify-between items-start gap-4">
              <span className="font-manrope text-[11px] text-[#4b4639]/70 tracking-[1px] uppercase">Departure</span>
              <span className="font-manrope text-[13px] text-[#1b1c1b] text-right">{formatDate(departure)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-manrope text-[11px] text-[#4b4639]/70 tracking-[1px] uppercase">Duration</span>
              <span className="font-manrope font-semibold text-[13px] text-[#1b1c1b]">
                {days} {days === 1 ? 'day' : 'days'}
              </span>
            </div>
          </div>

          {/* Price breakdown */}
          <div className="py-6 space-y-3 border-b border-[rgba(125,119,103,0.15)]">
            <div className="flex justify-between">
              <span className="font-manrope text-[13px] text-[#4b4639]">
                {vehicle.name} × {days}d
              </span>
              <span className="font-manrope text-[13px] text-[#1b1c1b]">€{baseTotal.toLocaleString()}</span>
            </div>
            {ADDONS.filter((a) => selectedAddons.has(a.id)).map((addon) => (
              <div key={addon.id} className="flex justify-between">
                <span className="font-manrope text-[13px] text-[#4b4639]">
                  {addon.label} × {days}d
                </span>
                <span className="font-manrope text-[13px] text-[#1b1c1b]">
                  €{(addon.pricePerDay * days).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="py-6 flex justify-between items-center">
            <span className="font-manrope font-medium text-[11px] text-[#1b1c1b] tracking-[1.65px] uppercase">
              Total
            </span>
            <span className="font-playfair italic text-[32px] text-[#6e5d1b]">
              €{grandTotal.toLocaleString()}
            </span>
          </div>

          <button
            onClick={handleProceed}
            className="w-full h-[50px] bg-[#6e5d1b] font-manrope font-medium text-[11px] text-white tracking-[1.1px] uppercase hover:bg-[#5a4d17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6e5d1b] transition-colors cursor-pointer"
          >
            Proceed to Payment
          </button>

          <p className="mt-4 text-center font-manrope text-[11px] text-[#4b4639]/60 leading-[18px]">
            No charge today — payment collected at checkout
          </p>
        </div>
      </div>
    </div>
  )
}
