import { Button } from "@/components/ui/button"
import { ChevronUp, ChevronDown } from 'lucide-react'

export function ZineScrollBar() {

  function populateScrollBar() {
    const scrollBarContents = [1, 2, 3, 4, 5, 6, 7, 8];

    return scrollBarContents.map((num) => {
      return (
        <img className="
          w-[calc(100%-1rem)] max-w-[48px] group-hover:w-[calc(100%)] 
          h-auto shrink-0 snap-center
          transition-all duration-200 ease-in-out
          " 
          src={`../../public/individual/${num}-page.jpg`}
          />
      );
    })

  }

  return (
    <section className="group flex flex-col gap-4 
      transition-all duration-300 ease-in-out">
      <Button className="rounded-sm" variant="outline" size="lg">
        <ChevronUp />
      </Button>

      <div className="relative overflow-y-scroll scrollbar-none
        snap-y snap-mandatory
        h-[8rem] group-hover:h-[12rem] 
        transition-all duration-300 ease-in-out">

        <div className="fixed pointer-events-none
        w-[3.2rem] h-[8rem] group-hover:h-[12rem]
        bg-linear-to-b from-white from-0% via-transparent via-50% to-white
        transition-all duration-300 ease-in-out
        " />

        <div className="flex flex-col items-center w-full gap-4">
          {populateScrollBar()}
        </div>
      </div>

      <Button className="rounded-sm" variant="outline" size="lg">
        <ChevronDown />
      </Button>
    </section>
  );
}