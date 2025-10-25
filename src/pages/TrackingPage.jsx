import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SimpleTypewriter } from '../components/Typewriter'

const journeyStages = [
  {
    id: 'received',
    title: 'Order Received',
    description: 'Package information captured',
    icon: '📦',
    telemetry: { eta: '2-3 days', status: 'Processing', location: 'Warehouse Entry', temp: '22°C', weight: '2.5 kg' }
  },
  {
    id: 'warehouse',
    title: 'Warehouse',
    description: 'Sorted and prepared for dispatch',
    icon: '🏭',
    telemetry: { eta: '1-2 days', status: 'Ready for Transit', location: 'Distribution Center', temp: '20°C', weight: '2.5 kg' }
  },
  {
    id: 'transit',
    title: 'In Transit',
    description: 'Package on the move',
    icon: '🚛',
    telemetry: { eta: '18 hours', status: 'On Route', location: 'Highway 101, Mile 245', temp: '23°C', weight: '2.5 kg' }
  },
  {
    id: 'sorting',
    title: 'Sorting Hub',
    description: 'Regional processing facility',
    icon: '🔄',
    telemetry: { eta: '12 hours', status: 'Sorting Complete', location: 'Regional Hub', temp: '21°C', weight: '2.5 kg' }
  },
  {
    id: 'lastmile',
    title: 'Last-Mile',
    description: 'Out for delivery',
    icon: '🚐',
    telemetry: { eta: '4 hours', status: 'Out for Delivery', location: 'Local Distribution', temp: '24°C', weight: '2.5 kg' }
  },
  {
    id: 'delivered',
    title: 'Delivered',
    description: 'Successfully delivered',
    icon: '✅',
    telemetry: { eta: 'Completed', status: 'Delivered', location: 'Customer Address', temp: '22°C', weight: '2.5 kg' }
  }
]

