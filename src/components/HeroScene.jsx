import { Component, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import { MathUtils } from 'three'


const TEAL = '#48A6A6'
const PLATINUM = '#F5F6F7'
const SURFACE = '#292D32'


class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return null
    }
    return this.props.children
  }
}


function SceneContent({ pointerRef, reducedMotion }) {
  const groupRef = useRef(null)
  const primaryRingRef = useRef(null)
  const secondaryRingRef = useRef(null)
  const accentCubeRef = useRef(null)

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05)

  
    if (groupRef.current) {
      const targetX = reducedMotion ? 0 : (pointerRef.current?.y ?? 0) * 0.45
      const targetY = reducedMotion ? 0 : (pointerRef.current?.x ?? 0) * 0.55

      groupRef.current.rotation.x = MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        safeDelta * 4,
      )
      groupRef.current.rotation.y = MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        safeDelta * 4,
      )
    }

    if (reducedMotion) return

    const elapsed = state.clock.elapsedTime

   
    if (primaryRingRef.current) {
      primaryRingRef.current.rotation.z = elapsed * 0.22
    }

    if (secondaryRingRef.current) {
      secondaryRingRef.current.rotation.z = -elapsed * 0.16
    }

    
    if (accentCubeRef.current) {
      accentCubeRef.current.rotation.x = elapsed * 0.35
      accentCubeRef.current.rotation.y = elapsed * 0.45
    }
  })

  return (
    <>
     
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 6]} intensity={1.3} color={PLATINUM} />
      <pointLight position={[-4, -2, 3]} intensity={2.2} color={TEAL} />
      <pointLight position={[3, 2, -2]} intensity={1.4} color={TEAL} />

      <group ref={groupRef}>
      
        <mesh
          ref={primaryRingRef}
          rotation={[Math.PI * 0.38, -0.2, 0]}
          position={[0, 0, -0.6]}
        >
          <torusGeometry args={[2.2, 0.022, 16, 96]} />
          <meshStandardMaterial
            color={TEAL}
            emissive={TEAL}
            emissiveIntensity={0.35}
            metalness={0.6}
            roughness={0.25}
          />
        </mesh>

       
        <mesh
          ref={secondaryRingRef}
          rotation={[Math.PI * 0.42, 0.32, 0]}
          position={[0, 0, -0.8]}
        >
          <torusGeometry args={[2.6, 0.012, 12, 84]} />
          <meshStandardMaterial
            color={PLATINUM}
            transparent
            opacity={0.28}
            metalness={0.4}
            roughness={0.4}
          />
        </mesh>

        
        <Float
          speed={reducedMotion ? 0 : 1.8}
          rotationIntensity={reducedMotion ? 0 : 0.6}
          floatIntensity={reducedMotion ? 0 : 0.6}
        >
          <mesh position={[1.95, 1.35, 0.2]}>
            <icosahedronGeometry args={[0.34, 0]} />
            <meshStandardMaterial
              color={TEAL}
              metalness={0.55}
              roughness={0.22}
              emissive={TEAL}
              emissiveIntensity={0.2}
            />
          </mesh>
        </Float>

       
        <Float
          speed={reducedMotion ? 0 : 1.4}
          rotationIntensity={reducedMotion ? 0 : 0.7}
          floatIntensity={reducedMotion ? 0 : 0.5}
        >
          <group position={[-2.0, -1.05, 0.35]}>
            <mesh ref={accentCubeRef}>
              <octahedronGeometry args={[0.32, 0]} />
              <meshStandardMaterial
                color={SURFACE}
                metalness={0.7}
                roughness={0.2}
              />
            </mesh>
            <mesh scale={1.18}>
              <octahedronGeometry args={[0.32, 0]} />
              <meshBasicMaterial
                color={TEAL}
                wireframe
                transparent
                opacity={0.55}
              />
            </mesh>
          </group>
        </Float>

      
        <Float
          speed={reducedMotion ? 0 : 2.1}
          rotationIntensity={reducedMotion ? 0 : 0.9}
          floatIntensity={reducedMotion ? 0 : 0.55}
        >
          <mesh position={[1.75, -1.35, 0.1]} rotation={[0.8, 0.4, 0]}>
            <torusGeometry args={[0.24, 0.065, 14, 36]} />
            <meshStandardMaterial
              color={PLATINUM}
              metalness={0.65}
              roughness={0.22}
            />
          </mesh>
        </Float>

        
        <Float
          speed={reducedMotion ? 0 : 1.2}
          rotationIntensity={0}
          floatIntensity={reducedMotion ? 0 : 0.45}
        >
          <mesh position={[-1.75, 1.45, -0.3]}>
            <sphereGeometry args={[0.14, 24, 24]} />
            <meshStandardMaterial
              color={TEAL}
              emissive={TEAL}
              emissiveIntensity={0.6}
              roughness={0.2}
              metalness={0.4}
            />
          </mesh>
        </Float>

       
        <Sparkles
          count={reducedMotion ? 12 : 28}
          scale={[6.2, 5.2, 2.5]}
          size={2.2}
          speed={reducedMotion ? 0 : 0.28}
          opacity={0.55}
          color={TEAL}
        />
      </group>
    </>
  )
}

function HeroScene({ pointerRef, reducedMotion = false }) {
  const [contextLost, setContextLost] = useState(false)

  if (contextLost) return null

  return (
    <CanvasErrorBoundary>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 sm:-inset-14 md:-inset-16"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.2], fov: 44 }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: 'low-power',
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (event) => {
              event.preventDefault()
              setContextLost(true)
            })
          }}
          style={{ width: '100%', height: '100%', background: 'transparent' }}
        >
          <SceneContent
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  )
}

export default HeroScene
