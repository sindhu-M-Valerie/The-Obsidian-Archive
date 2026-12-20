import { Component } from 'react'
import { Canvas } from '@react-three/fiber'

// The 3D layer only adds atmosphere (dust, glints, camera drift) on top of the
// illustrated rooms. If a visitor's browser can't create a WebGL context
// (hardware acceleration off, locked-down work laptop, older phone), the room
// must still render — so we skip the canvas instead of letting it crash the app.
let webglSupport = null
export function hasWebGL() {
  if (webglSupport !== null) return webglSupport
  try {
    const canvas = document.createElement('canvas')
    webglSupport = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    webglSupport = false
  }
  return webglSupport
}

class CanvasBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.warn('3D atmosphere disabled:', error?.message ?? error)
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function SafeCanvas(props) {
  if (!hasWebGL()) return null
  return (
    <CanvasBoundary>
      <Canvas {...props} />
    </CanvasBoundary>
  )
}
