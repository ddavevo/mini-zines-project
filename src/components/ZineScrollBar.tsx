import { useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { handleScroll } from "@/utils/handleScroll.ts"

import { ChevronUp, ChevronDown } from "lucide-react"

export function ZineScrollBar({
  responsive = false,
}: { responsive?: boolean } = {}) {
  function populateScrollBar() {
    const scrollBarContents = [
      { id: 1, tooltipContent: "Test1" },
      { id: 2, tooltipContent: "Test2" },
      { id: 3, tooltipContent: "Test3" },
      { id: 4, tooltipContent: "Test4" },
      { id: 5, tooltipContent: "Test5" },
      { id: 6, tooltipContent: "Test6" },
      { id: 7, tooltipContent: "Test7" },
      { id: 8, tooltipContent: "Test8" },
    ]

    return scrollBarContents.map((item) => {
      return (
        // Offset the space left by scaling the 363:561 preview from 3rem to 2rem.
        <div
          key={item.id}
          className="-mx-2 -my-[calc(0.5rem*561/363)] w-12 shrink-0 snap-center transition-[margin] duration-200 ease-in-out group-hover:m-0"
        >
          <Tooltip>
            <TooltipTrigger
              render={
                <img
                  alt={`Page ${item.id}`}
                  className="aspect-[363/561] w-full scale-[0.666667] transition-transform duration-200 ease-in-out group-hover:scale-100"
                  src={`/individual/${item.id}-page.jpg`}
                  data-testid={`id-${item.id}`}
                />
              }
            />
            <TooltipContent>{item.tooltipContent}</TooltipContent>
          </Tooltip>
        </div>
      )
    })
  }

  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section
      aria-label="Page previews"
      className={`group flex w-full items-center gap-4 ${responsive ? "max-lg:justify-center lg:flex-col" : "flex-col"}`}
    >
      <Button
        aria-label="Previous preview"
        className="shrink-0 rounded-sm"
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
        <div className="flex shrink-0 [flex-direction:inherit] items-center gap-4">
          {populateScrollBar()}
        </div>
      </div>
      <Button
        aria-label="Next preview"
        className="shrink-0 rounded-sm"
        variant="outline"
        size="lg"
        onClick={() => handleScroll(containerRef.current, "next")}
      >
        <ChevronDown className={responsive ? "max-lg:-rotate-90" : undefined} />
      </Button>
    </section>
  )
}
