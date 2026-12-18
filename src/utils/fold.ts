// Sheet indices in reading order. The top row is printed upside down.
export const panels = [7, 3, 2, 1, 0, 4, 5, 6]
export const clamp = (n: number, max = 1) => Math.min(max, Math.max(0, n))

export function foldPose(position: number) {
  // Fold along the long crease, push the ends together to open the slit,
  // then swing the four arms around the spine into a stack.
  const crease = clamp(position)
  const pinch = clamp(position - 1)
  const stack = clamp(position - 2)
  const turn = Math.max(0, position - 3)
  const reach = Math.cos((pinch * Math.PI) / 2)
  const zoom = clamp((position - 1) / 2)
  const center = (clamp(turn) + clamp(turn - 3) - 1) * 50 * stack
  const tilt = Math.sin(Math.PI * clamp(position / 3)) * -29

  return {
    crease,
    pinch,
    stack,
    zoom,
    center,
    tilt,
    panelPose(page: number) {
      const panel = panels[page]
      const leaf = Math.floor(page / 2)
      const top = panel < 4
      const col = panel % 4
      const progress = clamp(turn - leaf)
      const angle = -90 * leaf * stack - 180 * progress
      const side = top ? 1 : -1
      const bend = col === 1 ? side : col === 2 ? -side : 0
      const offset = col < 2 ? -reach : reach
      // Anchor both inner panels at the ends of the slit. Once pinched,
      // those ends coincide and become the book's spine.
      const layer = stack * (1.5 - leaf) * Math.cos(progress * Math.PI)
      return { top, col, progress, angle, bend, offset, layer }
    },
  }
}
