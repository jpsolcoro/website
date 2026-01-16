'use client'

import Link from 'next/link'
import { useState } from 'react'

const navLinks = [
  { name: 'Services', href: '/services' },
  { name: 'Produits', href: '/produits' },
  { name: 'Approche', href: '/approche' },
  { name: 'Blogue', href: '/blogue' },
  { name: 'Contact', href: '/contact' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="pt-6 pb-3 lg:pt-8 lg:pb-4 animate-fade-in sticky top-0 z-50 bg-bg header-fade">
      <nav className="container-main flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="logo hover:opacity-80 transition-opacity duration-300">
          Brûlot.
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-[1.1rem] text-text-secondary hover:text-text transition-colors duration-200 link-underline"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 -mr-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`block h-0.5 bg-text transition-all duration-200 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 bg-text transition-all duration-200 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 bg-text transition-all duration-200 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-6 pb-6 border-b border-border">
          <div className="container-main flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-[1.25rem] text-text-secondary hover:text-text transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
