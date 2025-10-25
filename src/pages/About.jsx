import React from 'react'
import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Sphere } from '@react-three/drei'

function FloatingBox({ position, color }) {
  return (
    <mesh position={position}>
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
      <FloatingBox position={[-1, 0, 0]} color={'#00f0ff'} />
      <FloatingBox position={[1, 0, 0]} color={'#ff7a18'} />
      <FloatingBox position={[0, 1, 0]} color={'#0088ff'} />
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
    </>
  )
}

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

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
          <h1 className="text-5xl md:text-6xl font-bold neon-glow mb-4">About Logi</h1>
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
      <section className="py-16 bg-[#04050a]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: '150+', label: 'Countries' },
              { value: '50K+', label: 'Shipments/Month' },
              { value: '99.8%', label: 'On-Time Delivery' },
              { value: '24/7', label: 'Support' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="text-center p-6 bg-[#0a0e1a] rounded-lg border border-neon-blue/10"
              >
                <div className="text-4xl md:text-5xl font-bold text-neon-blue mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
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
      <section className="py-16 bg-[#04050a]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12 neon-glow"
          >
            Our Leadership
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { name: 'Sarah Chen', role: 'CEO & Founder', bg: 'from-neon-cyan/20 to-neon-blue/20' },
              { name: 'Michael Rodriguez', role: 'CTO', bg: 'from-neon-blue/20 to-neon-orange/20' },
              { name: 'Priya Sharma', role: 'VP Operations', bg: 'from-neon-orange/20 to-neon-cyan/20' }
            ].map((member, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="text-center"
              >
                <div className={`w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br ${member.bg} flex items-center justify-center`}>
                  <div className="text-4xl">👤</div>
                </div>
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-gray-400">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
