'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

const CATEGORIES = ['All Categories', 'Grand Luxury', 'Performance', 'Classic Collection']

interface Props {
  initialArrival?: string
  initialDeparture?: string
  initialCategory?: string
}

export default function FleetBookingBar({ initialArrival = '', initialDeparture = '', initialCategory = 'All Categories' }: Props) {
  const router = useRouter()
  const today = new Date().toISOString().split('T')[0]

  const [arrival, setArrival] = useState(initialArrival)
  const [departure, setDeparture] = useState(initialDeparture)
  const [category, setCategory] = useState(initialCategory)

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (arrival) params.set('arrival', arrival)
    if (departure) params.set('departure', departure)
    if (category && category !== 'All Categories') params.set('category', category)
    router.push(`/fleet?${params.toString()}`)
  }

  return (
    <div className="bg-[#fbf9f8] border-b border-[rgba(125,119,103,0.1)]">
      <form
        onSubmit={handleSearch}
        className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12 py-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
          <div>
            <label
              htmlFor="fleet-arrival"
              className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase block mb-2"
            >
              Arrival
            </label>
            <input
              id="fleet-arrival"
              type="date"
              min={today}
              value={arrival}
              onChange={(e) => {
                setArrival(e.target.value)
                if (departure && e.target.value > departure) setDeparture('')
              }}
              className="w-full h-[42px] px-3 border border-[rgba(125,119,103,0.3)] bg-white font-manrope text-[16px] text-[#1b1c1b] outline-none focus-visible:border-[#6e5d1b] transition-colors"
            />
          </div>
          <div>
            <label
              htmlFor="fleet-departure"
              className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase block mb-2"
            >
              Departure
            </label>
            <input
              id="fleet-departure"
              type="date"
              min={arrival || today}
              value={departure}
              onChange={(e) => setDeparture(e.target.value)}
              className="w-full h-[42px] px-3 border border-[rgba(125,119,103,0.3)] bg-white font-manrope text-[16px] text-[#1b1c1b] outline-none focus-visible:border-[#6e5d1b] transition-colors"
            />
          </div>
          <div>
            <label
              htmlFor="fleet-category"
              className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase block mb-2"
            >
              Category
            </label>
            <select
              id="fleet-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-[42px] px-3 border border-[rgba(125,119,103,0.3)] bg-white font-manrope text-[16px] text-[#1b1c1b] outline-none appearance-none cursor-pointer focus-visible:border-[#6e5d1b] transition-colors"
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="h-[42px] bg-[#6e5d1b] font-manrope font-medium text-[11px] text-white tracking-[1.1px] uppercase hover:bg-[#5a4d17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6e5d1b] transition-colors cursor-pointer"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  )
}
