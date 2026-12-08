import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Badge } from "@/components/ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { UndoDot, GalleryVerticalEnd, ChevronUp, ChevronDown } from 'lucide-react'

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

        <section className="flex flex-col gap-4 my-auto max-md:collapse max-md:w-0 min-md:pr-6 max-md:pr-0">
            <Button className="rounded-sm" variant="outline" size="lg">
              <ChevronUp />
            </Button>

            <div className="flex flex-col items-center w-full h-[10rem] gap-4 overflow-hidden">
                <div className="bg-red-400 w-[30px] h-[100px]"></div>
                <div className="bg-blue-400 w-[30px] h-[100px]"></div>
                <div className="bg-red-400 w-[30px] h-[100px]"></div>
                <div className="bg-red-400 w-[30px] h-[100px]"></div>
            </div>

            <Button className="rounded-sm" variant="outline" size="lg">
              <ChevronDown />
            </Button>
          </section>

        <div className="flex max-md:flex-col gap-[clamp(2rem,5%,8rem)] items-center">

          <img className="max-w-lg w-full aspect-[644/498] shrink"
            src="../../public/ucla-zine.jpg" 
            alt="Image of a zine unfolded." />
          
          <section className="flex flex-col gap-4 w-xs">
            <h1 className="font-semibold text-balance max-md:text-center">
              The time I visited my friend at UCLA at night
            </h1>

            <div className="flex flex-col gap-2 w-fit max-md:mx-auto text-muted-foreground">
              <div>
                <Button variant="secondary" className="text-xs font-mono text-muted-foreground" style={{ margin: "0 0.5rem 0 0" }} >
                  Click/Enter
                </Button>
                <span>
                  to open the zine
                </span>
              </div>

              <div>
                <Button variant="secondary" className="text-xs font-mono text-muted-foreground" style={{ margin: "0 0.5rem 0 0" }} >
                  Esc
                </Button>
                <span>
                  to make edits
                </span>
              </div>
            </div>
          </section>
        </div>

      </div>
    </div>
  )
}