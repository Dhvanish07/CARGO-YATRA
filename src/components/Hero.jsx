import React, { useRef, useEffect, useState } from 'react'
import { SimpleTypewriter } from './Typewriter'

export default function Hero(){
  const videoRef = useRef(null)
  const [showTypewriter, setShowTypewriter] = useState(false)

  useEffect(() => {
    // Ensure video plays when component mounts
    if (videoRef.current) {
      videoRef.current.play().catch(err => {
        console.log("Video autoplay failed:", err)
      })
    }

    // Start typewriter after a brief delay
    const timer = setTimeout(() => {
      setShowTypewriter(true)
    }, 300)

    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="h-[70vh] md:h-[80vh] relative overflow-hidden bg-[#02040a]">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video 
          ref={videoRef}
          autoPlay 
          loop 
          muted 
          playsInline
          preload="auto"
          className="w-full h-full object-cover opacity-100"
          style={{ backgroundColor: '#02040a' }}
          onLoadedData={() => {
            console.log("Video loaded successfully")
            if (videoRef.current) {
              videoRef.current.play()
            }
          }}
          onError={(e) => console.error("Video error:", e)}
        >
          <source src="/videos/bg.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Overlay to blend video with the scene */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#02040a]/40 via-transparent to-[#02040a]/60" />
      </div>

      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <div className="text-center max-w-3xl px-6">
          <h1 className="text-4xl md:text-6xl font-bold neon-glow drop-shadow-2xl">
            {showTypewriter ? (
              <SimpleTypewriter 
                text="Global logistics, accelerated"
                speed={80}
                delay={0}
              />
            ) : (
              <span>Global logistics, accelerated</span>
            )}
          </h1>
          <p className="mt-4 text-gray-300/90 drop-shadow-lg">
            {showTypewriter ? (
              <SimpleTypewriter 
                text="Real-time shipments across air, ocean and land, visualized in cinematic 3D."
                speed={40}
                delay={2200}
              />
            ) : (
              <span>Real-time shipments across air, ocean and land, visualized in cinematic 3D.</span>
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
