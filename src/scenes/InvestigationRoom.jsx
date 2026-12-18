import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function RoomCamera({ reducedMotion }) {
  const { camera, pointer } = useThree()
  useFrame((_, delta) => {
    if (reducedMotion) return
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.16, 2.2, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 2.72 + pointer.y * 0.1, 2.2, delta)
  })
  return null
}

export default function InvestigationRoom({ reducedMotion }) {
  const dust = useRef()
  const positions = useMemo(() => {
    const values = new Float32Array(160 * 3)
    for (let i = 0; i < 160; i++) {
      values[i * 3] = (Math.random() - 0.5) * 16
      values[i * 3 + 1] = 0.2 + Math.random() * 7
      values[i * 3 + 2] = -1 - Math.random() * 9
    }
    return values
  }, [])

  useFrame((state) => {
    if (!dust.current || reducedMotion) return
    dust.current.rotation.y = state.clock.elapsedTime * 0.007
  })

  return (
    <>
      <RoomCamera reducedMotion={reducedMotion} />
      <ambientLight intensity={0.18} color="#9a927f" />
      <pointLight position={[4.2, 3.2, 2.8]} color="#f2a75d" intensity={1.5} distance={11} />
      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#dfcfaa" size={0.018} transparent opacity={0.34} depthWrite={false} />
      </points>
    </>
  )
}
