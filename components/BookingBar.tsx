'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

const COLLECTIONS = [
  'Heritage Luxury Sedan',
  'The Midnight Silk',
  'Grand Tourer',
  'Heritage Classic',
]

export default function BookingBar() {
  const router = useRouter()
  const today = new Date().toISOString().split('T')[0]

  const [collection, setCollection] = useState(COLLECTIONS[0])
  const [arrival, setArrival] = useState('')
  const [departure, setDeparture] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (collection) params.set('collection', collection)
    if (arrival) params.set('arrival', arrival)
    if (departure) params.set('departure', departure)
    router.push(`/fleet?${params.toString()}`)
  }

  return (
    <div className="max-w-[1024px] mx-auto px-4 sm:px-6">
      {/* Liquid glass outer glow border */}
      <div
        style={{
          padding: '1px',
          background: 'linear-gradient(135deg, rgba(110,93,27,0.65) 0%, rgba(255,255,255,0.18) 45%, rgba(110,93,27,0.35) 100%)',
          boxShadow: '0 32px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(110,93,27,0.06)',
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            background: 'rgba(251,249,248,0.94)',
            backdropFilter: 'blur(24px) saturate(160%)',
            WebkitBackdropFilter: 'blur(24px) saturate(160%)',
          }}
          className="px-8 pt-6 pb-5"
        >
          {/* Header rule */}
          <div className="mb-5 flex items-center gap-3">
            <span className="w-5 h-px bg-[#6e5d1b]" />
            <span className="font-manrope font-medium text-[10px] text-[#6e5d1b] tracking-[3px] uppercase">
              Reserve Your Journey
            </span>
            <span className="flex-1 h-px bg-[rgba(110,93,27,0.15)]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5">
            {/* Collection */}
            <div>
              <label
                htmlFor="booking-collection"
                className="font-manrope font-medium text-[10px] text-[#6e5d1b] tracking-[1.8px] uppercase block mb-2"
              >
                The Collection
              </label>
              <select
                id="booking-collection"
                value={collection}
                onChange={(e) => setCollection(e.target.value)}
                className="w-full h-[44px] px-3 border border-[rgba(125,119,103,0.25)] bg-transparent font-manrope text-[14px] text-[#1b1c1b] outline-none appearance-none cursor-pointer transition-colors hover:border-[rgba(110,93,27,0.5)] focus-visible:border-[#6e5d1b]"
              >
                {COLLECTIONS.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Arrival */}
            <div>
              <label
                htmlFor="booking-arrival"
                className="font-manrope font-medium text-[10px] text-[#6e5d1b] tracking-[1.8px] uppercase block mb-2"
              >
                Arrival Date
              </label>
              <input
                id="booking-arrival"
                type="date"
                min={today}
                value={arrival}
                onChange={(e) => {
                  setArrival(e.target.value)
                  if (departure && e.target.value > departure) setDeparture('')
                }}
                className="w-full h-[44px] px-3 border border-[rgba(125,119,103,0.25)] bg-transparent font-manrope text-[14px] text-[#1b1c1b] outline-none transition-colors hover:border-[rgba(110,93,27,0.5)] focus-visible:border-[#6e5d1b]"
              />
            </div>

            {/* Departure */}
            <div>
              <label
                htmlFor="booking-departure"
                className="font-manrope font-medium text-[10px] text-[#6e5d1b] tracking-[1.8px] uppercase block mb-2"
              >
                Departure Date
              </label>
              <input
                id="booking-departure"
                type="date"
                min={arrival || today}
                value={departure}
                onChange={(e) => setDeparture(e.target.value)}
                className="w-full h-[44px] px-3 border border-[rgba(125,119,103,0.25)] bg-transparent font-manrope text-[14px] text-[#1b1c1b] outline-none transition-colors hover:border-[rgba(110,93,27,0.5)] focus-visible:border-[#6e5d1b]"
              />
            </div>

            {/* Submit */}
            <div className="flex flex-col justify-end">
              {/* invisible spacer to align with labeled inputs */}
              <span className="block h-[22px]" aria-hidden="true" />
              <button
                type="submit"
                className="w-full h-[44px] font-manrope font-semibold text-[11px] text-white tracking-[1.4px] uppercase cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6e5d1b] transition-all duration-300 hover:shadow-lg hover:-translate-y-px active:translate-y-0"
                style={{
                  background: 'linear-gradient(135deg, #6e5d1b 0%, #9a8228 50%, #6e5d1b 100%)',
                  backgroundSize: '200% auto',
                  boxShadow: '0 4px 16px rgba(110,93,27,0.25)',
                }}
              >
                Check Availability
              </button>
            </div>
          </div>

          {/* Concierge note */}
          <div className="mt-4 flex items-center gap-2">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <circle cx="6" cy="6" r="5" stroke="#6e5d1b" strokeOpacity="0.5" strokeWidth="1"/>
              <path d="M4 6l1.5 1.5L8 4" stroke="#6e5d1b" strokeOpacity="0.7" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="font-manrope text-[10px] text-[#4b4639]/60 tracking-[0.4px]">
              Complimentary island delivery included with every reservation
            </span>
          </div>
        </form>
      </div>
    </div>
  )
}
