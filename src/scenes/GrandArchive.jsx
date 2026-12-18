import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function CameraRig({ reducedMotion }) {
  const { camera, pointer } = useThree()

  useFrame((_, delta) => {
    if (reducedMotion) return
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.16, 2.3, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 2.7 + pointer.y * 0.12, 2.3, delta)
  })

  return null
}

function AtmosphericDust({ reducedMotion }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const points = new Float32Array(180 * 3)
    for (let i = 0; i < 180; i++) {
      points[i * 3] = (Math.random() - 0.5) * 16
      points[i * 3 + 1] = 0.2 + Math.random() * 7.5
      points[i * 3 + 2] = -1 - Math.random() * 9
    }
    return points
  }, [])

  useFrame((state) => {
    if (!ref.current || reducedMotion) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.008
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.18) * 0.08
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#dfcfaa" size={0.022} transparent opacity={0.38} depthWrite={false} />
    </points>
  )
}

function ForegroundGlints({ reducedMotion }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current || reducedMotion) return
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.04
  })

  return (
    <group ref={ref}>
      {[
        [-5.8, 0.55, -1.2],
        [5.9, 0.8, -1.8],
        [4.7, 4.3, -4],
      ].map((position, index) => (
        <mesh key={index} position={position} rotation={[0.2, index * 0.7, 0.15]}>
          <torusGeometry args={[0.16 + index * 0.035, 0.018, 8, 28]} />
          <meshStandardMaterial color="#c0a477" metalness={0.82} roughness={0.24} />
        </mesh>
      ))}
    </group>
  )
}

export default function GrandArchive({ reducedMotion }) {
  return (
    <>
      <CameraRig reducedMotion={reducedMotion} />
      <ambientLight intensity={0.18} color="#9a927f" />
      <pointLight position={[4.5, 3.5, 3]} color="#f2a75d" intensity={1.8} distance={12} />
      <AtmosphericDust reducedMotion={reducedMotion} />
      <ForegroundGlints reducedMotion={reducedMotion} />
    </>
  )
}
