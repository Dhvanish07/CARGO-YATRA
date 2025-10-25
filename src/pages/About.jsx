import React, { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

function FloatingBox({ position, color }) {
  const meshRef = useRef()
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01
      meshRef.current.rotation.y += 0.01
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.2
    }
  })
  
  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[0.3, 0.3, 0.3]} />
      <meshStandardMaterial color={color} metalness={0.6} roughness={0.3} />
    </mesh>
  )
}

function AboutScene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <pointLight position={[-5, 0, 5]} intensity={0.5} color="#00f0ff" />
      <FloatingBox position={[-1, 0, 0]} color={'#00f0ff'} />
      <FloatingBox position={[1, 0, 0]} color={'#ff7a18'} />
      <FloatingBox position={[0, 1, 0]} color={'#0088ff'} />
      <FloatingBox position={[0.5, -0.5, 1]} color={'#00f0ff'} />
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.5} />
    </>
  )
}

export default function About() {
  const [activeTab, setActiveTab] = useState('values')
  const statsRef = useRef(null)
  const isStatsInView = useInView(statsRef, { once: true })
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }

  const achievements = [
    { year: '2015', title: 'Company Founded', desc: 'Started with a vision to transform logistics' },
    { year: '2017', title: 'Global Expansion', desc: 'Expanded operations to 50+ countries' },
    { year: '2020', title: 'AI Integration', desc: 'Launched AI-powered tracking system' },
    { year: '2023', title: 'Carbon Neutral', desc: 'Achieved carbon-neutral operations' },
    { year: '2025', title: 'Industry Leader', desc: 'Recognized as top logistics innovator' }
  ]

  const values = [
    { icon: '🎯', title: 'Reliability', desc: 'On-time delivery guaranteed with 99.8% success rate' },
    { icon: '🔒', title: 'Security', desc: 'End-to-end cargo protection with insurance coverage' },
    { icon: '🌱', title: 'Sustainability', desc: 'Eco-friendly practices and carbon offset programs' },
    { icon: '⚡', title: 'Innovation', desc: 'Cutting-edge technology for seamless logistics' },
    { icon: '🤝', title: 'Partnership', desc: 'Building lasting relationships with our clients' },
    { icon: '🌍', title: 'Global Reach', desc: 'Network spanning 150+ countries worldwide' }
  ]

  const certifications = [
    { name: 'ISO 9001:2015', icon: '📜', color: 'cyan' },
    { name: 'ISO 14001', icon: '🌿', color: 'green' },
    { name: 'C-TPAT', icon: '🛡️', color: 'blue' },
    { name: 'AEO Certified', icon: '⭐', color: 'orange' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#02040a] to-[#05060a]">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <Canvas>
            <AboutScene />
          </Canvas>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center max-w-4xl px-6"
        >
          <h1 className="text-5xl md:text-6xl font-bold neon-glow mb-4">About Cargoयात्रा</h1>
          <p className="text-xl text-gray-300/90">Revolutionizing global logistics with cutting-edge technology</p>
        </motion.div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          <motion.div variants={itemVariants} className="bg-[#0a0e1a] p-8 rounded-lg border border-neon-cyan/20">
            <h2 className="text-3xl font-bold text-neon-cyan mb-4">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">
              To provide seamless, efficient, and sustainable logistics solutions that connect businesses
              worldwide. We leverage advanced technology and real-time tracking to ensure your cargo reaches
              its destination safely and on time, every time.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-[#0a0e1a] p-8 rounded-lg border border-neon-orange/20">
            <h2 className="text-3xl font-bold text-neon-orange mb-4">Our Vision</h2>
            <p className="text-gray-300 leading-relaxed">
              To become the world's most trusted logistics partner by 2030, setting new standards in supply
              chain innovation, environmental responsibility, and customer satisfaction through AI-driven
              solutions and predictive analytics.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-16 bg-[#04050a]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: '150+', label: 'Countries', icon: '🌍', color: 'cyan' },
              { value: '50K+', label: 'Shipments/Month', icon: '📦', color: 'orange' },
              { value: '99.8%', label: 'On-Time Delivery', icon: '✅', color: 'green' },
              { value: '24/7', label: 'Support', icon: '💬', color: 'blue' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-6 bg-[#0a0e1a] rounded-lg border border-neon-blue/10 hover:border-neon-cyan/40 transition-all cursor-pointer"
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                {isStatsInView && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
                    className="text-4xl md:text-5xl font-bold text-neon-cyan mb-2"
                  >
                    {stat.value}
                  </motion.div>
                )}
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Core Values / Company Info Tabs */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-8 neon-glow"
        >
          Why Choose Us
        </motion.h2>

        {/* Tab Navigation */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {['values', 'timeline', 'certifications'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white'
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {activeTab === 'values' && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid md:grid-cols-3 gap-6"
            >
              {values.map((value, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, rotate: 1 }}
                  className="bg-gradient-to-br from-[#0a0e1a] to-[#0d1320] p-6 rounded-xl border border-gray-800 hover:border-neon-cyan/40 transition-all"
                >
                  <div className="text-5xl mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold mb-2 text-neon-cyan">{value.title}</h3>
                  <p className="text-gray-400">{value.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'timeline' && (
            <div className="max-w-4xl mx-auto">
              {achievements.map((achievement, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  className="flex items-center gap-6 mb-8 relative"
                >
                  {/* Timeline line */}
                  {i !== achievements.length - 1 && (
                    <div className="absolute left-[58px] top-16 w-0.5 h-16 bg-gradient-to-b from-neon-cyan to-transparent"></div>
                  )}
                  
                  <div className="flex-shrink-0 w-28 text-right">
                    <div className="text-3xl font-bold text-neon-orange">{achievement.year}</div>
                  </div>
                  
                  <div className="flex-shrink-0 w-4 h-4 rounded-full bg-neon-cyan shadow-lg shadow-cyan-500/50"></div>
                  
                  <motion.div 
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="flex-1 bg-[#0a0e1a] p-6 rounded-lg border border-gray-800 hover:border-neon-cyan/40 transition-all"
                  >
                    <h3 className="text-xl font-bold mb-2 text-white">{achievement.title}</h3>
                    <p className="text-gray-400">{achievement.desc}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'certifications' && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
            >
              {certifications.map((cert, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="bg-[#0a0e1a] p-6 rounded-xl border-2 border-gray-800 hover:border-neon-cyan/60 transition-all text-center cursor-pointer"
                >
                  <div className="text-5xl mb-3">{cert.icon}</div>
                  <h4 className="text-sm font-bold text-white">{cert.name}</h4>
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Technology Section */}
      <section className="py-16 bg-[#04050a]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12 neon-glow"
          >
            🚀 Technology & Innovation
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {[
              {
                title: 'AI-Powered Route Optimization',
                icon: '🤖',
                features: ['Real-time traffic analysis', 'Predictive delivery times', 'Cost optimization'],
                color: 'cyan'
              },
              {
                title: 'Blockchain Security',
                icon: '⛓️',
                features: ['Tamper-proof records', 'Smart contracts', 'Transparent tracking'],
                color: 'orange'
              },
              {
                title: 'IoT Sensors',
                icon: '📡',
                features: ['Temperature monitoring', 'Location tracking', 'Condition alerts'],
                color: 'blue'
              },
              {
                title: 'Cloud Infrastructure',
                icon: '☁️',
                features: ['99.99% uptime', 'Real-time sync', 'Scalable platform'],
                color: 'green'
              }
            ].map((tech, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-[#0a0e1a] to-[#0d1320] p-8 rounded-xl border border-gray-800 hover:border-neon-cyan/40 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="text-5xl">{tech.icon}</div>
                  <div className="flex-1">
                    <h3 className={`text-2xl font-bold mb-4 text-neon-${tech.color}`}>{tech.title}</h3>
                    <ul className="space-y-2">
                      {tech.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-300">
                          <span className="text-neon-cyan">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-12 neon-glow"
        >
          What We Do
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {[
            {
              title: 'Air Freight',
              icon: '✈️',
              desc: 'Fast, reliable air cargo services connecting major hubs worldwide with real-time tracking.',
              color: 'neon-cyan'
            },
            {
              title: 'Ocean Freight',
              icon: '🚢',
              desc: 'Cost-effective sea freight solutions for bulk shipments with full container or LCL options.',
              color: 'neon-orange'
            },
            {
              title: 'Ground Transport',
              icon: '🚛',
              desc: 'Efficient trucking and rail services for domestic and cross-border land transportation.',
              color: 'neon-blue'
            }
          ].map((service, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="bg-[#0a0e1a] p-6 rounded-lg border border-gray-800 hover:border-neon-cyan/40 transition-all"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className={`text-2xl font-bold mb-3 text-${service.color}`}>{service.title}</h3>
              <p className="text-gray-300">{service.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12 neon-glow"
          >
            Meet Our Leadership
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { 
                name: 'Sarah Chen', 
                role: 'CEO & Founder', 
                bg: 'from-neon-cyan/20 to-neon-blue/20',
                bio: '15+ years in global logistics',
                linkedin: '#'
              },
              { 
                name: 'Michael Rodriguez', 
                role: 'CTO', 
                bg: 'from-neon-blue/20 to-neon-orange/20',
                bio: 'Tech innovator & AI specialist',
                linkedin: '#'
              },
              { 
                name: 'Priya Sharma', 
                role: 'VP Operations', 
                bg: 'from-neon-orange/20 to-neon-cyan/20',
                bio: 'Supply chain optimization expert',
                linkedin: '#'
              }
            ].map((member, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-[#0a0e1a] p-6 rounded-xl border border-gray-800 hover:border-neon-cyan/40 transition-all text-center"
              >
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br ${member.bg} flex items-center justify-center shadow-lg`}
                >
                  <div className="text-5xl">👤</div>
                </motion.div>
                <h3 className="text-xl font-semibold mb-1 text-white">{member.name}</h3>
                <p className="text-neon-cyan mb-2">{member.role}</p>
                <p className="text-sm text-gray-400 mb-4">{member.bio}</p>
                <motion.a
                  href={member.linkedin}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 text-sm text-neon-blue hover:text-neon-cyan transition-colors"
                >
                  <span>🔗</span>
                  <span>Connect</span>
                </motion.a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16 bg-[#04050a]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12 neon-glow"
          >
            What Our Clients Say
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                company: 'TechCorp Inc.',
                person: 'John Smith',
                role: 'Supply Chain Manager',
                text: 'Cargoयात्रा transformed our logistics. Real-time tracking and AI optimization saved us 30% on shipping costs.',
                rating: 5
              },
              {
                company: 'Global Retailers',
                person: 'Emily Watson',
                role: 'Operations Director',
                text: 'Outstanding service! Their 24/7 support and reliable delivery have made them our go-to logistics partner.',
                rating: 5
              },
              {
                company: 'MegaMart Solutions',
                person: 'Raj Patel',
                role: 'CEO',
                text: 'The blockchain security and IoT tracking give us complete peace of mind. Highly recommended!',
                rating: 5
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-[#0a0e1a] to-[#0d1320] p-6 rounded-xl border border-gray-800 hover:border-neon-cyan/40 transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, idx) => (
                    <span key={idx} className="text-neon-orange text-xl">⭐</span>
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t border-gray-700 pt-4">
                  <p className="font-semibold text-white">{testimonial.person}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                  <p className="text-sm text-neon-cyan">{testimonial.company}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-cyan-400/10 to-orange-500/10"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto text-center px-6"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 neon-glow">
            Ready to Transform Your Logistics?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of businesses worldwide who trust Cargoयात्रा for their shipping needs
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-lg font-semibold text-white hover:opacity-90 transition"
            >
              Get Started Today
            </motion.a>
            <motion.a
              href="/tracking"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gray-800/50 border border-gray-700 rounded-lg font-semibold hover:border-neon-cyan/40 transition"
            >
              Track Shipment
            </motion.a>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
