import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function LandVehicle(){
  const groupRef = useRef()
  const wheelsRef = useRef([])
  
  useFrame(({clock})=>{
    const t = clock.getElapsedTime()
    if(groupRef.current) {
      const bounce = Math.abs(Math.sin(t*3))*0.015
      groupRef.current.position.set(Math.cos(t*0.9)*1.1, -0.4 + bounce, Math.sin(t*0.9)*0.3)
      groupRef.current.rotation.y = -t*0.9 + Math.PI/2
    }
    
    // Rotate wheels
    wheelsRef.current.forEach(wheel => {
      if(wheel) wheel.rotation.x += 0.08
    })
  })
  
  return (
    <group ref={groupRef} scale={1.5}>
      {/* Cab Base */}
      <mesh position={[0.24,0.08,0]}>
        <boxGeometry args={[0.18, 0.12, 0.24]} />
        <meshStandardMaterial color={'#0066cc'} metalness={0.7} roughness={0.2} />
      </mesh>
      
      {/* Cab Top (Sleeper) */}
      <mesh position={[0.24,0.16,0]}>
        <boxGeometry args={[0.14, 0.08, 0.24]} />
        <meshStandardMaterial color={'#0077dd'} metalness={0.7} roughness={0.2} />
      </mesh>
      
      {/* Cab Roof */}
      <mesh position={[0.24,0.21,0]}>
        <boxGeometry args={[0.16, 0.02, 0.26]} />
        <meshStandardMaterial color={'#0055aa'} metalness={0.6} roughness={0.3} />
      </mesh>
      
      {/* Front Grille */}
      <mesh position={[0.34,0.08,0]}>
        <boxGeometry args={[0.02, 0.1, 0.2]} />
        <meshStandardMaterial color={'#1a1a1a'} metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Grille details */}
      <mesh position={[0.345,0.08,0]}>
        <boxGeometry args={[0.01, 0.08, 0.18]} />
        <meshStandardMaterial color={'#333333'} metalness={0.7} roughness={0.3} />
      </mesh>
      
      {/* Bumper */}
      <mesh position={[0.36,0.04,0]}>
        <boxGeometry args={[0.02, 0.04, 0.26]} />
        <meshStandardMaterial color={'#c0c0c0'} metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Windshield */}
      <mesh position={[0.31,0.13,0]} rotation={[0,0.2,0]}>
        <boxGeometry args={[0.03, 0.12, 0.2]} />
        <meshStandardMaterial color={'#1a1a2e'} metalness={0.95} roughness={0.05} transparent opacity={0.6} />
      </mesh>
      
      {/* Side Mirrors */}
      <mesh position={[0.3,0.14,0.13]}>
        <boxGeometry args={[0.02, 0.03, 0.04]} />
        <meshStandardMaterial color={'#1a1a1a'} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0.3,0.14,-0.13]}>
        <boxGeometry args={[0.02, 0.03, 0.04]} />
        <meshStandardMaterial color={'#1a1a1a'} metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Air Horn */}
      <mesh position={[0.24,0.22,0.08]}>
        <cylinderGeometry args={[0.015, 0.01, 0.04, 8]} />
        <meshStandardMaterial color={'#c0c0c0'} metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0.24,0.22,-0.08]}>
        <cylinderGeometry args={[0.015, 0.01, 0.04, 8]} />
        <meshStandardMaterial color={'#c0c0c0'} metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Exhaust Pipe */}
      <mesh position={[0.16,0.22,0.125]}>
        <cylinderGeometry args={[0.02, 0.018, 0.15, 12]} />
        <meshStandardMaterial color={'#424242'} metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Container/Trailer */}
      <mesh position={[-0.14,0.14,0]}>
        <boxGeometry args={[0.56, 0.24, 0.24]} />
        <meshStandardMaterial color={'#f5f5f5'} metalness={0.3} roughness={0.6} />
      </mesh>
      
      {/* Container Top */}
      <mesh position={[-0.14,0.27,0]}>
        <boxGeometry args={[0.56, 0.02, 0.26]} />
        <meshStandardMaterial color={'#e0e0e0'} metalness={0.4} roughness={0.5} />
      </mesh>
      
      {/* Container Doors */}
      <mesh position={[-0.43,0.14,0.06]}>
        <boxGeometry args={[0.01, 0.22, 0.11]} />
        <meshStandardMaterial color={'#cccccc'} metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[-0.43,0.14,-0.06]}>
        <boxGeometry args={[0.01, 0.22, 0.11]} />
        <meshStandardMaterial color={'#cccccc'} metalness={0.5} roughness={0.5} />
      </mesh>
      
      {/* Door handles */}
      <mesh position={[-0.435,0.14,0.03]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.008, 0.008, 0.025, 8]} />
        <meshStandardMaterial color={'#424242'} metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[-0.435,0.14,-0.03]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.008, 0.008, 0.025, 8]} />
        <meshStandardMaterial color={'#424242'} metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Stripe on container */}
      <mesh position={[-0.14,0.18,0.121]}>
        <boxGeometry args={[0.54, 0.06, 0.001]} />
        <meshStandardMaterial color={'#0088ff'} emissive={'#0088ff'} emissiveIntensity={0.3} />
      </mesh>
      
      {/* Company Logo Area */}
      <mesh position={[-0.14,0.18,-0.121]}>
        <boxGeometry args={[0.2, 0.08, 0.001]} />
        <meshStandardMaterial color={'#0088ff'} emissive={'#0088ff'} emissiveIntensity={0.3} />
      </mesh>
      
      {/* Wheels - Front */}
      <mesh 
        position={[0.22,0.02,0.13]} 
        rotation={[0,0,Math.PI/2]}
        ref={el => wheelsRef.current[0] = el}
      >
        <cylinderGeometry args={[0.06, 0.06, 0.05, 16]} />
        <meshStandardMaterial color={'#1a1a1a'} metalness={0.4} roughness={0.7} />
      </mesh>
      <mesh position={[0.22,0.02,0.13]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.035, 0.035, 0.052, 16]} />
        <meshStandardMaterial color={'#404040'} metalness={0.7} roughness={0.3} />
      </mesh>
      
      <mesh 
        position={[0.22,0.02,-0.13]} 
        rotation={[0,0,Math.PI/2]}
        ref={el => wheelsRef.current[1] = el}
      >
        <cylinderGeometry args={[0.06, 0.06, 0.05, 16]} />
        <meshStandardMaterial color={'#1a1a1a'} metalness={0.4} roughness={0.7} />
      </mesh>
      <mesh position={[0.22,0.02,-0.13]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.035, 0.035, 0.052, 16]} />
        <meshStandardMaterial color={'#404040'} metalness={0.7} roughness={0.3} />
      </mesh>
      
      {/* Wheels - Rear Set 1 */}
      <mesh 
        position={[-0.28,0.02,0.13]} 
        rotation={[0,0,Math.PI/2]}
        ref={el => wheelsRef.current[2] = el}
      >
        <cylinderGeometry args={[0.06, 0.06, 0.05, 16]} />
        <meshStandardMaterial color={'#1a1a1a'} metalness={0.4} roughness={0.7} />
      </mesh>
      <mesh position={[- 0.28,0.02,0.13]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.035, 0.035, 0.052, 16]} />
        <meshStandardMaterial color={'#404040'} metalness={0.7} roughness={0.3} />
      </mesh>
      
      <mesh 
        position={[-0.28,0.02,-0.13]} 
        rotation={[0,0,Math.PI/2]}
        ref={el => wheelsRef.current[3] = el}
      >
        <cylinderGeometry args={[0.06, 0.06, 0.05, 16]} />
        <meshStandardMaterial color={'#1a1a1a'} metalness={0.4} roughness={0.7} />
      </mesh>
      <mesh position={[-0.28,0.02,-0.13]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.035, 0.035, 0.052, 16]} />
        <meshStandardMaterial color={'#404040'} metalness={0.7} roughness={0.3} />
      </mesh>
      
      {/* Wheels - Rear Set 2 (dual wheels) */}
      <mesh position={[-0.35,0.02,0.13]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.06, 0.06, 0.04, 16]} />
        <meshStandardMaterial color={'#1a1a1a'} metalness={0.4} roughness={0.7} />
      </mesh>
      <mesh position={[-0.35,0.02,-0.13]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.06, 0.06, 0.04, 16]} />
        <meshStandardMaterial color={'#1a1a1a'} metalness={0.4} roughness={0.7} />
      </mesh>
      
      {/* Headlights */}
      <mesh position={[0.355,0.1,0.09]}>
        <cylinderGeometry args={[0.018, 0.018, 0.01, 12]} />
        <meshStandardMaterial color={'#ffeb3b'} emissive={'#ffeb3b'} emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0.355,0.1,-0.09]}>
        <cylinderGeometry args={[0.018, 0.018, 0.01, 12]} />
        <meshStandardMaterial color={'#ffeb3b'} emissive={'#ffeb3b'} emissiveIntensity={0.8} />
      </mesh>
      
      {/* Tail Lights */}
      <mesh position={[-0.43,0.08,0.115]}>
        <boxGeometry args={[0.01, 0.04, 0.03]} />
        <meshStandardMaterial color={'#ff0000'} emissive={'#ff0000'} emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-0.43,0.08,-0.115]}>
        <boxGeometry args={[0.01, 0.04, 0.03]} />
        <meshStandardMaterial color={'#ff0000'} emissive={'#ff0000'} emissiveIntensity={0.5} />
      </mesh>
      
      {/* Headlight glow */}
      <pointLight position={[0.36,0.1,0.09]} color={'#ffeb3b'} intensity={0.6} distance={0.8} />
      <pointLight position={[0.36,0.1,-0.09]} color={'#ffeb3b'} intensity={0.6} distance={0.8} />
      
      {/* Tail light glow */}
      <pointLight position={[-0.44,0.08,0]} color={'#ff0000'} intensity={0.4} distance={0.5} />
    </group>
  )
}

export default function LandScene(){
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[2,3,1]} intensity={0.6} />
      <LandVehicle />
    </>
  )
}
