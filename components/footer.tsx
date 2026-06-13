'use client'

import Link from 'next/link'
import { MapPin, Phone, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div className="space-y-3">
            <h3 className="font-bold text-lg">Khmer&apos;s Food</h3>
            <p className="opacity-90 text-sm">
              Bringing authentic Cambodian cuisine to your table with fresh ingredients and traditional recipes.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h3 className="font-bold text-lg">Contact</h3>
            <div className="space-y-2 text-sm opacity-90">
              <div className="flex gap-3 items-start">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>123 Khmer Street, City, State 12345</span>
              </div>
              <div className="flex gap-3 items-start">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Open Daily 11AM - 10PM</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="font-bold text-lg">Quick Links</h3>
            <nav className="space-y-2 text-sm opacity-90">
              <Link href="/" className="block hover:opacity-80 transition">
                Home
              </Link>
              <Link href="/contact" className="block hover:opacity-80 transition">
                Contact Us
              </Link>
              <Link href="/profile" className="block hover:opacity-80 transition">
                My Profile
              </Link>
            </nav>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-75">
          <p>&copy; 2025 Khmer&apos;s Food Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
