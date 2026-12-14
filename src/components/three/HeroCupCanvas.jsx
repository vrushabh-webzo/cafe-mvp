import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

const STEAM_COUNT = 24 // Under 30 soft sprites max

function useSteamTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 64
    canvas.height = 64
    const ctx = canvas.getContext('2d')
    const gradient = ctx.createRadialGradient(32, 32, 2, 32, 32, 30)
    gradient.addColorStop(0, 'rgba(246, 244, 236, 0.55)')
    gradient.addColorStop(0.5, 'rgba(246, 244, 236, 0.18)')
    gradient.addColorStop(1, 'rgba(246, 244, 236, 0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 64, 64)
    const texture = new THREE.CanvasTexture(canvas)
    return texture
  }, [])
}

function SteamSprites() {
  const groupRef = useRef()
  const texture = useSteamTexture()

  const particles = useMemo(
    () =>
      Array.from({ length: STEAM_COUNT }, (_, i) => ({
        phase: (i / STEAM_COUNT) * Math.PI * 2,
        speed: 0.35 + (i % 5) * 0.07,
        radius: 0.08 + ((i * 13) % 10) * 0.025,
        baseScale: 0.24 + (i % 4) * 0.06,
      })),
    []
  )

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.children.forEach((sprite, idx) => {
      const p = particles[idx]
      const life = ((t * p.speed + p.phase) % 2.4) / 2.4
      sprite.position.y = 0.68 + life * 1.15
      sprite.position.x = Math.sin(t * 1.1 + p.phase) * p.radius
      sprite.position.z = Math.cos(t * 0.9 + p.phase) * p.radius * 0.7
      const scale = p.baseScale * (0.65 + life * 1.1)
      sprite.scale.set(scale, scale, 1)
      sprite.material.opacity = Math.sin(life * Math.PI) * 0.32
    })
  })

  return (
    <group ref={groupRef}>
      {particles.map((_, idx) => (
        <sprite key={idx}>
          <spriteMaterial
            map={texture}
            transparent
            depthWrite={false}
            opacity={0.2}
          />
        </sprite>
      ))}
    </group>
  )
}

function CoffeeCupModel({ scrollProgressRef, isMobile }) {
  const cupGroupRef = useRef()

  const { cupGeometry, saucerGeometry } = useMemo(() => {
    const cupPoints = [
      new THREE.Vector2(0.0, -0.58),
      new THREE.Vector2(0.52, -0.58),
      new THREE.Vector2(0.62, -0.45),
      new THREE.Vector2(0.84, 0.12),
      new THREE.Vector2(0.92, 0.56),
      new THREE.Vector2(0.87, 0.58),
      new THREE.Vector2(0.8, 0.54),
      new THREE.Vector2(0.72, 0.08),
      new THREE.Vector2(0.46, -0.46),
      new THREE.Vector2(0.0, -0.48),
    ]
    const cupGeo = new THREE.LatheGeometry(cupPoints, 48)

    const saucerPoints = [
      new THREE.Vector2(0.0, -0.66),
      new THREE.Vector2(0.75, -0.66),
      new THREE.Vector2(1.18, -0.61),
      new THREE.Vector2(1.36, -0.53),
      new THREE.Vector2(1.33, -0.5),
      new THREE.Vector2(1.1, -0.57),
      new THREE.Vector2(0.65, -0.6),
      new THREE.Vector2(0.0, -0.6),
    ]
    const saucerGeo = new THREE.LatheGeometry(saucerPoints, 48)

    return { cupGeometry: cupGeo, saucerGeometry: saucerGeo }
  }, [])

  useFrame((state, delta) => {
    if (!cupGroupRef.current) return
    const targetX = state.pointer.y * -0.18
    const targetZ = state.pointer.x * -0.12
    const scrollRot = (scrollProgressRef?.current || 0) * Math.PI * 1.15

    cupGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      cupGroupRef.current.rotation.x,
      0.18 + targetX,
      Math.min(1, delta * 5)
    )
    cupGroupRef.current.rotation.z = THREE.MathUtils.lerp(
      cupGroupRef.current.rotation.z,
      targetZ,
      Math.min(1, delta * 5)
    )
    cupGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      cupGroupRef.current.rotation.y,
      -0.45 + state.pointer.x * 0.25 + scrollRot,
      Math.min(1, delta * 5)
    )
  })

  return (
    <Float speed={1.6} rotationIntensity={0.14} floatIntensity={0.32}>
      <group ref={cupGroupRef} position={[0, -0.05, 0]} scale={1.08}>
        {/* Ceramic cup body */}
        <mesh geometry={cupGeometry} castShadow receiveShadow>
          <meshStandardMaterial
            color="#F8F5EE"
            roughness={0.28}
            metalness={0.04}
          />
        </mesh>

        {/* Saucer */}
        <mesh geometry={saucerGeometry} receiveShadow>
          <meshStandardMaterial
            color="#EFECE2"
            roughness={0.34}
            metalness={0.04}
          />
        </mesh>

        {/* Matcha-tinted rim accent */}
        <mesh position={[0, 0.56, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.88, 0.016, 16, 48]} />
          <meshStandardMaterial color="#3F6B4F" roughness={0.35} />
        </mesh>

        {/* Handle */}
        <mesh position={[0.92, 0.04, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <torusGeometry args={[0.31, 0.075, 20, 40, Math.PI]} />
          <meshStandardMaterial color="#F8F5EE" roughness={0.28} metalness={0.04} />
        </mesh>

        {/* Coffee / Matcha crema disc */}
        <mesh position={[0, 0.44, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.8, 48]} />
          <meshStandardMaterial color="#3B2418" roughness={0.22} metalness={0.05} />
        </mesh>

        {/* Subtle crema ring */}
        <mesh position={[0, 0.444, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.52, 0.72, 48]} />
          <meshStandardMaterial color="#C89364" roughness={0.45} />
        </mesh>

        {!isMobile && <SteamSprites />}
      </group>
    </Float>
  )
}

export default function HeroCupCanvas({
  isHeroInView,
  isMobile,
  scrollProgressRef,
  onContextLost,
}) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.25] : [1, 2]}
      frameloop={isHeroInView ? 'always' : 'demand'}
      camera={{ position: [0, 1.15, 4.15], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (event) => {
          event.preventDefault()
          onContextLost?.()
        })
      }}
      className="h-full w-full"
    >
      <ambientLight intensity={isMobile ? 0.85 : 0.55} />
      <directionalLight position={[4, 6, 4]} intensity={isMobile ? 1.15 : 1.35} color="#FFF7EA" />
      {!isMobile && (
        <>
          <directionalLight position={[-4, 3, -2]} intensity={0.45} color="#DCE8D5" />
          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={2}
              position={[3, 4, 3]}
              scale={[5, 5, 1]}
              color="#FFF9F0"
            />
            <Lightformer
              form="rect"
              intensity={1.2}
              position={[-4, 2, -2]}
              scale={[4, 4, 1]}
              color="#DCE8D5"
            />
          </Environment>
        </>
      )}

      <CoffeeCupModel scrollProgressRef={scrollProgressRef} isMobile={isMobile} />

      <ContactShadows
        position={[0, -0.78, 0]}
        opacity={0.32}
        scale={5}
        blur={2.4}
        far={2.2}
        color="#1E2A24"
      />
    </Canvas>
  )
}
