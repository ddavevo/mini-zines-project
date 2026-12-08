import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { ZineScrollBar } from "@/components/ZineScrollBar"
import { ZineDescription } from "@/components/Zine"

import { UndoDot, GalleryVerticalEnd } from 'lucide-react'

export function HomePage() {
  return (
    <div className="flex min-h-svh max-md:justify-center p-6">

      <ButtonGroup className="absolute right-6 top-6">
        <Tooltip>
          <TooltipTrigger render={
              <Button className="rounded-sm" variant="outline" size="lg">
                <UndoDot className="-rotate-90" />
              </Button>
            } />
          <TooltipContent>
             Rotating display
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={
              <Button className="rounded-sm" variant="outline" size="lg">
                <GalleryVerticalEnd />
              </Button>
            } />
          <TooltipContent>
             Vertical display
          </TooltipContent>
        </Tooltip>
      </ButtonGroup>

      <div className="flex">

        <section className="my-auto max-md:collapse max-md:w-0 min-md:pr-6 max-md:pr-0">
            <ZineScrollBar />
        </section>

        <div className="flex max-md:flex-col gap-[clamp(2rem,5%,8rem)] items-center">

          <img className="max-w-lg w-full aspect-[644/498] shrink"
            src="../../public/ucla-zine.jpg" 
            alt="Image of a zine unfolded." />
          
          <ZineDescription 
          title="The time I visited my friend at UCLA at night"
          date="Nov 21, 2026"/>
        </div>

      </div>
    </div>
  )
}