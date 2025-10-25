import React from 'react'
import { motion } from 'framer-motion'

export default function LandService() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#02040a] to-[#05060a] py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header with Video */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold neon-glow mb-6">Land Transport Services</h1>
            <p className="text-xl text-gray-300 mb-6">
              Efficient trucking and rail services for domestic and cross-border land transportation. 
              Door-to-door delivery with flexible scheduling and real-time tracking.
            </p>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-gradient-to-r from-neon-blue to-blue-600 rounded-lg font-semibold hover:opacity-90 transition">
                Get a Quote
              </button>
              <button className="px-6 py-3 border border-neon-blue text-neon-blue rounded-lg font-semibold hover:bg-neon-blue/10 transition">
                Track Shipment
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-96 bg-[#0a0e1a] rounded-lg border border-neon-blue/20 overflow-hidden relative"
          >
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
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] via-transparent to-transparent opacity-40 pointer-events-none" />
          </motion.div>
        </div>

        {/* Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 neon-glow">Why Choose Land Transport?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🚚',
                title: 'Door-to-Door',
                desc: 'Direct pickup and delivery to your exact location. No need for terminal transfers.'
              },
              {
                icon: '⚡',
                title: 'Fast Regional',
                desc: 'Quick transit times for regional and domestic shipments. Same-day and next-day options.'
              },
              {
                icon: '🛤️',
                title: 'Rail & Truck',
                desc: 'Combined rail and truck solutions for optimal cost and speed balance.'
              },
              {
                icon: '📍',
                title: 'GPS Tracking',
                desc: 'Real-time vehicle tracking with live location updates and ETA notifications.'
              },
              {
                icon: '🔄',
                title: 'Flexible Routes',
                desc: 'Customizable routes and scheduling to meet your specific delivery requirements.'
              },
              {
                icon: '💼',
                title: 'LTL & FTL',
                desc: 'Less-than-truckload and full truckload options for all cargo sizes.'
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#0a0e1a] p-6 rounded-lg border border-gray-800 hover:border-neon-blue/40 transition"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-neon-blue">{feature.title}</h3>
                <p className="text-gray-300">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Vehicle Types */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Fleet Options</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Standard Truck',
                capacity: '24 Pallets',
                weight: 'Up to 20 tons',
                features: ['General cargo', 'Dry freight', 'Regional delivery', 'Cost-effective']
              },
              {
                name: 'Refrigerated',
                capacity: '20 Pallets',
                weight: 'Up to 18 tons',
                features: ['Temperature control', 'Perishables', 'Pharmaceuticals', 'Food transport']
              },
              {
                name: 'Flatbed',
                capacity: 'Custom',
                weight: 'Up to 25 tons',
                features: ['Oversized cargo', 'Construction', 'Machinery', 'Heavy equipment']
              }
            ].map((vehicle, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-[#0a0e1a] p-8 rounded-lg border border-neon-blue/20 text-center"
              >
                <h3 className="text-2xl font-bold mb-2">{vehicle.name}</h3>
                <div className="text-neon-blue text-3xl font-bold mb-2">{vehicle.capacity}</div>
                <div className="text-gray-400 mb-6">{vehicle.weight}</div>
                <ul className="space-y-3 text-left">
                  {vehicle.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-gray-300">
                      <span className="text-neon-blue">✓</span> {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full mt-6 py-3 border border-neon-blue text-neon-blue rounded-lg hover:bg-neon-blue/10 transition">
                  Book Now
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Service Areas */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Coverage Areas</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                region: 'United States',
                coverage: 'All 50 states',
                features: ['Interstate highway', 'Cross-country', 'Major metro areas']
              },
              {
                region: 'Canada',
                coverage: 'Coast to coast',
                features: ['Trans-Canada', 'Provincial routes', 'Urban centers']
              },
              {
                region: 'Mexico',
                coverage: 'Major cities',
                features: ['Border crossings', 'Industrial zones', 'Port connections']
              },
              {
                region: 'Europe',
                coverage: '30+ countries',
                features: ['EU corridors', 'Cross-border', 'Distribution hubs']
              }
            ].map((area, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#0a0e1a] p-6 rounded-lg border border-gray-800"
              >
                <h3 className="text-2xl font-bold mb-2">{area.region}</h3>
                <div className="text-neon-blue text-lg mb-4">{area.coverage}</div>
                <ul className="space-y-2">
                  {area.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-gray-300">
                      <span className="text-neon-blue">→</span> {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-neon-blue/20 to-blue-600/20 p-12 rounded-lg text-center border border-neon-blue/30"
        >
          <h2 className="text-3xl font-bold mb-4">Ready for Ground Transport?</h2>
          <p className="text-xl text-gray-300 mb-6">
            Get instant quotes for LTL and FTL shipments
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-neon-blue to-blue-600 rounded-lg font-semibold text-lg hover:opacity-90 transition">
            Request Quote Now
          </button>
        </motion.div>
      </div>
    </div>
  )
}
