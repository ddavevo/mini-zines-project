import { Button } from "@/components/ui/button"
import { ChevronUp, ChevronDown } from 'lucide-react'

export function ZineScrollBar() {
  return (
    <section className="flex flex-col gap-4">
      <Button className="rounded-sm" variant="outline" size="lg">
        <ChevronUp />
      </Button>

      <div className="flex flex-col items-center w-full h-[10rem] gap-4 overflow-hidden">
        <div className="bg-red-400 w-[30px] h-[60px] shrink-0"></div>
        <div className="bg-blue-400 w-[30px] h-[20px] shrink-0"></div>
        <div className="bg-red-400 w-[30px] h-[80px] shrink-0"></div>
      </div>

      <Button className="rounded-sm" variant="outline" size="lg">
        <ChevronDown />
      </Button>
    </section>
  );
}