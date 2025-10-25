import React, { useEffect } from 'react'

export default function InteractiveLighting() {
  useEffect(() => {
    const handleMouseMove = (event) => {
      const { clientX, clientY } = event
      const { innerWidth, innerHeight } = window
      
      // Calculate mouse position as percentage
      const xPercent = (clientX / innerWidth) * 100
      const yPercent = (clientY / innerHeight) * 100
      
      // Create dynamic lighting gradient
      const gradient = `
        radial-gradient(
          circle at ${xPercent}% ${yPercent}%,
          rgba(59, 130, 246, 0.15) 0%,
          rgba(16, 185, 129, 0.08) 25%,
          rgba(37, 99, 235, 0.05) 50%,
          transparent 70%
        )
      `
      
      // Apply to overlay element
      const overlay = document.querySelector('.interactive-overlay')
      if (overlay) {
        overlay.style.background = gradient
      }
      
      // Update CSS custom properties for other effects
      document.documentElement.style.setProperty('--mouse-x', `${xPercent}%`)
      document.documentElement.style.setProperty('--mouse-y', `${yPercent}%`)
    }

    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      
      // Darken background video overlay as user scrolls
      const videoOverlay = document.querySelector('.video-overlay')
      if (videoOverlay) {
        const opacity = Math.min(0.7 + (scrollPercent / 100) * 0.3, 0.95)
        videoOverlay.style.background = `
          linear-gradient(135deg, 
            rgba(0, 0, 0, ${opacity}) 0%, 
            rgba(37, 99, 235, ${opacity * 0.3}) 100%
          )
        `
      }
      
      // Update scroll-based lighting
      document.documentElement.style.setProperty('--scroll-percent', `${scrollPercent}%`)
    }

    // Add event listeners
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll, { passive: true })
    
    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <>
      {/* Interactive overlay */}
      <div 
        className="interactive-overlay fixed inset-0 pointer-events-none z-10"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
          transition: 'background 0.3s ease-out'
        }}
      />
      
      {/* Additional lighting effects */}
      <style jsx>{`
        .neon-glow {
          text-shadow: 
            0 0 10px rgba(0, 170, 255, 0.5),
            0 0 20px rgba(0, 170, 255, 0.3),
            0 0 40px rgba(0, 170, 255, 0.2);
          filter: drop-shadow(0 0 10px rgba(0, 170, 255, 0.4));
        }
        
        .interactive-button {
          position: relative;
          overflow: hidden;
        }
        
        .interactive-button::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 70%);
          transition: all 0.5s ease;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          pointer-events: none;
        }
        
        .interactive-button:hover::before {
          width: 200px;
          height: 200px;
        }
        
        .glow-on-hover {
          transition: all 0.3s ease;
        }
        
        .glow-on-hover:hover {
          box-shadow: 
            0 0 20px rgba(59, 130, 246, 0.4),
            0 0 40px rgba(59, 130, 246, 0.2),
            inset 0 0 20px rgba(59, 130, 246, 0.1);
        }
        
        .flowing-gradient {
          background: linear-gradient(
            270deg,
            rgba(0, 170, 255, 0.8),
            rgba(0, 240, 255, 0.6),
            rgba(0, 136, 255, 0.8),
            rgba(0, 170, 255, 0.8)
          );
          background-size: 400% 400%;
          animation: flowingGradient 4s ease infinite;
        }
        
        @keyframes flowingGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .route-glow {
          filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.6));
          animation: routePulse 2s ease-in-out infinite;
        }
        
        @keyframes routePulse {
          0%, 100% { 
            filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.6));
          }
          50% { 
            filter: drop-shadow(0 0 16px rgba(59, 130, 246, 0.9));
          }
        }
        
        .microinteraction {
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .microinteraction:hover {
          transform: translateY(-2px) scale(1.02);
          filter: brightness(1.1);
        }
        
        .icon-rotate:hover {
          animation: iconRotate 0.5s ease-in-out;
        }
        
        @keyframes iconRotate {
          0% { transform: rotate(0deg); }
          50% { transform: rotate(180deg); }
          100% { transform: rotate(360deg); }
        }
        
        .button-lighten {
          position: relative;
          transition: all 0.3s ease;
        }
        
        .button-lighten:hover {
          transform: translateY(-2px);
          filter: brightness(1.2);
        }
        
        .button-lighten::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .button-lighten:hover::after {
          opacity: 1;
        }
      `}</style>
    </>
  )
}
