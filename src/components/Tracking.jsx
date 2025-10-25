import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SimpleTypewriter } from './Typewriter'

const journeyStages = [
  {
    id: 'received',
    title: 'Order Received',
    description: 'Package information captured',
    icon: '📦',
    telemetry: { eta: '2-3 days', status: 'Processing', location: 'Warehouse Entry' }
  },
  {
    id: 'warehouse',
    title: 'Warehouse',
    description: 'Sorted and prepared for dispatch',
    icon: '🏭',
    telemetry: { eta: '1-2 days', status: 'Ready for Transit', location: 'Distribution Center' }
  },
  {
    id: 'transit',
    title: 'In Transit',
    description: 'Package on the move',
    icon: '🚛',
    telemetry: { eta: '18 hours', status: 'On Route', location: 'Highway 101, Mile 245' }
  },
  {
    id: 'sorting',
    title: 'Sorting Hub',
    description: 'Regional processing facility',
    icon: '🔄',
    telemetry: { eta: '12 hours', status: 'Sorting Complete', location: 'Regional Hub' }
  },
  {
    id: 'lastmile',
    title: 'Last-Mile',
    description: 'Out for delivery',
    icon: '🚐',
    telemetry: { eta: '4 hours', status: 'Out for Delivery', location: 'Local Distribution' }
  },
  {
    id: 'delivered',
    title: 'Delivered',
    description: 'Successfully delivered',
    icon: '✅',
    telemetry: { eta: 'Completed', status: 'Delivered', location: 'Customer Address' }
  }
]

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
      {/* Glow effect */}
      {isActive && (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-xl blur-xl"></div>
      )}
      
      {/* Stage icon */}
      <div className={`relative text-4xl mb-3 transform transition-transform duration-300 ${
        isActive ? 'scale-110' : ''
      }`}>
        {stage.icon}
      </div>
      
      {/* Stage title */}
      <h3 className={`font-semibold text-lg mb-2 ${
        isActive ? 'text-blue-300' : 'text-white'
      }`}>
        {stage.title}
      </h3>
      
      {/* Stage description */}
      <p className="text-gray-400 text-sm text-center mb-3">
        {stage.description}
      </p>
      
      {/* Progress indicator */}
      <div className={`w-12 h-1 rounded-full transition-all duration-500 ${
        isCompleted ? 'bg-gradient-to-r from-green-400 to-emerald-400' :
        isActive ? 'bg-gradient-to-r from-blue-400 to-cyan-400 animate-pulse' :
        'bg-gray-600'
      }`}></div>
      
      {/* Connection line */}
      {index < journeyStages.length - 1 && (
        <div className="absolute top-1/2 left-full w-8 h-0.5 bg-gradient-to-r from-blue-400/50 to-transparent hidden lg:block"></div>
      )}
    </motion.div>
  )
}

const TelemetryTooltip = ({ stage, isVisible, onClose }) => {
  if (!isVisible) return null

  return (
    <motion.div
      className="absolute top-full mt-4 left-1/2 transform -translate-x-1/2 bg-gray-900 border border-blue-400/30 rounded-lg p-4 min-w-64 z-50"
      initial={{ opacity: 0, scale: 0.8, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -10 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative">
        {/* Arrow */}
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-6 border-r-6 border-b-6 border-transparent border-b-gray-900"></div>
        
        <h4 className="text-blue-300 font-semibold mb-2">{stage.title} Details</h4>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">ETA:</span>
            <span className="text-white">{stage.telemetry.eta}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Status:</span>
            <span className="text-green-400">{stage.telemetry.status}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Location:</span>
            <span className="text-white">{stage.telemetry.location}</span>
          </div>
        </div>
        
        <button
          onClick={onClose}
          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 hover:bg-red-600 rounded-full text-white text-xs flex items-center justify-center transition-colors"
        >
          ×
        </button>
      </div>
    </motion.div>
  )
}

export default function Tracking() {
  const [activeStage, setActiveStage] = useState(2) // Currently in transit
  const [showTooltip, setShowTooltip] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.1 })

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setActiveStage(prev => (prev < journeyStages.length - 1 ? prev + 1 : 0))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const handleStageClick = (index) => {
    setActiveStage(index)
    setShowTooltip(showTooltip === index ? null : index)
  }

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-cyan-400/5"></div>
      
      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold neon-glow mb-4">
            {isInView ? (
              <SimpleTypewriter 
                text="Journey of a Package"
                speed={120}
                delay={200}
              />
            ) : (
              <span>Journey of a Package</span>
            )}
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            {isInView ? (
              <SimpleTypewriter 
                text="Track every step of your shipment's journey with real-time updates and detailed telemetry data"
                speed={50}
                delay={1500}
              />
            ) : (
              <span>Track every step of your shipment's journey with real-time updates and detailed telemetry data</span>
            )}
          </p>
        </motion.div>

        {/* Journey stages */}
        <div className="relative">
          {/* Mobile scroll container */}
          <div className="lg:hidden overflow-x-auto pb-4">
            <div className="flex space-x-4 min-w-max px-4">
              {journeyStages.map((stage, index) => (
                <div key={stage.id} className="relative flex-shrink-0">
                  <JourneyStage
                    stage={stage}
                    index={index}
                    isActive={index === activeStage}
                    isCompleted={index < activeStage}
                    onClick={() => handleStageClick(index)}
                  />
                  {showTooltip === index && (
                    <TelemetryTooltip
                      stage={stage}
                      isVisible={true}
                      onClose={() => setShowTooltip(null)}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Desktop grid */}
          <div className="hidden lg:grid lg:grid-cols-6 gap-8">
            {journeyStages.map((stage, index) => (
              <div key={stage.id} className="relative">
                <JourneyStage
                  stage={stage}
                  index={index}
                  isActive={index === activeStage}
                  isCompleted={index < activeStage}
                  onClick={() => handleStageClick(index)}
                />
                {showTooltip === index && (
                  <TelemetryTooltip
                    stage={stage}
                    isVisible={true}
                    onClose={() => setShowTooltip(null)}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Progress flow animation */}
        <div className="mt-12 relative">
          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-green-400 rounded-full relative"
              initial={{ width: "0%" }}
              animate={{ width: `${((activeStage + 1) / journeyStages.length) * 100}%` }}
              transition={{ duration: 1, ease: "easeInOut" }}
            >
              {/* Flowing glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
            </motion.div>
          </div>
          
          <div className="flex justify-between mt-2 text-sm text-gray-400">
            <span>Order Placed</span>
            <span className="text-blue-400">{Math.round(((activeStage + 1) / journeyStages.length) * 100)}% Complete</span>
            <span>Delivered</span>
          </div>
        </div>
      </div>
    </section>
  )
}
