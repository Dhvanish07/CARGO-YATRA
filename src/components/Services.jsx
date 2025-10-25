import React from 'react'
import { Link } from 'react-router-dom'

export default function Services(){
  return (
    <section className="py-16 max-w-7xl mx-auto px-6">
      <h2 className="text-3xl font-bold neon-glow text-center">Our Services</h2>
      <p className="text-center text-gray-300/80 mt-2">Air, Ocean and Land — Experience our logistics solutions.</p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/services/air" className="bg-[#071022] p-4 rounded-lg shadow-lg hover:border hover:border-neon-cyan/40 transition-all cursor-pointer group">
          <h3 className="text-xl font-semibold group-hover:text-neon-cyan transition">Air</h3>
          <div className="h-48 mt-4 bg-black/50 rounded overflow-hidden relative">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="/videos/air-cargo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-[#071022] via-transparent to-transparent opacity-60 pointer-events-none" />
          </div>
          <div className="mt-4 text-sm text-gray-400 group-hover:text-gray-300 transition">
            Fast, reliable air cargo → Click to learn more
          </div>
        </Link>

        <Link to="/services/ocean" className="bg-[#071022] p-4 rounded-lg shadow-lg hover:border hover:border-neon-orange/40 transition-all cursor-pointer group">
          <h3 className="text-xl font-semibold group-hover:text-neon-orange transition">Ocean</h3>
          <div className="h-48 mt-4 bg-black/50 rounded overflow-hidden relative">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="/videos/ocean-cargo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-[#071022] via-transparent to-transparent opacity-60 pointer-events-none" />
          </div>
          <div className="mt-4 text-sm text-gray-400 group-hover:text-gray-300 transition">
            Cost-effective sea freight → Click to learn more
          </div>
        </Link>

        <Link to="/services/land" className="bg-[#071022] p-4 rounded-lg shadow-lg hover:border hover:border-neon-blue/40 transition-all cursor-pointer group">
          <h3 className="text-xl font-semibold group-hover:text-neon-blue transition">Land</h3>
          <div className="h-48 mt-4 bg-black/50 rounded overflow-hidden relative">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="/videos/land-cargo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-[#071022] via-transparent to-transparent opacity-60 pointer-events-none" />
          </div>
          <div className="mt-4 text-sm text-gray-400 group-hover:text-gray-300 transition">
            Door-to-door delivery → Click to learn more
          </div>
        </Link>
      </div>
    </section>
  )
}