// Map component with animated routes
const TrackingMap = ({ isExpanded }) => {
  const routes = [
    { id: 1, from: { x: 20, y: 60 }, to: { x: 35, y: 45 }, label: 'Mumbai → Delhi', active: true },
    { id: 2, from: { x: 35, y: 45 }, to: { x: 65, y: 35 }, label: 'Delhi → Dubai', active: false },
    { id: 3, from: { x: 65, y: 35 }, to: { x: 80, y: 55 }, label: 'Dubai → Singapore', active: false },
  ]

  const locations = [
    { id: 1, x: 20, y: 60, name: 'Mumbai', status: 'completed', icon: '🏭' },
    { id: 2, x: 35, y: 45, name: 'Delhi', status: 'active', icon: '🚛' },
    { id: 3, x: 65, y: 35, name: 'Dubai', status: 'pending', icon: '✈️' },
    { id: 4, x: 80, y: 55, name: 'Singapore', status: 'pending', icon: '📍' },
  ]

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#0a1628] via-[#0d1b2a] to-[#08141f] rounded-lg overflow-hidden">
      {/* Grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#00f0ff" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* World map illustration */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        {/* Continents simplified shapes */}
        <g opacity="0.3" fill="#1e3a5f" stroke="#2563eb" strokeWidth="0.2">
          {/* Asia */}
          <path d="M 35,35 L 45,32 L 55,28 L 70,30 L 85,35 L 88,45 L 85,55 L 75,60 L 65,58 L 55,55 L 48,52 L 42,48 L 38,42 Z" />
          {/* Europe */}
          <path d="M 32,30 L 38,28 L 42,30 L 44,35 L 40,38 L 35,37 L 32,34 Z" />
          {/* Africa */}
          <path d="M 30,45 L 35,42 L 40,43 L 42,48 L 40,58 L 38,65 L 32,68 L 28,62 L 27,52 Z" />
          {/* North America */}
          <path d="M 10,25 L 18,20 L 25,22 L 28,28 L 25,35 L 20,38 L 15,36 L 12,30 Z" />
          {/* South America */}
          <path d="M 18,48 L 22,45 L 25,48 L 26,55 L 24,62 L 20,65 L 17,60 L 16,52 Z" />
          {/* Australia */}
          <path d="M 75,65 L 82,63 L 88,65 L 87,72 L 82,74 L 76,72 Z" />
        </g>

        {/* Animated routes */}
        {routes.map((route) => (
          <g key={route.id}>
            <motion.line
              x1={`${route.from.x}%`}
              y1={`${route.from.y}%`}
              x2={`${route.to.x}%`}
              y2={`${route.to.y}%`}
              stroke={route.active ? '#00f0ff' : '#2563eb'}
              strokeWidth={route.active ? '0.4' : '0.2'}
              strokeDasharray="2,2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: route.active ? 0.8 : 0.4 }}
              transition={{ duration: 2, ease: "easeInOut", delay: route.id * 0.3 }}
            />
            {route.active && (
              <motion.circle
                r="0.8"
                fill="#00f0ff"
                initial={{ cx: `${route.from.x}%`, cy: `${route.from.y}%` }}
                animate={{
                  cx: [`${route.from.x}%`, `${route.to.x}%`],
                  cy: [`${route.from.y}%`, `${route.to.y}%`],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <animate attributeName="opacity" values="1;0.3;1" dur="1.5s" repeatCount="indefinite" />
              </motion.circle>
            )}
          </g>
        ))}

        {/* Location markers */}
        {locations.map((loc, idx) => (
          <g key={loc.id}>
            <motion.circle
              cx={`${loc.x}%`}
              cy={`${loc.y}%`}
              r={loc.status === 'active' ? '2.5' : '1.8'}
              fill={
                loc.status === 'completed' ? '#10b981' :
                loc.status === 'active' ? '#00f0ff' :
                '#6b7280'
              }
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: idx * 0.2, duration: 0.5 }}
            />
            {loc.status === 'active' && (
              <motion.circle
                cx={`${loc.x}%`}
                cy={`${loc.y}%`}
                r="2.5"
                fill="none"
                stroke="#00f0ff"
                strokeWidth="0.5"
                initial={{ scale: 0.8, opacity: 1 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              />
            )}
          </g>
        ))}
      </svg>

      {/* Location labels */}
      <div className="absolute inset-0">
        {locations.map((loc, idx) => (
          <motion.div
            key={loc.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2 + 0.5, duration: 0.5 }}
          >
            <div className={`text-center ${isExpanded ? 'scale-125' : ''} transition-transform duration-300`}>
              <div className="text-2xl mb-1">{loc.icon}</div>
              <div className={`text-xs font-bold px-2 py-1 rounded ${
                loc.status === 'completed' ? 'bg-green-500/20 text-green-300' :
                loc.status === 'active' ? 'bg-cyan-500/20 text-cyan-300 animate-pulse' :
                'bg-gray-500/20 text-gray-400'
              }`}>
                {loc.name}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stats overlay */}
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-4 left-4 bg-gray-900/80 backdrop-blur-sm rounded-lg p-4 border border-cyan-400/30"
        >
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <span className="text-gray-300">Completed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></div>
              <span className="text-gray-300">Active Route</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-400"></div>
              <span className="text-gray-300">Upcoming</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Journey info overlay */}
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-4 right-4 bg-gray-900/80 backdrop-blur-sm rounded-lg p-4 border border-cyan-400/30 max-w-xs"
        >
          <h4 className="text-cyan-400 font-bold mb-2">📦 Current Route</h4>
          <p className="text-sm text-gray-300 mb-2">Mumbai → Delhi</p>
          <div className="text-xs text-gray-400 space-y-1">
            <p>⏱️ ETA: 18 hours</p>
            <p>📍 Distance: 850 km</p>
            <p>🚛 Via: Highway 101</p>
          </div>
        </motion.div>
      )}
    </div>
  )
}

