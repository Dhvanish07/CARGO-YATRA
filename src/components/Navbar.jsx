import React, { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const items = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Tracking", path: "/tracking" },
  { name: "News", path: "/news" },
  { name: "Contact", path: "/contact" }
]

export default function Navbar(){
  const location = useLocation()
  const [active, setActive] = useState('Home')
  const [carX, setCarX] = useState(0)
  const containerRef = useRef(null)

  useEffect(()=>{
    // Update active based on current route
    const currentItem = items.find(item => item.path === location.pathname)
    if(currentItem) {
      setActive(currentItem.name)
      const idx = items.findIndex(item => item.name === currentItem.name)
      positionCar(idx)
    }
  },[location.pathname])

  useEffect(()=>{
    // position car on active mount
    const idx = items.findIndex(item => item.name === active)
    positionCar(idx)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])

  function positionCar(index){
    const container = containerRef.current
    if(!container) return
    const item = container.querySelectorAll('.nav-item')[index]
    if(!item) return
    const rect = item.getBoundingClientRect()
    const parentRect = container.getBoundingClientRect()
    setCarX(rect.left - parentRect.left + rect.width/2)
  }

  return (
    <header className="w-full relative bg-[#0a0e1a]">
      {/* Road Background */}
      <div className="absolute inset-0 road-surface overflow-hidden">
        {/* Center lane divider - dashed yellow line */}
        <div className="absolute top-1/2 left-0 right-0 h-1 flex gap-6 items-center justify-center -translate-y-1/2">
          {[...Array(25)].map((_, i) => (
            <div 
              key={i} 
              className="h-1 w-10 bg-yellow-300/70 shadow-lg shadow-yellow-400/30"
              style={{
                boxShadow: '0 0 8px rgba(253, 224, 71, 0.4), 0 0 2px rgba(253, 224, 71, 0.6)'
              }}
            />
          ))}
        </div>
        
        {/* Road edge white lines (shoulders) */}
        <div className="absolute top-2 left-0 right-0 h-0.5 bg-white/40 shadow-sm" />
        <div className="absolute bottom-2 left-0 right-0 h-0.5 bg-white/40 shadow-sm" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between relative z-10">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="Logo" className="h-12 w-auto object-contain drop-shadow-lg" />
          <span className="text-2xl font-bold neon-glow whitespace-nowrap">
            Cargoयात्रा
          </span>
        </Link>

        <nav ref={containerRef} className="relative flex-1 mx-6">
          <ul className="flex items-center justify-center gap-8">
            {items.map((it, i)=> (
              <li key={it.name} className="nav-item relative">
                <Link
                  to={it.path}
                  onMouseEnter={()=> positionCar(i)}
                  onMouseLeave={()=> positionCar(items.findIndex(item => item.name === active))}
                  onClick={()=>{ setActive(it.name); positionCar(items.findIndex(item => item.name === it.name)) }}
                  className={`text-sm font-medium px-4 py-2 rounded-md transition-all duration-300 ${
                    active===it.name 
                      ? 'text-neon-cyan bg-neon-cyan/10 shadow-lg shadow-neon-cyan/20' 
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}>
                  {it.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Enhanced 3D Car */}
          <AnimatePresence>
            <motion.div
              layout
              initial={false}
              animate={{ x: carX - 28 }}
              transition={{ type: 'spring', stiffness: 180, damping: 25 }}
              className="pointer-events-none absolute top-full mt-2 left-0"
              style={{ width: '56px', height: '32px' }}
            >
              <svg 
                width="56" 
                height="32" 
                viewBox="0 0 56 32" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-2xl"
              >
                {/* Car body shadow */}
                <ellipse cx="28" cy="28" rx="20" ry="4" fill="rgba(0,0,0,0.3)" />
                
                {/* Car body */}
                <path 
                  d="M 12 18 L 16 12 L 24 10 L 32 10 L 40 12 L 44 18 L 44 22 L 12 22 Z" 
                  fill="url(#carGradient)"
                  stroke="#00f0ff"
                  strokeWidth="0.5"
                />
                
                {/* Car roof */}
                <path 
                  d="M 20 12 L 24 8 L 32 8 L 36 12 Z" 
                  fill="url(#roofGradient)"
                  stroke="#00d4e6"
                  strokeWidth="0.5"
                />
                
                {/* Windshield */}
                <path 
                  d="M 22 11 L 24 9 L 32 9 L 34 11 Z" 
                  fill="rgba(100, 200, 255, 0.4)"
                  stroke="#0088ff"
                  strokeWidth="0.3"
                />
                
                {/* Wheels */}
                <circle cx="18" cy="22" r="3.5" fill="#1a1a1a" stroke="#444" strokeWidth="0.5" />
                <circle cx="18" cy="22" r="2" fill="#666" />
                <circle cx="38" cy="22" r="3.5" fill="#1a1a1a" stroke="#444" strokeWidth="0.5" />
                <circle cx="38" cy="22" r="2" fill="#666" />
                
                {/* Headlights */}
                <circle cx="43" cy="16" r="1.5" fill="#ffeb3b" opacity="0.9">
                  <animate attributeName="opacity" values="0.9;1;0.9" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="43" cy="20" r="1.5" fill="#ffeb3b" opacity="0.9">
                  <animate attributeName="opacity" values="0.9;1;0.9" dur="2s" repeatCount="indefinite" />
                </circle>
                
                {/* Rear lights */}
                <rect x="12" y="16" width="1.5" height="2" fill="#ff4444" rx="0.5" />
                <rect x="12" y="20" width="1.5" height="2" fill="#ff4444" rx="0.5" />
                
                {/* Details */}
                <line x1="28" y1="10" x2="28" y2="12" stroke="#00a8cc" strokeWidth="0.3" />
                <rect x="25" y="18" width="6" height="3" fill="rgba(0,136,255,0.2)" rx="0.5" />
                
                {/* Gradients */}
                <defs>
                  <linearGradient id="carGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#0088ff" />
                    <stop offset="100%" stopColor="#0055cc" />
                  </linearGradient>
                  <linearGradient id="roofGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#00a8ff" />
                    <stop offset="100%" stopColor="#0088ff" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
          </AnimatePresence>
        </nav>

        <div className="w-12" />
      </div>
    </header>
  )
}
