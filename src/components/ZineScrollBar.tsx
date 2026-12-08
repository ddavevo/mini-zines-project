import { useRef } from 'react';
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { ChevronUp, ChevronDown } from 'lucide-react'

export function ZineScrollBar() {

  function populateScrollBar() {
    const scrollBarContents = [
      { id: 1, tooltipContent: "Test1" }, 
      { id: 2, tooltipContent: "Test2" },
      { id: 3, tooltipContent: "Test3" }, 
      { id: 4, tooltipContent: "Test4" },
      { id: 5, tooltipContent: "Test5" }, 
      { id: 6, tooltipContent: "Test6" },
      { id: 7, tooltipContent: "Test7" }, 
      { id: 8, tooltipContent: "Test8" },
    ];

    return scrollBarContents.map((item) => {
      return (
        <Tooltip>
          <TooltipTrigger render={
              <img className="
                w-[calc(100%-1rem)] max-w-[48px] group-hover:w-[calc(100%)] 
                h-auto shrink-0 snap-center
                transition-all duration-200 ease-in-out
                " 
                src={`/individual/${item.id}-page.jpg`}
                data-testid={`id-${item.id}`}
                />
            } />
          <TooltipContent>
             {item.tooltipContent}
          </TooltipContent>
        </Tooltip>
      );
    })

  }

  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'prev' | 'next') => {
    const container = containerRef.current;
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

  return (
    <section className="group flex flex-col gap-4 
      transition-all duration-300 ease-in-out">
      <Button className="rounded-sm" variant="outline" size="lg" onClick={() => handleScroll('prev')}>
        <ChevronUp />
      </Button>

      <div ref={containerRef} className="relative overflow-y-scroll scrollbar-none
        snap-y snap-mandatory
        h-[8rem] group-hover:h-[12rem] 
        transition-all duration-300 ease-in-out">

        <div className="fixed pointer-events-none
        w-[3.2rem] h-[8rem] group-hover:h-[12rem]
        bg-linear-to-b from-background from-0% via-transparent via-50% to-background
        transition-all duration-300 ease-in-out
        " />

        <div className="flex flex-col items-center w-full gap-4">
          {populateScrollBar()}
        </div>
      </div>

      <Button className="rounded-sm" variant="outline" size="lg" onClick={() => handleScroll('next')}>
        <ChevronDown />
      </Button>
    </section>
  );
}