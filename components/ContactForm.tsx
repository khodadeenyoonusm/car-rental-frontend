'use client'

import { useState } from 'react'

interface Props {
  defaultVehicle?: string
  defaultArrival?: string
  defaultDeparture?: string
}

const ENQUIRY_TYPES = [
  'Vehicle Reservation',
  'Concierge Services',
  'Island Itinerary',
  'General Enquiry',
]

export default function ContactForm({ defaultVehicle, defaultArrival, defaultDeparture }: Props) {
  const [submitted, setSubmitted] = useState(false)

  const defaultMessage = defaultVehicle
    ? `I would like to reserve the ${defaultVehicle}${defaultArrival ? ` from ${defaultArrival}` : ''}${defaultDeparture ? ` to ${defaultDeparture}` : ''}.`
    : ''

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col justify-center">
        <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase mb-8">
          Message Received
        </p>
        <h2 className="font-playfair text-[40px] lg:text-[48px] text-[#1b1c1b] tracking-[-1px] leading-[1.1] mb-6">
          Thank <em>You</em>
        </h2>
        <p className="font-manrope text-[16px] text-[#4b4639] leading-[26px]">
          Our concierge team will be in touch within 24 hours to confirm your reservation and discuss any special requirements.
        </p>
      </div>
    )
  }

  return (
    <div>
      <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase mb-8">
        Send a Message
      </p>
      <h2 className="font-playfair text-[40px] lg:text-[48px] text-[#1b1c1b] tracking-[-1px] leading-[1.1] mb-10">
        Start Your <em>Journey</em>
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="first-name"
              className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase block mb-2"
            >
              First Name
            </label>
            <input
              id="first-name"
              type="text"
              required
              placeholder="Jean"
              className="w-full h-[48px] px-4 border border-[rgba(125,119,103,0.3)] bg-white font-manrope text-[16px] text-[#1b1c1b] outline-none placeholder:text-[#4b4639]/40 focus-visible:border-[#6e5d1b] transition-colors"
            />
          </div>
          <div>
            <label
              htmlFor="last-name"
              className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase block mb-2"
            >
              Last Name
            </label>
            <input
              id="last-name"
              type="text"
              required
              placeholder="Dupont"
              className="w-full h-[48px] px-4 border border-[rgba(125,119,103,0.3)] bg-white font-manrope text-[16px] text-[#1b1c1b] outline-none placeholder:text-[#4b4639]/40 focus-visible:border-[#6e5d1b] transition-colors"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="email"
            className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase block mb-2"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            className="w-full h-[48px] px-4 border border-[rgba(125,119,103,0.3)] bg-white font-manrope text-[16px] text-[#1b1c1b] outline-none placeholder:text-[#4b4639]/40 focus-visible:border-[#6e5d1b] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-type"
            className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase block mb-2"
          >
            Enquiry Type
          </label>
          <select
            id="enquiry-type"
            defaultValue={defaultVehicle ? 'Vehicle Reservation' : 'Vehicle Reservation'}
            className="w-full h-[48px] px-4 border border-[rgba(125,119,103,0.3)] bg-white font-manrope text-[16px] text-[#1b1c1b] outline-none appearance-none cursor-pointer focus-visible:border-[#6e5d1b] transition-colors"
          >
            {ENQUIRY_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[1.65px] uppercase block mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            rows={5}
            required
            defaultValue={defaultMessage}
            placeholder="Tell us about your journey plans..."
            className="w-full px-4 py-3 border border-[rgba(125,119,103,0.3)] bg-white font-manrope text-[16px] text-[#1b1c1b] outline-none placeholder:text-[#4b4639]/40 focus-visible:border-[#6e5d1b] transition-colors resize-none leading-[26px]"
          />
        </div>

        <button
          type="submit"
          className="self-start h-[50px] px-12 bg-[#6e5d1b] font-manrope font-medium text-[11px] text-white tracking-[1.1px] uppercase hover:bg-[#5a4d17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6e5d1b] transition-colors cursor-pointer"
        >
          Send Enquiry
        </button>
      </form>
    </div>
  )
}
