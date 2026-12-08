// import { useState } from 'react';
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { UndoDot, GalleryVerticalEnd } from 'lucide-react'

export function ZineDisplayToggle() {
  // const [displayMode, setDisplayMode] = useState("");

  return (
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
  );
}