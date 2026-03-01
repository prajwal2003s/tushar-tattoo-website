'use client'

import { Instagram, MessageCircle, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-black border border-amber-400 flex items-center justify-center">
                <span className="text-amber-400 font-black">T</span>
              </div>
              <span className="font-black text-white text-lg tracking-tight">TUSHAR TATTOO</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Crafting premium tattoo art in Nagpur with authentic artistry, professional hygiene, and uncompromising excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-black text-white mb-6 text-lg">Navigation</h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-gray-400 hover:text-amber-400 transition-colors text-sm font-medium">
                  About Studio
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-gray-400 hover:text-amber-400 transition-colors text-sm font-medium">
                  View Portfolio
                </a>
              </li>
              <li>
                <a href="#booking" className="text-gray-400 hover:text-amber-400 transition-colors text-sm font-medium">
                  Book Now
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-black text-white mb-6 text-lg">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/tushar__tattoo__nagpur"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-11 h-11 bg-black border border-gray-700 hover:border-amber-400 text-gray-300 hover:text-amber-400 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-11 h-11 bg-black border border-white text-white hover:bg-white hover:text-black transition-all duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Tushar+Tattoo+Nagpur"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-11 h-11 bg-black border border-gray-700 hover:border-amber-400 text-gray-300 hover:text-amber-400 transition-all duration-300"
                aria-label="Location"
              >
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            © 2024 Tushar Tattoo Studio. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs">
            Nagpur, India — Appointments & Walk-ins Welcome
          </p>
        </div>
      </div>
    </footer>
  )
}
