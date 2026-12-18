import { Routes, Route } from "react-router"
import { HomePage } from "@/pages/HomePage"
import { lazy, Suspense } from "react"

const TestPage = lazy(async () => ({
  default: (await import("@/pages/TestPage")).TestPage,
}))

const CSSTestPage = lazy(async () => ({
  default: (await import("@/pages/CSSTestPage")).CSSTestPage,
}))

export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/test"
        element={
          <Suspense fallback={<p>Loading reader…</p>}>
            <TestPage />
          </Suspense>
        }
      />
      <Route
        path="/test/css"
        element={
          <Suspense fallback={<p>Loading reader…</p>}>
            <CSSTestPage />
          </Suspense>
        }
      />
    </Routes>
  )
}

export default App
