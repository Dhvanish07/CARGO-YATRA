import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function Plane(){
  const groupRef = useRef()
  
  useFrame(({clock})=>{
    const t = clock.getElapsedTime()
    if(groupRef.current) {
      groupRef.current.position.set(Math.cos(t*1.2)*1.2, Math.sin(t*1.2)*0.4+0.4, Math.sin(t*1.2)*0.6)
      groupRef.current.rotation.y = -t*1.2
      groupRef.current.rotation.z = Math.sin(t*2)*0.1
    }
  })
  
  return (
    <group ref={groupRef} scale={1.8}>
      {/* Main Fuselage - larger and more detailed */}
      <mesh position={[0,0,0]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.06, 0.05, 0.5, 16]} />
        <meshStandardMaterial color={'#e8f4f8'} metalness={0.8} roughness={0.15} />
      </mesh>
      
      {/* Front fuselage section */}
      <mesh position={[0.15,0,0]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.06, 0.065, 0.2, 16]} />
        <meshStandardMaterial color={'#f5f5f5'} metalness={0.85} roughness={0.1} />
      </mesh>
      
      {/* Nose cone */}
      <mesh position={[0.27,0,0]} rotation={[0,Math.PI/2,0]}>
        <coneGeometry args={[0.06, 0.15, 16]} />
        <meshStandardMaterial color={'#00d4ff'} metalness={0.9} roughness={0.1} emissive={'#0088ff'} emissiveIntensity={0.4} />
      </mesh>
      
      {/* Cockpit windows */}
      <mesh position={[0.22,0.04,0]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.08, 8]} />
        <meshStandardMaterial color={'#1a1a2e'} metalness={0.95} roughness={0.05} transparent opacity={0.7} />
      </mesh>
      
      {/* Main Wings */}
      <mesh position={[0.02,0,0]}>
        <boxGeometry args={[0.1, 0.8, 0.14]} />
        <meshStandardMaterial color={'#d0e4f0'} metalness={0.7} roughness={0.2} />
      </mesh>
      
      {/* Wing tips */}
      <mesh position={[0.02,0.42,0]} rotation={[0,0,0.15]}>
        <boxGeometry args={[0.08, 0.08, 0.1]} />
        <meshStandardMaterial color={'#0088ff'} metalness={0.8} roughness={0.15} emissive={'#0066cc'} emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0.02,-0.42,0]} rotation={[0,0,-0.15]}>
        <boxGeometry args={[0.08, 0.08, 0.1]} />
        <meshStandardMaterial color={'#0088ff'} metalness={0.8} roughness={0.15} emissive={'#0066cc'} emissiveIntensity={0.2} />
      </mesh>
      
      {/* Vertical Tail (Stabilizer) */}
      <mesh position={[-0.22,0,0.1]} rotation={[0,0,0]}>
        <boxGeometry args={[0.08, 0.02, 0.18]} />
        <meshStandardMaterial color={'#d0e4f0'} metalness={0.7} roughness={0.2} />
      </mesh>
      
      {/* Horizontal Tail */}
      <mesh position={[-0.22,0,0.01]}>
        <boxGeometry args={[0.08, 0.32, 0.08]} />
        <meshStandardMaterial color={'#d0e4f0'} metalness={0.7} roughness={0.2} />
      </mesh>
      
      {/* Engines under wings */}
      <mesh position={[0.02,0.22,-0.04]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.035, 0.04, 0.15, 12]} />
        <meshStandardMaterial color={'#c0c0c0'} metalness={0.85} roughness={0.15} />
      </mesh>
      <mesh position={[0.02,-0.22,-0.04]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.035, 0.04, 0.15, 12]} />
        <meshStandardMaterial color={'#c0c0c0'} metalness={0.85} roughness={0.15} />
      </mesh>
      
      {/* Engine front intakes */}
      <mesh position={[0.02,0.22,-0.11]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.02, 12]} />
        <meshStandardMaterial color={'#1a1a2e'} metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[0.02,-0.22,-0.11]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.02, 12]} />
        <meshStandardMaterial color={'#1a1a2e'} metalness={0.5} roughness={0.5} />
      </mesh>
      
      {/* Landing gear (simplified) */}
      <mesh position={[0.1,0,-0.08]}>
        <boxGeometry args={[0.02, 0.02, 0.03]} />
        <meshStandardMaterial color={'#424242'} metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Airline stripe */}
      <mesh position={[0,0,0.061]}>
        <boxGeometry args={[0.45, 0.01, 0.001]} />
        <meshStandardMaterial color={'#00f0ff'} emissive={'#00f0ff'} emissiveIntensity={0.5} />
      </mesh>
      
      {/* Navigation lights */}
      <pointLight position={[0.02,0.42,0]} color={'#ff0000'} intensity={0.6} distance={0.4} />
      <pointLight position={[0.02,-0.42,0]} color={'#00ff00'} intensity={0.6} distance={0.4} />
      <pointLight position={[0.28,0,0]} color={'#ffffff'} intensity={0.5} distance={0.5} />
      
      {/* Engine glow */}
      <pointLight position={[0.02,0.22,-0.11]} color={'#ff8800'} intensity={0.5} distance={0.6} />
      <pointLight position={[0.02,-0.22,-0.11]} color={'#ff8800'} intensity={0.5} distance={0.6} />
    </group>
  )
}

export default function AirScene(){
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3,3,2]} intensity={0.6} />
      <Plane />
    </>
  )
}
