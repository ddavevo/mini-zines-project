export function handleScroll(
  container: HTMLDivElement | null,
  direction: 'prev' | 'next',
) {
  if (!container) return;

  const items = Array.from(container.querySelectorAll('img'));
  if (items.length === 0) return;

  const containerRect = container.getBoundingClientRect();
  const containerCenter = containerRect.top + container.clientHeight / 2;
  const currentIndex = items.reduce((closestIndex, item, index) => {
    const closestItem = items[closestIndex];
    const itemDistance = Math.abs(
      item.getBoundingClientRect().top + item.getBoundingClientRect().height / 2 - containerCenter,
    );
    const closestDistance = Math.abs(
      closestItem.getBoundingClientRect().top +
        closestItem.getBoundingClientRect().height / 2 -
        containerCenter,
    );

    return itemDistance < closestDistance ? index : closestIndex;
  }, 0);

  const targetIndex = currentIndex + (direction === 'next' ? 1 : -1);
  const target = items[targetIndex];
  if (!target) return;

  const targetRect = target.getBoundingClientRect();
  const targetCenter = targetRect.top - containerRect.top + container.scrollTop + targetRect.height / 2;

  container.scrollTo({
    top: targetCenter - container.clientHeight / 2,
    behavior: 'smooth',
  });
}