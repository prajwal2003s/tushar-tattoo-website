'use client'

import { MapPin, Clock, MessageCircle } from 'lucide-react'

export default function BookingSection() {
  return (
    <section id="booking" className="py-32 px-6 bg-black relative overflow-hidden">
      {/* Divider line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-20 animate-fade-in-down">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Book Your
            <br/>
            <span className="text-amber-400">Masterpiece</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Premium custom designs, flexible booking, and professional consultation available 24/7
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Booking Info */}
          <div className="group bg-gradient-to-br from-gray-950 to-black border border-gray-800 hover:border-amber-400/50 p-10 transition-all duration-500 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/0 to-transparent group-hover:from-amber-400/10 transition-all duration-500"></div>
            
            <h3 className="text-3xl font-black text-white mb-10 relative z-10">Booking Details</h3>
            
            <div className="space-y-8 relative z-10">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-black border border-gray-700 group-hover:border-amber-400 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                  <MapPin className="w-6 h-6 text-gray-400 group-hover:text-amber-400 transition-colors duration-300" />
                </div>
                <div>
                  <p className="font-bold text-white text-lg mb-1">Location</p>
                  <p className="text-gray-400 text-sm">
                    Tushar Tattoo Studio<br />
                    Nagpur, India
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-black border border-gray-700 group-hover:border-amber-400 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                  <Clock className="w-6 h-6 text-gray-400 group-hover:text-amber-400 transition-colors duration-300" />
                </div>
                <div>
                  <p className="font-bold text-white text-lg mb-1">Studio Hours</p>
                  <p className="text-gray-400 text-sm">
                    Monday - Sunday<br />
                    12:00 PM - 10:00 PM
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-black border border-gray-700 group-hover:border-amber-400 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                  <MessageCircle className="w-6 h-6 text-gray-400 group-hover:text-amber-400 transition-colors duration-300" />
                </div>
                <div>
                  <p className="font-bold text-white text-lg mb-1">Get In Touch</p>
                  <p className="text-gray-400 text-sm">
                    WhatsApp: 24/7 Available<br />
                    Walk-ins Welcome Anytime
                  </p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/919876543210?text=Hi%20Tushar%2C%20I%20want%20to%20book%20a%20tattoo%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex w-full items-center justify-center gap-2 px-8 py-4 bg-black border-2 border-white text-white font-bold hover:bg-white hover:text-black transition-all duration-300 relative z-10"
            >
              <MessageCircle className="w-5 h-5" />
              Message on WhatsApp
            </a>
          </div>

          {/* Studio Location Card */}
          <div className="group bg-gradient-to-br from-gray-950 to-black border border-gray-800 hover:border-amber-400/50 p-10 transition-all duration-500 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/0 to-transparent group-hover:from-amber-400/10 transition-all duration-500"></div>
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-black border border-gray-700 group-hover:border-amber-400 rounded-lg flex items-center justify-center mb-6 transition-colors duration-300">
                <MapPin className="w-8 h-8 text-gray-400 group-hover:text-amber-400 transition-colors duration-300" />
              </div>
              <h3 className="text-3xl font-black text-white mb-4">Studio Location</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Find us in the heart of Nagpur. Our premium studio is equipped with state-of-the-art facilities and a welcoming atmosphere for all clients.
              </p>
            </div>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Tushar+Tattoo+Nagpur"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-black border border-white text-white font-bold hover:bg-white hover:text-black transition-all duration-300 relative z-10 w-fit"
            >
              <MapPin className="w-5 h-5" />
              View on Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
