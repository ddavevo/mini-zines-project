import { Button } from "@/components/ui/button"
import { ChevronUp, ChevronDown } from 'lucide-react'

export function ZineScrollBar() {
  return (
    <section className="group flex flex-col gap-4 h-[12rem] hover:h-[20rem] transition-all duration-300 ease-in-out">
      <Button className="rounded-sm" variant="outline" size="lg">
        <ChevronUp />
      </Button>

      <div className="flex flex-col items-center w-full gap-4 overflow-hidden">
        <div className="bg-red-400 w-[calc(100%-1rem)] group-hover:w-[calc(100%)] h-[60px] shrink-0"></div>
        <div className="bg-blue-400 w-[calc(100%-1rem)] group-hover:w-[calc(100%)] h-[20px] shrink-0"></div>
        <div className="bg-purple-400 w-[calc(100%-1rem)] group-hover:w-[calc(100%)] h-[80px] shrink-0"></div>
      </div>

      <Button className="rounded-sm" variant="outline" size="lg">
        <ChevronDown />
      </Button>
    </section>
  );
}