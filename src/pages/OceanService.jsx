import React from 'react'
import { motion } from 'framer-motion'

export default function OceanService() {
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
            <h1 className="text-5xl md:text-6xl font-bold neon-glow mb-6">Ocean Freight Services</h1>
            <p className="text-xl text-gray-300 mb-6">
              Cost-effective sea freight solutions for bulk shipments. Full container loads (FCL) 
              or less than container loads (LCL) to ports worldwide.
            </p>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-gradient-to-r from-neon-orange to-red-600 rounded-lg font-semibold hover:opacity-90 transition">
                Get a Quote
              </button>
              <button className="px-6 py-3 border border-neon-orange text-neon-orange rounded-lg font-semibold hover:bg-neon-orange/10 transition">
                Track Shipment
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-96 bg-[#0a0e1a] rounded-lg border border-neon-orange/20 overflow-hidden relative"
          >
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
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] via-transparent to-transparent opacity-40 pointer-events-none" />
          </motion.div>
        </div>

        {/* Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 neon-glow">Why Choose Ocean Freight?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '💰',
                title: 'Cost-Effective',
                desc: 'Most economical option for large volumes and non-urgent shipments. Save up to 70% vs air.'
              },
              {
                icon: '📦',
                title: 'Bulk Capacity',
                desc: 'Handle oversized, heavy cargo and large volumes. FCL and LCL options available.'
              },
              {
                icon: '🌊',
                title: 'Global Ports',
                desc: 'Access to 1000+ seaports worldwide with weekly scheduled departures.'
              },
              {
                icon: '🔒',
                title: 'Secure Containers',
                desc: 'Sealed containers with customs seals, insurance options, and climate control available.'
              },
              {
                icon: '♻️',
                title: 'Eco-Friendly',
                desc: 'Lower carbon footprint per ton compared to air freight. Green shipping options.'
              },
              {
                icon: '📊',
                title: 'Container Tracking',
                desc: 'Live vessel tracking, port updates, and estimated arrival times with notifications.'
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#0a0e1a] p-6 rounded-lg border border-gray-800 hover:border-neon-orange/40 transition"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-neon-orange">{feature.title}</h3>
                <p className="text-gray-300">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Container Types */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Container Options</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: '20ft Standard',
                capacity: '33 CBM',
                weight: 'Up to 28 tons',
                features: ['General cargo', 'Dry goods', 'Palletized freight', 'Most economical']
              },
              {
                name: '40ft Standard',
                capacity: '67 CBM',
                weight: 'Up to 27 tons',
                features: ['Large volumes', 'Bulk cargo', 'Furniture & machinery', 'Cost-effective']
              },
              {
                name: '40ft Refrigerated',
                capacity: '67 CBM',
                weight: 'Up to 27 tons',
                features: ['Temperature control', 'Perishables', 'Pharmaceuticals', 'Food products']
              }
            ].map((container, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-[#0a0e1a] p-8 rounded-lg border border-neon-orange/20 text-center"
              >
                <h3 className="text-2xl font-bold mb-2">{container.name}</h3>
                <div className="text-neon-orange text-3xl font-bold mb-2">{container.capacity}</div>
                <div className="text-gray-400 mb-6">{container.weight}</div>
                <ul className="space-y-3 text-left">
                  {container.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-gray-300">
                      <span className="text-neon-orange">✓</span> {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full mt-6 py-3 border border-neon-orange text-neon-orange rounded-lg hover:bg-neon-orange/10 transition">
                  Book Now
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Transit Times */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Estimated Transit Times</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { route: 'Asia → North America', time: '15-25 days' },
              { route: 'Europe → Asia', time: '20-30 days' },
              { route: 'Asia → Europe', time: '25-35 days' },
              { route: 'North America → Europe', time: '10-15 days' },
              { route: 'Middle East → Asia', time: '12-18 days' },
              { route: 'Australia → North America', time: '18-25 days' }
            ].map((route, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#0a0e1a] p-6 rounded-lg border border-gray-800 flex justify-between items-center"
              >
                <span className="text-gray-300">{route.route}</span>
                <span className="text-neon-orange font-semibold">{route.time}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-neon-orange/20 to-red-600/20 p-12 rounded-lg text-center border border-neon-orange/30"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Ship by Sea?</h2>
          <p className="text-xl text-gray-300 mb-6">
            Get competitive rates for FCL and LCL shipments
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-neon-orange to-red-600 rounded-lg font-semibold text-lg hover:opacity-90 transition">
            Request Quote Now
          </button>
        </motion.div>
      </div>
    </div>
  )
}
