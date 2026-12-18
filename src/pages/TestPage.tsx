import { ZineReader } from "@/components/zine/ZineReader"
import { usePaperControls } from "@/components/zine/settings"
import { ThreeZine } from "@/components/zine/ThreeZine"
import { useCreateStore } from "leva"
export function TestPage() {
  const store = useCreateStore()
  const controls = usePaperControls(store)
  
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-5 px-4 py-6">
      <div className="flex w-full max-w-[1680px] flex-col items-center justify-center gap-6 lg:flex-row">
        <ZineReader
          foldSpeed={controls.foldSpeed}
          sensitivity={controls.sensitivity}
          turnDuration={controls.turnDuration}
        >
          {(position) => (
            <div className="absolute inset-0">
              <ThreeZine position={position} controls={controls} />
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