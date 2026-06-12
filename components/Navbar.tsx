'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

interface NavbarProps {
  dark?: boolean
}

export default function Navbar({ dark = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const solid = scrolled || dark || menuOpen

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 h-[81px] transition-all duration-300"
      style={{
        background: solid ? 'rgba(27,28,27,0.97)' : 'transparent',
        borderBottom: solid ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(255,255,255,0.1)',
        backdropFilter: solid ? 'blur(12px)' : 'none',
      }}
    >
      <div className="h-full max-w-[1704px] mx-auto px-6 lg:px-[108px] flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-playfair italic text-[32px] text-white tracking-[-0.8px] leading-none"
        >
          ANYTIME
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Fleet', href: '/fleet' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
          ].map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
            return (
              <Link
                key={link.label}
                href={link.href}
                className="font-manrope font-medium text-[11px] text-white tracking-[1.1px] uppercase transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:opacity-70"
                style={isActive ? { borderBottom: '1px solid rgba(255,255,255,0.4)', paddingBottom: '3px' } : {}}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Sign In + Hamburger */}
        <div className="flex items-center gap-4">
          <button className="hidden md:block font-manrope font-medium text-[11px] text-white tracking-[1.1px] uppercase border border-white/40 h-[43px] w-[127px] hover:bg-white/10 transition-colors">
            Sign In
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-[5px] p-2"
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-[1px] bg-white transition-transform duration-200"
              style={menuOpen ? { transform: 'translateY(6px) rotate(45deg)' } : {}}
            />
            <span
              className="block w-6 h-[1px] bg-white transition-opacity duration-200"
              style={menuOpen ? { opacity: 0 } : {}}
            />
            <span
              className="block w-6 h-[1px] bg-white transition-transform duration-200"
              style={menuOpen ? { transform: 'translateY(-6px) rotate(-45deg)' } : {}}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-[81px] left-0 right-0 bg-[#1b1c1b] border-t border-white/10 py-8 px-6 flex flex-col gap-6">
          {[
            { label: 'Fleet', href: '/fleet' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
          ].map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-manrope font-medium text-[11px] tracking-[1.1px] uppercase"
                style={{ color: isActive ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.7)' }}
              >
                {link.label}
              </Link>
            )
          })}
          <button className="font-manrope font-medium text-[11px] text-white tracking-[1.1px] uppercase border border-white/40 h-[43px] w-full mt-2 hover:bg-white/10 transition-colors">
            Sign In
          </button>
        </div>
      )}
    </nav>
  )
}
