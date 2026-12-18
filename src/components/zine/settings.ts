import { folder, useControls, useCreateStore } from "leva"

export function usePaperControls(store: ReturnType<typeof useCreateStore>) {
  return useControls(
    {
      Lighting: folder({
        ambient: { value: 1.55, min: 0, max: 5 },
        intensity: { value: 2.25, min: 0, max: 7 },
        color: "#fff8ed",
        lightX: { value: 0, min: -8, max: 8 },
        lightY: { value: 0, min: -8, max: 8 },
        lightZ: { value: 0, min: 1, max: 12 },
        shadow: { value: 0, min: 0, max: 1 },
        softness: { value: 1, min: 1, max: 12 },
      }),

      Paper: folder({
        roughness: { value: 1, min: 0.05, max: 1 },
        thickness: { value: 1, min: 0.002, max: 0.025, step: 0.001 },
        curvature: { value: 1.5, min: 0, max: 1.5 },
        stiffness: { value: 0.3, min: 0, max: 1 },
        creaseSharpness: { value: 0.65, min: 0, max: 1 },
      }),

      Interaction: folder(
        {
          foldSpeed: { value: 1, min: 0.25, max: 3 },
          sensitivity: { value: 1, min: 0.25, max: 3 },
          turnDuration: {
            value: 530,
            min: 100,
            max: 2000,
            step: 10,
            label: "Turn (ms)",
          },
        },
        { collapsed: true }
      ),
    },
    { store }
  )
}
