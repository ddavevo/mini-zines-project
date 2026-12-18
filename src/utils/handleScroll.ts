export function handleScroll(
  container: HTMLDivElement | null,
  direction: "prev" | "next"
) {
  if (!container) return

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
  const delta = offsets[current + (direction === "next" ? 1 : -1)]
  if (delta === undefined) return

  container.scrollBy({
    [horizontal ? "left" : "top"]: delta,
    behavior: "smooth",
  })
}
