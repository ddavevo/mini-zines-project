import { useLayoutEffect, useRef } from "react"
import { Canvas, useLoader, useThree } from "@react-three/fiber"
import {
  BackSide,
  DoubleSide,
  MathUtils,
  PlaneGeometry,
  SRGBColorSpace,
  TextureLoader,
  type Texture,
} from "three"
import { foldPose, panels } from "@/utils/fold"
import type { usePaperControls } from "@/utils/settings"

type Settings = ReturnType<typeof usePaperControls>
type Props = { position: number; controls: Settings; image: string }
const height = 17 / 11
const segments = 48
const radians = MathUtils.degToRad

function Page({
  texture,
  page,
  pose,
  controls,
}: {
  texture: Texture
  page: number
  pose: ReturnType<typeof foldPose>
  controls: Settings
}) {
  const geometry = useRef<PlaneGeometry>(null)
  const { top, col, progress, angle, bend, offset, layer } =
    pose.panelPose(page)
  const { stack, pinch, crease } = pose
  const { curvature, stiffness, creaseSharpness, thickness } = controls
  const curl = Math.sin(progress * Math.PI) * curvature * (1 - stiffness)
  const spine = stack * (1 - creaseSharpness) * 0.24

  useLayoutEffect(() => {
    const plane = geometry.current!
    const { position, uv } = plane.attributes
    // Integrate equal-length strips outward from the spine. Opposite faces
    // share a curve, even when their printed coordinates run in reverse.
    const direction = col % 2 ? 1 : -1
    let x = 0,
      z = 0
    for (let i = 0; i <= segments; i++) {
      const u = i / segments
      const column = direction === 1 ? i : segments - i
      for (let row = 0; row < 2; row++) {
        const index = row * (segments + 1) + column
        position.setXYZ(
          index,
          direction * x,
          ((top ? 1 : 0) - row) * height,
          direction * (top ? -1 : 1) * z
        )
        uv.setXY(
          index,
          (col + column / segments) / 4,
          ((top ? 2 : 1) - row) / 2
        )
      }
      const slope =
        curl * (1 - 2 * u) +
        spine * Math.exp(-12 * u) * Math.cos(progress * Math.PI)
      x += Math.cos(slope) / segments
      z += Math.sin(slope) / segments
    }
    position.needsUpdate = true
    uv.needsUpdate = true
    plane.computeVertexNormals()
    plane.computeBoundingSphere()
  }, [col, top, curl, spine, progress])

  return (
    <group position-z={layer * thickness} rotation-y={radians(angle)}>
      <group position-x={offset} rotation-y={(Math.PI / 2) * pinch * bend}>
        <group rotation-x={top ? -Math.PI * crease : 0}>
          <mesh castShadow receiveShadow>
            <planeGeometry ref={geometry} args={[1, height, segments, 1]} />
            <meshStandardMaterial
              map={texture}
              map-colorSpace={SRGBColorSpace}
              map-anisotropy={4}
              roughness={controls.roughness}
              shadowSide={DoubleSide}
            />
          </mesh>
          {top && crease < 1 && (
            <mesh position={[(col % 2 ? 1 : -1) * 0.5, height / 2, -0.0001]}>
              <planeGeometry args={[1, height]} />
              <meshStandardMaterial color="#fffaf1" side={BackSide} />
            </mesh>
          )}
        </group>
      </group>
    </group>
  )
}

function Scene({
  texture,
  position,
  controls: c,
}: Omit<Props, "image"> & { texture: Texture }) {
  const width = useThree((s) => s.viewport.width)
  const pose = foldPose(position)
  return (
    <>
      <ambientLight intensity={c.ambient} />
      <directionalLight
        castShadow
        intensity={c.intensity}
        color={c.color}
        position={[c.lightX, c.lightY, c.lightZ]}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
        shadow-normalBias={0.002}
        shadow-radius={c.softness}
        shadow-intensity={c.shadow}
      />
      <group scale={width / 4.2}>
        <group scale={1 + pose.zoom} rotation-x={radians(-pose.tilt)}>
          <group position={[pose.center / 100, (height * pose.crease) / 2, 0]}>
            {panels.map((panel, page) => (
              <Page
                texture={texture}
                key={panel}
                page={page}
                pose={pose}
                controls={c}
              />
            ))}
          </group>
        </group>
        <mesh receiveShadow position-z={-0.085}>
          <planeGeometry args={[6, 5]} />
          <shadowMaterial opacity={0.55} />
        </mesh>
      </group>
    </>
  )
}

export function ThreeZine({ image, ...props }: Props) {
  const texture = useLoader(TextureLoader, image)
  return (
    <Canvas
      flat
      shadows="percentage"
      frameloop="demand"
      orthographic
      camera={{ position: [0, 0, 10], zoom: 150 }}
      dpr={[1, 2]}
      fallback={
        <p>
          WebGL unavailable. <a href="/test/css">Open the CSS reader</a>.
        </p>
      }
    >
      <Scene {...props} texture={texture} />
    </Canvas>
  )
}
