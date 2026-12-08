import { Button } from "@/components/ui/button"

interface ZineProps {
  title: string;
  date?: string;
}

export function ZineDescription({ title }: ZineProps) {
  return (
    <section className="flex flex-col gap-6 w-xs">
      <h1 className="font-semibold text-balance max-md:text-center">
        {title || "Title failed to load."}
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
  );
}