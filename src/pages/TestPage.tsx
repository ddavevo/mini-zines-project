import { useRef, useState } from "react"

const columns = 4
const rows = 2
const maxAngle = 90

function clampAngle(angle: number) {
  return Math.min(maxAngle, Math.max(0, angle))
}

function initialAngle() {
  return 10 + Math.random() * 20
}

export function TestPage() {
  const [fold, setFold] = useState(() => ({
    x: initialAngle(),
    y: initialAngle(),
  }))
  const drag = useRef<{
    id: number
    startX: number
    startY: number
    angles: typeof fold
  } | null>(null)

  const x = (fold.x * Math.PI) / 180
  const y = (fold.y * Math.PI) / 180
  const width = Math.cos(x)
  const height = Math.cos(y)

  return (
    <div className="flex h-dvh w-full items-center justify-center">
      <div
        role="img"
        aria-label="UCLA zine. Drag left or up to fold, right or down to unfold."
        className="grid aspect-[22/17] w-full max-w-lg cursor-grab touch-none grid-cols-4 grid-rows-2 select-none active:cursor-grabbing"
        style={{ perspective: 1000 }}
        onPointerDown={(event) => {
          if (event.button !== 0 || drag.current) return
          event.currentTarget.setPointerCapture(event.pointerId)
          drag.current = {
            id: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            angles: fold,
          }
        }}
        onPointerMove={(event) => {
          const start = drag.current
          if (!start || event.pointerId !== start.id) return
          const { clientWidth, clientHeight } = event.currentTarget
          setFold({
            x: clampAngle(
              start.angles.x +
                ((start.startX - event.clientX) * 120) / clientWidth
            ),
            y: clampAngle(
              start.angles.y +
                ((start.startY - event.clientY) * 120) / clientHeight
            ),
          })
        }}
        onLostPointerCapture={(event) => {
          if (drag.current?.id === event.pointerId) drag.current = null
        }}
      >
        {Array.from({ length: columns * rows }, (_, index) => {
          const col = index % columns
          const row = Math.floor(index / columns)
          // Move panel centers inward and alternate depth slopes so adjacent
          // edges meet even when both folds are active.
          const dx = (col - (columns - 1) / 2) * (width - 1) * 100
          const dy = (row - (rows - 1) / 2) * (height - 1) * 100
          const slopeX = (col % 2 ? 1 : -1) * Math.sin(x)
          const slopeY = (row % 2 ? 1 : -1) * Math.sin(y)
          const shade = 0.24 * (Math.sin(x) + Math.sin(y) + slopeX + slopeY)

          return (
            <div
              key={index}
              className="pointer-events-none"
              style={{
                backgroundImage: 'url("/ucla-zine.jpg")',
                backgroundSize: "400% 200%",
                backgroundPosition: `${(col / (columns - 1)) * 100}% ${row * 100}%`,
                boxShadow: `inset 0 0 0 100vmax rgb(0 0 0 / ${shade})`,
                transform: `translate(${dx}%, ${dy}%) matrix3d(
                  ${width}, 0, ${slopeX}, 0,
                  0, ${height}, ${slopeY}, 0,
                  0, 0, 1, 0,
                  0, 0, 0, 1)`,
              }}
            />
          )
        })}
      </div>
    </div>
  )
}