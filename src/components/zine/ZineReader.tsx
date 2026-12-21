import { clamp } from "@/utils/fold"
import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const views = [
  "Front cover",
  "Pages 1–2",
  "Pages 3–4",
  "Pages 5–6",
  "Back cover",
]

type ReaderProps = {
  children: (position: number) => React.ReactNode
  foldSpeed?: number
  sensitivity?: number
  turnDuration?: number
}
export function ZineReader({
  children,
  foldSpeed = 1,
  sensitivity = 1,
  turnDuration = 530,
}: ReaderProps) {
  const [position, setPosition] = useState(0)
  const [target, setTarget] = useState(0)
  const frame = useRef(0)
  const drag = useRef<{
    id: number
    x: number
    start: number
    width: number
  } | null>(null)

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function moveTo(next: number) {
    cancelAnimationFrame(frame.current)
    setTarget(next)
    let start: number | undefined
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? 0
      : Math.min(
          2600 / foldSpeed,
          Math.abs(next - position) *
            (Math.min(next, position) < 3 ? 690 / foldSpeed : turnDuration)
        )
    if (!duration) return setPosition(next)
    function tick(now: number) {
      start ??= now
      const t = clamp((now - start) / duration)
      setPosition(
        t === 1 ? next : position + (next - position) * t * t * (3 - 2 * t)
      )
      if (t < 1) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }

  const busy = position !== target
  const reading = target >= 3
  const button =
    "rounded-full border border-current/20 p-2 hover:bg-current/5 disabled:opacity-30"

  return (
    <section className="flex w-full min-w-0 flex-1 flex-col items-center gap-5">
      <div
        role="img"
        aria-label={
          reading
            ? `UCLA nighttour, ${views[target - 3]}`
            : "UCLA nighttour unfolded sheet"
        }
        className="relative max-lg:my-auto aspect-[22/17] w-full max-w-[min(850px,max(240px,calc(129dvh_-_320px)))] cursor-grab touch-pan-y select-none active:cursor-grabbing"

        onPointerDown={(e) => {
          if (busy || drag.current || e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          drag.current = {
            id: e.pointerId,
            x: e.clientX,
            start: position,
            width: e.currentTarget.clientWidth,
          }
        }}
        onPointerMove={(e) => {
          const d = drag.current
          if (!d || d.id !== e.pointerId) return
          const delta = ((d.x - e.clientX) * sensitivity) / d.width
          setPosition(
            d.start === 0
              ? clamp(Math.abs(delta) * 2) * 3
              : Math.max(
                  3,
                  Math.min(7, d.start + Math.max(-1, Math.min(1, delta * 2)))
                )
          )
        }}
        onPointerUp={(e) => {
          const d = drag.current
          if (!d || d.id !== e.pointerId) return
          drag.current = null
          const delta = d.x - e.clientX
          if (d.start === 0)
            moveTo(Math.abs(delta) * sensitivity > d.width * 0.12 ? 3 : 0)
          else {
            const forward =
              Math.abs(delta) < 5
                ? e.clientX >
                  e.currentTarget.getBoundingClientRect().left + d.width / 2
                : delta > 0
            moveTo(Math.max(3, Math.min(7, d.start + (forward ? 1 : -1))))
          }
        }}
        onLostPointerCapture={(e) => {
          if (drag.current?.id === e.pointerId) {
            drag.current = null
            moveTo(target)
          }
        }}
      >
        {children(position)}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {reading && (
          <div className="flex items-center gap-2">
            <button
              className={button}
              aria-label="Previous spread"
              disabled={busy || target === 3}
              onClick={() => moveTo(target - 1)}
            >
              <ChevronLeft size={18} />
            </button>
            <span aria-live="polite" className="w-24 text-center text-sm">
              {views[target - 3]}
            </span>
            <button
              className={button}
              aria-label="Next spread"
              disabled={busy || target === 7}
              onClick={() => moveTo(target + 1)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
        <button
          className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background disabled:opacity-60"
          disabled={busy}
          onClick={() => moveTo(reading ? 0 : 3)}
        >
          {reading ? "Unfold" : "Fold & read"}
        </button>
      </div>
      <p className="text-sm text-muted-foreground">
        {reading
          ? "Drag or tap either side to turn a page."
          : "Drag sideways to fold the sheet."}
      </p>
    </section>
  )
}
