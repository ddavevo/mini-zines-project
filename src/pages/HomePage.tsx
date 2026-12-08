import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { ZineDisplayToggle } from "@/components/ZineDisplayToggle"
import { ZineScrollBar } from "@/components/ZineScrollBar"
import { ZineDescription } from "@/components/Zine"

export function HomePage() {
  return (
    <div className="flex min-h-svh max-md:justify-center p-6">

      <ZineDisplayToggle />

      <div className="flex">

        <section className="my-auto max-md:collapse max-md:w-0 min-md:pr-6 max-md:pr-0">
            <ZineScrollBar />
        </section>

        <div className="flex max-md:flex-col gap-[clamp(2rem,5%,8rem)] items-center">

          <img className="max-w-lg w-full aspect-[644/498] shrink"
            src="/ucla-zine.jpg" 
            alt="Image of a zine unfolded." />
          
          <ZineDescription 
          title="The time I visited my friend at UCLA at night"
          date="Nov 21, 2026"/>
        </div>

      </div>
    </div>
  )
}