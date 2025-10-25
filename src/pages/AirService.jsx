import React from 'react'
import { motion } from 'framer-motion'

export default function AirService() {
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
            <h1 className="text-5xl md:text-6xl font-bold neon-glow mb-6">Air Freight Services</h1>
            <p className="text-xl text-gray-300 mb-6">
              Fast, reliable air cargo solutions connecting major hubs worldwide. 
              Experience the speed of air freight with real-time tracking and priority handling.
            </p>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-blue rounded-lg font-semibold hover:opacity-90 transition">
                Get a Quote
              </button>
              <button className="px-6 py-3 border border-neon-cyan text-neon-cyan rounded-lg font-semibold hover:bg-neon-cyan/10 transition">
                Track Shipment
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-96 bg-[#0a0e1a] rounded-lg border border-neon-cyan/20 overflow-hidden relative"
          >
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
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] via-transparent to-transparent opacity-40 pointer-events-none" />
          </motion.div>
        </div>

        {/* Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 neon-glow">Why Choose Air Freight?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '⚡',
                title: 'Express Delivery',
                desc: 'Fastest shipping option for time-sensitive cargo. Delivery within 24-48 hours to major destinations.'
              },
              {
                icon: '🌍',
                title: 'Global Network',
                desc: 'Access to 500+ airports worldwide with direct routes to all major trade hubs and cities.'
              },
              {
                icon: '📦',
                title: 'Secure Handling',
                desc: 'Climate-controlled cargo holds, specialized handling for fragile and high-value items.'
              },
              {
                icon: '📱',
                title: 'Real-Time Tracking',
                desc: 'Live GPS tracking, automated alerts, and detailed shipment visibility throughout transit.'
              },
              {
                icon: '✈️',
                title: 'Charter Services',
                desc: 'Dedicated aircraft for large or urgent shipments with flexible scheduling options.'
              },
              {
                icon: '💼',
                title: 'Customs Clearance',
                desc: 'Expert customs brokerage and documentation support for seamless international shipping.'
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#0a0e1a] p-6 rounded-lg border border-gray-800 hover:border-neon-cyan/40 transition"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-neon-cyan">{feature.title}</h3>
                <p className="text-gray-300">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Pricing Tiers */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Service Tiers</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Express',
                time: '24-48 Hours',
                price: 'Premium',
                features: ['Priority boarding', 'Direct flights', 'Express customs', '24/7 support']
              },
              {
                name: 'Standard',
                time: '3-5 Days',
                price: 'Standard',
                features: ['Consolidated flights', 'Standard handling', 'Customs support', 'Tracking included']
              },
              {
                name: 'Economy',
                time: '5-7 Days',
                price: 'Budget',
                features: ['Shared cargo space', 'Flexible scheduling', 'Basic tracking', 'Cost-effective']
              }
            ].map((tier, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-[#0a0e1a] p-8 rounded-lg border border-neon-blue/20 text-center"
              >
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <div className="text-neon-cyan text-3xl font-bold mb-2">{tier.time}</div>
                <div className="text-gray-400 mb-6">{tier.price} Pricing</div>
                <ul className="space-y-3 text-left">
                  {tier.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-gray-300">
                      <span className="text-neon-cyan">✓</span> {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full mt-6 py-3 border border-neon-cyan text-neon-cyan rounded-lg hover:bg-neon-cyan/10 transition">
                  Select Plan
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-neon-cyan/20 to-neon-blue/20 p-12 rounded-lg text-center border border-neon-cyan/30"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Ship?</h2>
          <p className="text-xl text-gray-300 mb-6">
            Get an instant quote for your air freight shipment
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-blue rounded-lg font-semibold text-lg hover:opacity-90 transition">
            Request Quote Now
          </button>
        </motion.div>
      </div>
    </div>
  )
}
