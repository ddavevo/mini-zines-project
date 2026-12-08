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
    <div className="flex min-h-svh p-6">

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

      <section className="flex flex-col gap-4 mt-auto mb-auto">
        <Button className="rounded-sm" variant="outline" size="lg">
          <ChevronUp />
        </Button>

        <div className="flex flex-col justify-center items-center gap-4 overflow-hidden">
            <div className="bg-red-400" style={{ width:"2rem", height:"4rem" }}></div>
            <div className="bg-blue-400" style={{ width:"2rem", height:"4rem" }}></div>
            <div className="bg-cyan-400" style={{ width:"2rem", height:"4rem" }}></div>
            <div className="bg-green-400" style={{ width:"2rem", height:"4rem" }}></div>
        </div>

        <Button className="rounded-sm" variant="outline" size="lg">
          <ChevronDown />
        </Button>
      </section>

      <div className="flex gap-[clamp(2rem,10%,8rem)] max-md:flex-col m-auto">

        <img className="w-lg max-w-full h-auto aspect-[644/498]"
          src="../../public/ucla-zine.jpg" 
          alt="Image of a zine unfolded." />
        
        <section className="flex flex-col gap-4 m-auto max-w-xs">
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
  )
}

/*
<img className="w-xl h-auto"
          src="../../public/ucla-zine.jpg" 
          alt="Image of a zine unfolded." />
*/