import { useEffect, useRef } from "react";
// @ts-expect-error -- oridomi does not provide TypeScript declarations.
import OriDomi from "oridomi";

export function TestPage() {
  const paperRef = useRef<HTMLDivElement>(null);

  function getRandomArbitrary(min: number, max: number) {
    return Math.random() * (max - min) + min;
  }

  useEffect(() => {
    const element = paperRef.current;
    if (!element || !OriDomi.isSupported) return;

    // OriDomi restores the original markup asynchronously on destroy.
    // Let StrictMode cancel its first mount before OriDomi takes over the DOM.
    let paper: InstanceType<typeof OriDomi> | undefined;
    const frame = requestAnimationFrame(() => {
      paper = new OriDomi(element, {
        vPanels: 4,
        hPanels: 2,
        speed: 1200,
        ripple: 10,
        shadingIntensity: 0.5,
        perspective: 800,
        maxAngle: 40,
        shading: "soft",
      });
      paper.accordion(getRandomArbitrary(1, 100), "left").accordion(getRandomArbitrary(1, 100), "top");
    });

    return () => {
      cancelAnimationFrame(frame);
      paper?.destroy();
    };
  }, []);

  return (
    <div className="flex w-full h-dvh items-center justify-center">
      <div ref={paperRef} className="aspect-[644/498] w-full max-w-lg">
        <img
          className="h-full w-full object-contain"
          src="/ucla-zine.jpg"
          alt="Image of a zine." 
        />
      </div>
    </div>
  );
}
