import { ZineReader } from "@/components/zine/ZineReader"
import { CssZine } from "@/components/zine/CssZine"
export function CSSTestPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-6">
      <ZineReader>
        {(position) => (
          <div className="absolute inset-0" style={{ perspective: "1800px" }}>
            <CssZine position={position} />
          </div>
        )}
      </ZineReader>
    </main>
  )
}
