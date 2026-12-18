import { foldPose, panels } from "@/utils/fold"
export function CssZine({ position }: { position: number }) {
  const { crease, pinch, stack, zoom, center, tilt, panelPose } =
    foldPose(position)
  return (
    <div
      className="absolute top-1/2 left-1/2 h-1/2 w-1/4 transform-3d"
      style={{
        transformOrigin: "0 0",
        transform: `scale(${1 + zoom}) rotateX(${tilt}deg) translate(${center}%, ${-50 * crease}%)`,
      }}
    >
      {panels.map((panel, page) => {
        const { top, col, angle, bend, offset, layer } = panelPose(page)
        const depth = layer * 0.6
        const transform = `
          translateZ(${depth}px)
          rotateY(${angle}deg)
          translateX(${offset * 100}%)
          rotateY(${90 * pinch * bend}deg)
          translateX(${col % 2 ? 0 : -100}%)
          rotateX(${top ? 180 * crease : 0}deg)
          translateY(${top ? -100 : 0}%)
        `
        const shade =
          Math.abs(Math.sin(((angle + 90 * pinch * bend) * Math.PI) / 180)) *
          0.22
        return (
          <div
            key={panel}
            className="absolute inset-0 origin-top-left transform-3d"
            style={{ transform }}
          >
            {crease < 1 && top && (
              <div
                className="absolute inset-0 bg-stone-100 backface-hidden"
                style={{ transform: "rotateY(180deg)" }}
              />
            )}
            <div
              className="absolute inset-0 backface-hidden"
              style={{
                backgroundImage: 'url("/ucla-zine.jpg")',
                backgroundSize: "400% 200%",
                backgroundPosition: `${(col * 100) / 3}% ${top ? 0 : 100}%`,
                boxShadow: `inset 0 0 0 100vmax rgb(0 0 0 / ${shade}), 0 1px 3px #0002`,
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  opacity: stack,
                  background: `linear-gradient(to ${(page % 2 === 0) !== top ? "right" : "left"}, #0004, transparent 9%, #fff1 27%, transparent 60%)`,
                }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
