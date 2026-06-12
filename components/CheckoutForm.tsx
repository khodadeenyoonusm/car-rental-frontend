'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ADDONS, calcDays, formatDate, getVehicle } from '@/lib/vehicles'

interface CheckoutFormProps {
  vehicleName: string
  arrival: string
  departure: string
  addonIds: string[]
  total: number
}

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim()
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  if (digits.length >= 3) return `${digits.slice(0, 2)} / ${digits.slice(2)}`
  if (digits.length === 2 && value.length > 2) return `${digits} / `
  return digits
}

export default function CheckoutForm({ vehicleName, arrival, departure, addonIds, total }: CheckoutFormProps) {
  const router = useRouter()
  const vehicle = getVehicle(vehicleName)
  const days = calcDays(arrival, departure)
  const selectedAddons = ADDONS.filter((a) => addonIds.includes(a.id))

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    address: '',
    city: '',
    country: '',
  })
  const [errors, setErrors] = useState<Partial<typeof form>>({})
  const [processing, setProcessing] = useState(false)

  function set(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      let val = e.target.value
      if (field === 'cardNumber') val = formatCardNumber(val)
      if (field === 'expiry') val = formatExpiry(val)
      if (field === 'cvv') val = val.replace(/\D/g, '').slice(0, 4)
      setForm((prev) => ({ ...prev, [field]: val }))
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  function validate() {
    const e: Partial<typeof form> = {}
    if (!form.fullName.trim()) e.fullName = 'Required'
    if (!form.email.includes('@')) e.email = 'Valid email required'
    if (form.cardNumber.replace(/\s/g, '').length !== 16) e.cardNumber = 'Enter a 16-digit card number'
    if (form.expiry.replace(/\s\/\s/g, '').length < 4) e.expiry = 'Enter expiry MM / YY'
    if (form.cvv.length < 3) e.cvv = 'Enter 3–4 digit CVV'
    if (!form.address.trim()) e.address = 'Required'
    if (!form.city.trim()) e.city = 'Required'
    if (!form.country.trim()) e.country = 'Required'
    return e
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setProcessing(true)
    await new Promise((r) => setTimeout(r, 2000))
    const ref = `ANYTIME-${Date.now().toString(36).toUpperCase().slice(-6)}`
    const params = new URLSearchParams({
      ref,
      vehicle: encodeURIComponent(vehicleName),
      arrival,
      departure,
      total: total.toString(),
    })
    router.push(`/confirmation?${params.toString()}`)
  }

  const inputClass = (field: keyof typeof form) =>
    `w-full h-[46px] px-4 border bg-white font-manrope text-[14px] text-[#1b1c1b] outline-none transition-colors ${
      errors[field]
        ? 'border-red-400 focus-visible:border-red-500'
        : 'border-[rgba(125,119,103,0.3)] focus-visible:border-[#6e5d1b]'
    }`

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-16">
      {/* Payment form */}
      <div>
        <form onSubmit={handleSubmit} noValidate>
          {/* Personal details */}
          <section className="mb-10">
            <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[3.3px] uppercase mb-6">
              Personal Details
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="font-manrope text-[11px] text-[#4b4639]/70 tracking-[1px] uppercase block mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={set('fullName')}
                  placeholder="Jean-Pierre Moreau"
                  className={inputClass('fullName')}
                />
                {errors.fullName && <p className="mt-1 font-manrope text-[11px] text-red-500">{errors.fullName}</p>}
              </div>
              <div>
                <label className="font-manrope text-[11px] text-[#4b4639]/70 tracking-[1px] uppercase block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  placeholder="name@example.com"
                  className={inputClass('email')}
                />
                {errors.email && <p className="mt-1 font-manrope text-[11px] text-red-500">{errors.email}</p>}
              </div>
            </div>
          </section>

          {/* Card details */}
          <section className="mb-10">
            <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[3.3px] uppercase mb-6">
              Card Details
            </p>
            <div className="p-6 border border-[rgba(125,119,103,0.2)] bg-[#faf9f8] space-y-5">
              {/* Card number */}
              <div>
                <label className="font-manrope text-[11px] text-[#4b4639]/70 tracking-[1px] uppercase block mb-2">
                  Card Number
                </label>
                <div className="relative">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={form.cardNumber}
                    onChange={set('cardNumber')}
                    placeholder="1234 5678 9012 3456"
                    className={inputClass('cardNumber')}
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
                    <span className="font-manrope text-[10px] text-[#4b4639]/40 tracking-[0.5px]">VISA</span>
                    <span className="font-manrope text-[10px] text-[#4b4639]/40 tracking-[0.5px]">MC</span>
                  </div>
                </div>
                {errors.cardNumber && <p className="mt-1 font-manrope text-[11px] text-red-500">{errors.cardNumber}</p>}
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="font-manrope text-[11px] text-[#4b4639]/70 tracking-[1px] uppercase block mb-2">
                    Expiry
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={form.expiry}
                    onChange={set('expiry')}
                    placeholder="MM / YY"
                    className={inputClass('expiry')}
                  />
                  {errors.expiry && <p className="mt-1 font-manrope text-[11px] text-red-500">{errors.expiry}</p>}
                </div>
                <div>
                  <label className="font-manrope text-[11px] text-[#4b4639]/70 tracking-[1px] uppercase block mb-2">
                    CVV
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={form.cvv}
                    onChange={set('cvv')}
                    placeholder="123"
                    className={inputClass('cvv')}
                  />
                  {errors.cvv && <p className="mt-1 font-manrope text-[11px] text-red-500">{errors.cvv}</p>}
                </div>
              </div>
            </div>
          </section>

          {/* Billing address */}
          <section className="mb-10">
            <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[3.3px] uppercase mb-6">
              Billing Address
            </p>
            <div className="space-y-5">
              <div>
                <label className="font-manrope text-[11px] text-[#4b4639]/70 tracking-[1px] uppercase block mb-2">
                  Street Address
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={set('address')}
                  placeholder="12 Rue des Voyageurs"
                  className={inputClass('address')}
                />
                {errors.address && <p className="mt-1 font-manrope text-[11px] text-red-500">{errors.address}</p>}
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="font-manrope text-[11px] text-[#4b4639]/70 tracking-[1px] uppercase block mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={set('city')}
                    placeholder="Port Mathurin"
                    className={inputClass('city')}
                  />
                  {errors.city && <p className="mt-1 font-manrope text-[11px] text-red-500">{errors.city}</p>}
                </div>
                <div>
                  <label className="font-manrope text-[11px] text-[#4b4639]/70 tracking-[1px] uppercase block mb-2">
                    Country
                  </label>
                  <input
                    type="text"
                    value={form.country}
                    onChange={set('country')}
                    placeholder="Mauritius"
                    className={inputClass('country')}
                  />
                  {errors.country && <p className="mt-1 font-manrope text-[11px] text-red-500">{errors.country}</p>}
                </div>
              </div>
            </div>
          </section>

          <button
            type="submit"
            disabled={processing}
            className="w-full h-[54px] bg-[#6e5d1b] font-manrope font-medium text-[11px] text-white tracking-[1.65px] uppercase hover:bg-[#5a4d17] disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6e5d1b] transition-colors cursor-pointer flex items-center justify-center gap-3"
          >
            {processing ? (
              <>
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Processing Payment…
              </>
            ) : (
              `Complete Booking — €${total.toLocaleString()}`
            )}
          </button>

          <p className="mt-5 text-center font-manrope text-[11px] text-[#4b4639]/50 leading-[18px]">
            Your card details are not stored. This is a demo checkout — no real charge will occur.
          </p>
        </form>
      </div>

      {/* Order summary sidebar */}
      <div className="lg:sticky lg:top-[100px] self-start">
        <div className="bg-white p-8" style={{ boxShadow: '0 1px 20px rgba(0,0,0,0.06)' }}>
          <p className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[3.3px] uppercase mb-6">
            Order Summary
          </p>

          {vehicle && (
            <div className="aspect-[3/2] bg-[#dbdad9] overflow-hidden mb-6">
              <img src={vehicle.image} alt={vehicle.name} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="font-playfair text-[22px] text-[#1b1c1b] mb-1">{vehicleName}</div>
          <div className="font-manrope text-[11px] text-[#4b4639]/60 tracking-[1px] uppercase mb-6">
            {days} {days === 1 ? 'day' : 'days'} · {formatDate(arrival)} → {formatDate(departure)}
          </div>

          <div className="space-y-3 pb-5 border-b border-[rgba(125,119,103,0.15)]">
            <div className="flex justify-between">
              <span className="font-manrope text-[13px] text-[#4b4639]">Base rate × {days}d</span>
              <span className="font-manrope text-[13px] text-[#1b1c1b]">
                €{vehicle ? (vehicle.pricePerDay * days).toLocaleString() : '—'}
              </span>
            </div>
            {selectedAddons.map((a) => (
              <div key={a.id} className="flex justify-between">
                <span className="font-manrope text-[13px] text-[#4b4639]">{a.label}</span>
                <span className="font-manrope text-[13px] text-[#1b1c1b]">€{(a.pricePerDay * days).toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="pt-5 flex justify-between items-center">
            <span className="font-manrope font-medium text-[11px] text-[#1b1c1b] tracking-[1.65px] uppercase">
              Total Due
            </span>
            <span className="font-playfair italic text-[28px] text-[#6e5d1b]">€{total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
