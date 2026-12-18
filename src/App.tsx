import { Routes, Route } from "react-router";
import { HomePage } from "@/pages/HomePage";
import { lazy, Suspense } from "react";
import { Agentation } from "agentation";

const TestPage = lazy(async () => ({
  default: (await import("@/pages/TestPage")).TestPage,
}))

export function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/test"
          element={
            <Suspense fallback={<p>Loading reader…</p>}>
              <TestPage />
            </Suspense>
          }
        />

      </Routes>
      {import.meta.env.DEV && <Agentation endpoint="http://localhost:4747" />}
    </>
  )
}

export default App

/*
const CSSTestPage = lazy(async () => ({
  default: (await import("@/pages/CSSTestPage")).CSSTestPage,
}))

<Route path="/test/css"
  element={
    <Suspense fallback={<p>Loading reader…</p>}>
      <CSSTestPage />
    </Suspense>
  }
/>
*/
