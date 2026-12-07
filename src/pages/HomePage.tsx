import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Badge } from "@/components/ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { UndoDot, GalleryVerticalEnd } from 'lucide-react'

export function HomePage() {
  return (
    <div className="flex min-h-svh p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="font-medium">Project ready!</h1>
        </div>

      <ButtonGroup>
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

        <div className="flex flex-col gap-1">
          <div className="text-muted-foreground">
            <Badge variant="secondary" className="font-mono text-muted-foreground" style={{ margin: "0 0.5rem 0 0" }} >
              Click
            </Badge>
            <span>or</span>
            <Badge variant="secondary" className="font-mono text-muted-foreground" style={{ margin: "0 0.5rem" }} >
              Enter
            </Badge>
            <span>
              to open the zine
            </span>
          </div>

          <div className="text-muted-foreground">
            <Badge variant="secondary" className="font-mono text-muted-foreground" style={{ margin: "0 0.5rem 0 0" }} >
              Esc
            </Badge>
            <span>
              to make edits
            </span>
          </div>
        </div>

      </div>
    </div>
  )
}