const JourneyStage = ({ stage, index, isActive, isCompleted, onClick }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.3 })

  return (
    <motion.div
      ref={ref}
      className={`relative flex flex-col items-center p-6 rounded-xl cursor-pointer transition-all duration-500 ${
        isActive ? 'bg-gradient-to-br from-blue-500/20 to-cyan-400/20 ring-2 ring-blue-400' :
        isCompleted ? 'bg-gradient-to-br from-green-500/10 to-emerald-400/10' :
        'bg-gray-800/50 hover:bg-gray-700/50'
      }`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {isActive && (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-xl blur-xl"></div>
      )}
      
      <div className={`relative text-4xl mb-3 transform transition-transform duration-300 ${
        isActive ? 'scale-110' : ''
      }`}>
        {stage.icon}
      </div>
      
      <h3 className={`font-semibold text-lg mb-2 ${
        isActive ? 'text-blue-300' : 'text-white'
      }`}>
        {stage.title}
      </h3>
      
      <p className="text-gray-400 text-sm text-center mb-3">
        {stage.description}
      </p>
      
      <div className={`w-12 h-1 rounded-full transition-all duration-500 ${
        isCompleted ? 'bg-gradient-to-r from-green-400 to-emerald-400' :
        isActive ? 'bg-gradient-to-r from-blue-400 to-cyan-400 animate-pulse' :
        'bg-gray-600'
      }`}></div>
      
      {index < journeyStages.length - 1 && (
        <div className="absolute top-1/2 left-full w-8 h-0.5 bg-gradient-to-r from-blue-400/50 to-transparent hidden lg:block"></div>
      )}
    </motion.div>
  )
}

