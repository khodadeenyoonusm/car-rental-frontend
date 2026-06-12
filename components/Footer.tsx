import Link from 'next/link'

const footerLinks = {
  explore: [
    { label: 'The Collection', href: '/fleet' },
    { label: 'Island Experiences', href: '/' },
    { label: 'Concierge Services', href: '/' },
    { label: 'Journal', href: '/' },
  ],
  company: [
    { label: 'About Our Heritage', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy Policy', href: '/' },
    { label: 'Terms of Service', href: '/' },
  ],
  connect: [
    { label: 'Instagram', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Facebook', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-[#fbf9f8] border-t border-[rgba(125,119,103,0.1)]">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12 py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="font-playfair italic text-[32px] text-[#6e5d1b] mb-6 leading-tight">
              Anytime
            </div>
            <p className="font-manrope text-[16px] text-[#4b4639] leading-[26px] mb-6">
              Providing trusted local car rental services and extraordinary island experiences on
              Rodrigues since 1994. Your adventure, our commitment.
            </p>
            <div className="font-manrope font-medium text-[11px] text-[#6e5d1b] tracking-[2.2px] uppercase mb-2">
              Enquiries
            </div>
            <a
              href="mailto:concierge@anytime-rodrigues.com"
              className="font-manrope text-[16px] text-[#1b1c1b] hover:text-[#6e5d1b] transition-colors"
            >
              concierge@anytime-rodrigues.com
            </a>
          </div>

          {/* Explore */}
          <div>
            <div className="font-manrope font-medium text-[11px] text-[#1b1c1b] tracking-[2.2px] uppercase mb-10">
              Explore
            </div>
            <ul className="space-y-5">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-manrope text-[16px] text-[#4b4639] hover:text-[#6e5d1b] transition-colors leading-6"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <div className="font-manrope font-medium text-[11px] text-[#1b1c1b] tracking-[2.2px] uppercase mb-10">
              Company
            </div>
            <ul className="space-y-5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-manrope text-[16px] text-[#4b4639] hover:text-[#6e5d1b] transition-colors leading-6"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <div className="font-manrope font-medium text-[11px] text-[#1b1c1b] tracking-[2.2px] uppercase mb-10">
              Connect
            </div>
            <ul className="space-y-5">
              {footerLinks.connect.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-manrope text-[16px] text-[#4b4639] hover:text-[#6e5d1b] transition-colors leading-6"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-[rgba(125,119,103,0.05)] flex flex-col sm:flex-row justify-between gap-2">
          <span className="font-manrope text-[9px] text-[rgba(125,119,103,0.6)] tracking-[2.7px] uppercase">
            © 2026 Anytime Car Rental Rodrigues. All Rights Reserved.
          </span>
          <span className="font-manrope text-[9px] text-[rgba(125,119,103,0.6)] tracking-[0.9px] uppercase">
            Elegance in Motion
          </span>
        </div>
      </div>
    </footer>
  )
}
