export function getPreviewLayout(container: HTMLDivElement) {
  const items = Array.from(container.querySelectorAll("img"))
  if (!items.length) return

  const horizontal = getComputedStyle(container).flexDirection === "row"
  const center = (element: HTMLElement) => {
    const rect = element.getBoundingClientRect()
    return horizontal ? rect.left + rect.width / 2 : rect.top + rect.height / 2
  }
  const midpoint = center(container)
  const offsets = items.map((item) => center(item) - midpoint)
  const current = offsets.reduce(
    (closest, offset, index) =>
      Math.abs(offset) < Math.abs(offsets[closest]) ? index : closest,
    0
  )
  return { horizontal, offsets, current }
}

export function handleScroll(
  container: HTMLDivElement | null,
  direction: "prev" | "next" | number
) {
  if (!container) return

  const layout = getPreviewLayout(container)
  if (!layout) return
  const { horizontal, offsets, current } = layout
  const target =
    typeof direction === "number"
      ? direction
      : current + (direction === "next" ? 1 : -1)
  const delta = offsets[target]
  if (delta === undefined) return

  container.scrollBy({
    [horizontal ? "left" : "top"]: delta,
    behavior: "smooth",
  })
}
