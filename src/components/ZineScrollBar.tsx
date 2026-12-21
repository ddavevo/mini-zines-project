import { zinesData } from "@/data/zines-data.ts"
import { useLayoutEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { getPreviewLayout, handleScroll } from "@/utils/handleScroll.ts"
import { ChevronUp, ChevronDown } from "lucide-react"

export function ZineScrollBar({ responsive = false, onSelect,}: 
  { responsive?: boolean; onSelect?:
  (index: number) => void } = {}) {

  const [currentIndex, setCurrentIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const previousRef = useRef<HTMLButtonElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  
  function populateScrollBar() {
    return zinesData.map((zine, index) => {
      return (
        // Offset the space left by scaling the 363:561 preview from 3rem to 2rem.
        <div
          key={zine.id}
          className="-my-[calc(0.5rem*561/363)]
          -mx-2 w-12 shrink-0 snap-center 
          transition-[margin] duration-200 ease-in-out group-hover:m-0">
          <Tooltip>
            <TooltipTrigger
              render={
                <button
                  type="button"
                  className="block w-full cursor-pointer"
                  onClick={() => handleScroll(containerRef.current, index)}
                >
                  <img
                    className="aspect-[363/561] w-full scale-[0.666667] transition-transform duration-200 ease-in-out group-hover:scale-100"

                    src={`/individual/${zine.id}-page.jpg`}
                    alt={zine.name}
                  />
                </button>
              }
            />
            <TooltipContent>{zine.name}</TooltipContent>
          </Tooltip>
        </div>
      )
    })
  }

  useLayoutEffect(() => {
    const strip = containerRef.current
    const previous = previousRef.current
    const next = nextRef.current

    if (!strip || !previous || !next) return

    const images = strip.querySelectorAll("img")
    let pinned: EventTarget | null = null

    const updateStrip = () => {
      const layout = getPreviewLayout(strip)
      if (!layout) return

      const { horizontal, current } = layout
      setCurrentIndex(current)
      onSelect?.(current)

      if (images.length < 2) return

      const axis = horizontal ? "x" : "y"
      const size = horizontal ? "width" : "height"
      const translate = horizontal ? "translateX" : "translateY"

      const bounds = strip.getBoundingClientRect()
      const middle = bounds[axis] + bounds[size] / 2
      const first = images[0].getBoundingClientRect()
      const last = images[images.length - 1].getBoundingClientRect()

      const step = images[1].getBoundingClientRect()[axis] - first[axis]
      if (step <= 0) return

      // Close the empty space at a cover, tapering to zero at the next page.
      const inset = (cover: DOMRect) => {
        const distance = Math.abs(cover[axis] + cover[size] / 2 - middle)
        const progress = Math.max(0, 1 - distance / step)
        return Math.max(0, (bounds[size] - cover[size]) / 2) * progress
      }
      
      if (pinned !== previous) {
        previous.style.transform = `${translate}(${inset(first)}px)`
      }
      if (pinned !== next) {
        next.style.transform = `${translate}(${-inset(last)}px)`
      }
    }

    // Keep the target under the cursor through repeated clicks.
    const pin = (event: PointerEvent) => {
      if (event.pointerType === "mouse") pinned = event.currentTarget
    }
    const release = () => {
      pinned = null
      updateStrip()
    }

    const controller = new AbortController()
    const options = { signal: controller.signal }
    for (const button of [previous, next]) {
      button.addEventListener("pointerdown", pin, options)
      button.addEventListener("pointerleave", release, options)
      button.addEventListener("pointercancel", release, options)
    }
    strip.addEventListener("scroll", updateStrip, options)
    const observer = new ResizeObserver(updateStrip)
    observer.observe(strip)
    updateStrip()
    return () => {
      observer.disconnect()
      controller.abort()
    }
  }, [onSelect])

  return (
    <section
      aria-label="Zine previews"
      className={`group flex w-full items-center gap-4 ${responsive ? "max-lg:justify-center lg:flex-col" : "flex-col"}`}
    >
      <Button
        ref={previousRef}
        aria-label="Previous preview"
        disabled={currentIndex === 0}
        className="z-10 shrink-0 rounded-sm transition-colors"
        variant="outline"
        size="lg"
        onClick={() => handleScroll(containerRef.current, "prev")}
      >
        <ChevronUp className={responsive ? "max-lg:-rotate-90" : undefined} />
      </Button>

      <div
        ref={containerRef}
        className={`flex snap-mandatory scrollbar-none transition-[width,height] duration-300 ${
          responsive
            ? "max-lg:h-20 max-lg:w-32 max-lg:min-w-0 max-lg:snap-x max-lg:overflow-x-auto max-lg:mask-x-from-50% max-lg:group-hover:w-48 lg:h-32 lg:w-12 lg:snap-y lg:flex-col lg:overflow-y-auto lg:mask-y-from-50% lg:group-hover:h-48 [@media(hover:none)]:max-lg:flex-1"
            : "h-32 w-12 snap-y flex-col overflow-y-auto mask-y-from-50% group-hover:h-48"
        }`}
      >
        <div className="flex size-full shrink-0 [flex-direction:inherit] items-center gap-4">
          <div aria-hidden="true" className="shrink-0 basis-1/2 self-stretch" />
          {populateScrollBar()}
          <div aria-hidden="true" className="shrink-0 basis-1/2 self-stretch" />
        </div>
      </div>
      
      <Button
        ref={nextRef}
        aria-label="Next preview"
        disabled={currentIndex >= zinesData.length - 1}
        className="z-10 shrink-0 rounded-sm transition-colors"
        variant="outline"
        size="lg"
        onClick={() => handleScroll(containerRef.current, "next")}
      >
        <ChevronDown className={responsive ? "max-lg:-rotate-90" : undefined} />
      </Button>
    </section>
  )
}
