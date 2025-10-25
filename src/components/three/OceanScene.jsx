import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function Ship(){
  const groupRef = useRef()
  
  useFrame(({clock})=>{
    const t = clock.getElapsedTime()
    if(groupRef.current) {
      const bobbing = Math.sin(t*2)*0.03
      groupRef.current.position.set(Math.cos(t*0.7)*1.0, -0.3 + bobbing, Math.sin(t*0.7)*0.6)
      groupRef.current.rotation.y = -t*0.7
      groupRef.current.rotation.z = Math.sin(t*1.5)*0.06
    }
  })
  
  return (
    <group ref={groupRef} scale={1.6}>
      {/* Main Hull - Upper Deck */}
      <mesh position={[0,0,0]}>
        <boxGeometry args={[0.7, 0.14, 0.26]} />
        <meshStandardMaterial color={'#ff7a18'} metalness={0.6} roughness={0.3} />
      </mesh>
      
      {/* Hull - Mid Section */}
      <mesh position={[0,-0.08,0]} scale={[0.95,0.8,1]}>
        <boxGeometry args={[0.7, 0.08, 0.26]} />
        <meshStandardMaterial color={'#e86810'} metalness={0.5} roughness={0.4} />
      </mesh>
      
      {/* Hull bottom - V-shaped */}
      <mesh position={[0,-0.14,0]} scale={[0.85,0.6,0.95]}>
        <boxGeometry args={[0.7, 0.06, 0.26]} />
        <meshStandardMaterial color={'#c04000'} metalness={0.4} roughness={0.5} />
      </mesh>
      
      {/* Bow (front pointed section) */}
      <mesh position={[0.38,-0.04,0]} rotation={[0,Math.PI/2,0]} scale={[1,0.8,0.5]}>
        <coneGeometry args={[0.14, 0.16, 4]} />
        <meshStandardMaterial color={'#c04000'} metalness={0.5} roughness={0.4} />
      </mesh>
      
      {/* Deck markings */}
      <mesh position={[0,0.071,0]}>
        <boxGeometry args={[0.68, 0.001, 0.02]} />
        <meshStandardMaterial color={'#ffffff'} emissive={'#ffffff'} emissiveIntensity={0.3} />
      </mesh>
      
      {/* Container Stack - Row 1 (bottom) */}
      <mesh position={[-0.18,0.12,0.08]}>
        <boxGeometry args={[0.16, 0.11, 0.1]} />
        <meshStandardMaterial color={'#1565c0'} metalness={0.4} roughness={0.7} />
      </mesh>
      <mesh position={[-0.18,0.12,-0.08]}>
        <boxGeometry args={[0.16, 0.11, 0.1]} />
        <meshStandardMaterial color={'#c62828'} metalness={0.4} roughness={0.7} />
      </mesh>
      <mesh position={[-0.02,0.12,0.08]}>
        <boxGeometry args={[0.16, 0.11, 0.1]} />
        <meshStandardMaterial color={'#2e7d32'} metalness={0.4} roughness={0.7} />
      </mesh>
      <mesh position={[-0.02,0.12,-0.08]}>
        <boxGeometry args={[0.16, 0.11, 0.1]} />
        <meshStandardMaterial color={'#f57c00'} metalness={0.4} roughness={0.7} />
      </mesh>
      <mesh position={[0.14,0.12,0.08]}>
        <boxGeometry args={[0.16, 0.11, 0.1]} />
        <meshStandardMaterial color={'#6a1b9a'} metalness={0.4} roughness={0.7} />
      </mesh>
      <mesh position={[0.14,0.12,-0.08]}>
        <boxGeometry args={[0.16, 0.11, 0.1]} />
        <meshStandardMaterial color={'#00695c'} metalness={0.4} roughness={0.7} />
      </mesh>
      
      {/* Container Stack - Row 2 (top) */}
      <mesh position={[-0.1,0.24,0]}>
        <boxGeometry args={[0.16, 0.11, 0.1]} />
        <meshStandardMaterial color={'#fdd835'} metalness={0.4} roughness={0.7} />
      </mesh>
      <mesh position={[0.06,0.24,0]}>
        <boxGeometry args={[0.16, 0.11, 0.1]} />
        <meshStandardMaterial color={'#424242'} metalness={0.4} roughness={0.7} />
      </mesh>
      
      {/* Bridge/Superstructure */}
      <mesh position={[0.28,0.18,0]}>
        <boxGeometry args={[0.12, 0.18, 0.18]} />
        <meshStandardMaterial color={'#f5f5f5'} metalness={0.5} roughness={0.5} />
      </mesh>
      
      {/* Bridge windows */}
      <mesh position={[0.345,0.2,0]}>
        <boxGeometry args={[0.01, 0.08, 0.16]} />
        <meshStandardMaterial color={'#1a1a2e'} metalness={0.9} roughness={0.1} transparent opacity={0.6} />
      </mesh>
      
      {/* Bridge roof */}
      <mesh position={[0.28,0.28,0]}>
        <boxGeometry args={[0.14, 0.02, 0.2]} />
        <meshStandardMaterial color={'#e0e0e0'} metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Radar mast */}
      <mesh position={[0.28,0.35,0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.12, 8]} />
        <meshStandardMaterial color={'#757575'} metalness={0.7} roughness={0.3} />
      </mesh>
      
      {/* Radar dish */}
      <mesh position={[0.28,0.41,0]} rotation={[0,0,Math.PI/2]}>
        <cylinderGeometry args={[0.02, 0.025, 0.01, 16]} />
        <meshStandardMaterial color={'#bdbdbd'} metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Smokestacks */}
      <mesh position={[0.24,0.32,0.05]}>
        <cylinderGeometry args={[0.03, 0.035, 0.08, 12]} />
        <meshStandardMaterial color={'#d32f2f'} metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0.24,0.32,-0.05]}>
        <cylinderGeometry args={[0.03, 0.035, 0.08, 12]} />
        <meshStandardMaterial color={'#d32f2f'} metalness={0.6} roughness={0.3} />
      </mesh>
      
      {/* Smokestack tops */}
      <mesh position={[0.24,0.365,0.05]}>
        <cylinderGeometry args={[0.035, 0.03, 0.01, 12]} />
        <meshStandardMaterial color={'#1a1a1a'} metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.24,0.365,-0.05]}>
        <cylinderGeometry args={[0.035, 0.03, 0.01, 12]} />
        <meshStandardMaterial color={'#1a1a1a'} metalness={0.7} roughness={0.3} />
      </mesh>
      
      {/* Anchor */}
      <mesh position={[0.36,-0.02,0.1]}>
        <boxGeometry args={[0.02, 0.04, 0.01]} />
        <meshStandardMaterial color={'#424242'} metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Navigation lights */}
      <pointLight position={[0.38,0.1,0.14]} color={'#00ff00'} intensity={0.6} distance={0.5} />
      <pointLight position={[0.38,0.1,-0.14]} color={'#ff0000'} intensity={0.6} distance={0.5} />
      <pointLight position={[0.34,0.25,0]} color={'#ffffff'} intensity={0.5} distance={0.6} />
    </group>
  )
}

export default function OceanScene(){
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[-2,3,1]} intensity={0.6} />
      <Ship />
    </>
  )
}
