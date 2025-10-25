import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#02040a] to-[#05060a] py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold neon-glow mb-4">Get In Touch</h1>
          <p className="text-xl text-gray-300/90">We'd love to hear from you. Reach out anytime!</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#0a0e1a] p-8 rounded-lg border border-neon-cyan/20"
          >
            <h2 className="text-3xl font-bold mb-6 text-neon-cyan">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#05060a] border border-gray-700 rounded-lg focus:border-neon-cyan focus:outline-none text-white"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#05060a] border border-gray-700 rounded-lg focus:border-neon-cyan focus:outline-none text-white"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#05060a] border border-gray-700 rounded-lg focus:border-neon-cyan focus:outline-none text-white"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#05060a] border border-gray-700 rounded-lg focus:border-neon-cyan focus:outline-none text-white"
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-[#05060a] border border-gray-700 rounded-lg focus:border-neon-cyan focus:outline-none text-white resize-none"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-neon-cyan to-neon-blue py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-8"
          >
            {/* Office Locations */}
            <div className="bg-[#0a0e1a] p-8 rounded-lg border border-neon-blue/20">
              <h2 className="text-3xl font-bold mb-6 text-neon-blue">Our Offices</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-2">🇺🇸 Headquarters - New York</h3>
                  <p className="text-gray-300">
                    1234 Logistics Avenue<br />
                    New York, NY 10001<br />
                    United States
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">🇬🇧 Europe - London</h3>
                  <p className="text-gray-300">
                    56 Freight Street<br />
                    London, EC1A 1BB<br />
                    United Kingdom
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-2">🇸🇬 Asia Pacific - Singapore</h3>
                  <p className="text-gray-300">
                    88 Maritime Road<br />
                    Singapore 018987<br />
                    Singapore
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="bg-[#0a0e1a] p-8 rounded-lg border border-neon-orange/20">
              <h2 className="text-3xl font-bold mb-6 text-neon-orange">Contact Details</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📧</span>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-gray-300">info@cargoyatra.com</p>
                    <p className="text-gray-300">support@cargoyatra.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-gray-300">+1 (555) 123-4567</p>
                    <p className="text-gray-300">+1 (800) CARGO-NOW</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-2xl">⏰</span>
                  <div>
                    <p className="font-semibold">Business Hours</p>
                    <p className="text-gray-300">24/7 Customer Support</p>
                    <p className="text-gray-300">Office: Mon-Fri, 9AM-6PM EST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-[#0a0e1a] p-8 rounded-lg border border-gray-800">
              <h2 className="text-2xl font-bold mb-6">Follow Us</h2>
              <div className="flex gap-4">
                {['LinkedIn', 'Twitter', 'Facebook', 'Instagram'].map((social) => (
                  <button
                    key={social}
                    className="px-4 py-2 bg-[#05060a] border border-gray-700 rounded-lg hover:border-neon-cyan transition-colors"
                  >
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