const TelemetryPanel = ({ stage }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-900/80 border border-blue-400/30 rounded-lg p-6"
    >
      <h4 className="text-blue-300 font-semibold mb-4 text-xl">📊 Live Telemetry</h4>
      
      <div className="space-y-4">
        <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
          <span className="text-gray-400">⏱️ ETA:</span>
          <span className="text-white font-semibold">{stage.telemetry.eta}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
          <span className="text-gray-400">✔️ Status:</span>
          <span className="text-green-400 font-semibold">{stage.telemetry.status}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
          <span className="text-gray-400">📍 Location:</span>
          <span className="text-white font-semibold">{stage.telemetry.location}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
          <span className="text-gray-400">🌡️ Temperature:</span>
          <span className="text-cyan-400 font-semibold">{stage.telemetry.temp}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
          <span className="text-gray-400">⚖️ Weight:</span>
          <span className="text-purple-400 font-semibold">{stage.telemetry.weight}</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function TrackingPage() {
  const [activeStage, setActiveStage] = useState(2)
  const [trackingNumber, setTrackingNumber] = useState('')
  const [isTracking, setIsTracking] = useState(false)
  const [isGlobeExpanded, setIsGlobeExpanded] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.1 })

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStage(prev => (prev < journeyStages.length - 1 ? prev + 1 : 0))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const handleTrack = (e) => {
    e.preventDefault()
    setIsTracking(true)
    // Simulate API call
    setTimeout(() => {
      setIsTracking(false)
    }, 1500)
  }

  const currentStage = journeyStages[activeStage]

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#02040a] to-[#05060a]">
      <section ref={ref} className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-cyan-400/5"></div>
        
        <div className="container mx-auto px-6">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold neon-glow mb-6">
              {isInView ? (
                <SimpleTypewriter 
                  text="Track Your Shipment"
                  speed={100}
                  delay={200}
                />
              ) : (
                <span>Track Your Shipment</span>
              )}
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
              {isInView ? (
                <SimpleTypewriter 
                  text="Enter your tracking number below to see real-time updates and detailed journey information"
                  speed={40}
                  delay={1500}
                />
              ) : (
                <span>Enter your tracking number below to see real-time updates and detailed journey information</span>
              )}
            </p>

            {/* Tracking Input */}
            <motion.form 
              onSubmit={handleTrack}
              className="max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <div className="flex gap-4">
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="Enter tracking number (e.g. CY2025-12345)"
                  className="flex-1 px-6 py-4 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 transition"
                />
                <button
                  type="submit"
                  disabled={isTracking}
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                >
                  {isTracking ? '🔍 Tracking...' : '🔍 Track'}
                </button>
              </div>
            </motion.form>
          </motion.div>

          {/* Interactive Map Tracking Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mb-16"
          >
            <div className={`bg-[#0a0e1a] rounded-xl border border-blue-400/20 p-4 transition-all duration-500 ${
              isGlobeExpanded ? 'fixed inset-4 z-50 shadow-2xl shadow-blue-500/50' : 'relative'
            }`}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold neon-glow">🗺️ Live Tracking Map</h3>
                <button
                  onClick={() => setIsGlobeExpanded(!isGlobeExpanded)}
                  className="px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/50 rounded-lg transition-all duration-300 flex items-center gap-2"
                >
                  {isGlobeExpanded ? (
                    <>
                      <span>✕</span>
                      <span className="hidden sm:inline">Close</span>
                    </>
                  ) : (
                    <>
                      <span>⛶</span>
                      <span className="hidden sm:inline">Expand</span>
                    </>
                  )}
                </button>
              </div>
              <div className={`rounded-lg overflow-hidden transition-all duration-500 ${
                isGlobeExpanded ? 'h-[calc(100vh-12rem)]' : 'h-96'
              }`}>
                <TrackingMap isExpanded={isGlobeExpanded} />
              </div>
              {isGlobeExpanded && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 text-center text-gray-400 text-sm"
                >
                  <p>�️ Interactive route visualization • Real-time tracking updates • Global shipment monitoring</p>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Backdrop overlay when expanded */}
          {isGlobeExpanded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
              onClick={() => setIsGlobeExpanded(false)}
            />
          )}

          {/* Journey Timeline and Telemetry */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Journey Stages */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold mb-6 neon-glow">📦 Package Journey</h3>
              
              {/* Desktop grid */}
              <div className="hidden lg:grid lg:grid-cols-3 gap-6 mb-8">
                {journeyStages.map((stage, index) => (
                  <JourneyStage
                    key={stage.id}
                    stage={stage}
                    index={index}
                    isActive={index === activeStage}
                    isCompleted={index < activeStage}
                    onClick={() => setActiveStage(index)}
                  />
                ))}
              </div>

              {/* Mobile scroll */}
              <div className="lg:hidden overflow-x-auto pb-4 mb-8">
                <div className="flex space-x-4 min-w-max px-4">
                  {journeyStages.map((stage, index) => (
                    <div key={stage.id} className="flex-shrink-0 w-48">
                      <JourneyStage
                        stage={stage}
                        index={index}
                        isActive={index === activeStage}
                        isCompleted={index < activeStage}
                        onClick={() => setActiveStage(index)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress bar */}
              <div className="relative">
                <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-green-400 rounded-full relative"
                    initial={{ width: "0%" }}
                    animate={{ width: `${((activeStage + 1) / journeyStages.length) * 100}%` }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                  </motion.div>
                </div>
                
                <div className="flex justify-between mt-3 text-sm text-gray-400">
                  <span>📍 Origin</span>
                  <span className="text-blue-400 font-semibold">{Math.round(((activeStage + 1) / journeyStages.length) * 100)}% Complete</span>
                  <span>🏠 Destination</span>
                </div>
              </div>
            </div>

            {/* Telemetry Panel */}
            <div>
              <h3 className="text-2xl font-bold mb-6 neon-glow">📊 Live Data</h3>
              <TelemetryPanel stage={currentStage} />
              
              {/* Additional Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-6 grid grid-cols-2 gap-4"
              >
                <div className="bg-blue-500/10 border border-blue-400/30 rounded-lg p-4 text-center">
                  <div className="text-3xl mb-2">⚡</div>
                  <div className="text-sm text-gray-400">Speed</div>
                  <div className="text-xl font-bold text-blue-400">65 km/h</div>
                </div>
                <div className="bg-green-500/10 border border-green-400/30 rounded-lg p-4 text-center">
                  <div className="text-3xl mb-2">🛣️</div>
                  <div className="text-sm text-gray-400">Distance</div>
                  <div className="text-xl font-bold text-green-400">850 km</div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Shipment Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="bg-gray-900/80 border border-cyan-400/30 rounded-xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6 neon-glow">📋 Shipment Details</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="text-gray-400 mb-2">Tracking ID</div>
                <div className="text-white font-mono text-lg">CY2025-12345</div>
              </div>
              <div>
                <div className="text-gray-400 mb-2">Service Type</div>
                <div className="text-white font-semibold">Express Delivery</div>
              </div>
              <div>
                <div className="text-gray-400 mb-2">Origin</div>
                <div className="text-white font-semibold">Mumbai, India</div>
              </div>
              <div>
                <div className="text-gray-400 mb-2">Destination</div>
                <div className="text-white font-semibold">Delhi, India</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
