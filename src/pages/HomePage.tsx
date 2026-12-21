import { Suspense, useState } from "react"
import { zinesData } from "@/data/zines-data"
import { ZineScrollBar } from "@/components/ZineScrollBar"
import { ZineReader } from "@/components/zine/ZineReader"
import { usePaperControls } from "@/utils/settings"
import { ThreeZine } from "@/components/zine/ThreeZine"
import { useCreateStore } from "leva"

export function HomePage() {
  const [selected, setSelected] = useState(0)
  const store = useCreateStore()
  const controls = usePaperControls(store)
  
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-5 px-4 py-6">
      <div className="relative flex w-full max-w-[1280px] flex-col items-center gap-6 max-lg:grow lg:px-16">
        
        <div className="w-full max-w-sm lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:w-12 lg:items-center">
          <ZineScrollBar responsive onSelect={setSelected} />
        </div>

        <ZineReader
          foldSpeed={controls.foldSpeed}
          sensitivity={controls.sensitivity}
          turnDuration={controls.turnDuration}>
          
          {(position) => (
            <div className="absolute inset-0">
              <Suspense
                fallback={
                  <div
                    aria-hidden="true"
                    className="absolute inset-[2.38%] rounded-sm bg-linear-to-b from-[var(--background)] to-[var(--muted)] motion-safe:animate-pulse"
                  />
                }
              >
                <ThreeZine
                  image={zinesData[selected].image}
                  position={position}
                  controls={controls}
                />
              </Suspense>
            </div>
          )}
        </ZineReader>

      </div>
    </main>
  )
}

/*

ZINE SETTINGS TOGGLE, add LevaPanel to import with from "leva"

<aside className="w-full max-w-sm shrink-0 lg:w-80">
  <LevaPanel
    store={store}
    fill
    titleBar={{ title: "Zine settings", drag: false, filter: false }}
  />
</aside>
*/
