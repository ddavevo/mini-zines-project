import { Routes, Route } from "react-router";
import { lazy, Suspense } from "react";
import { Agentation } from "agentation";

const HomePage = lazy(async () => ({
  default: (await import("@/pages/HomePage")).HomePage,
}))

export function App() {
  return (
    <>
      <Routes>
        <Route path="/"
          element={
            <Suspense
              fallback={
                <p className="grid min-h-dvh place-items-center text-center motion-safe:animate-pulse">
                  Loading reader…
                </p>
              }
            >
              <HomePage />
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
