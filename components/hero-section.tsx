import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border/40 bg-background py-20 md:py-32">
      {/* Decorative banana elements */}
      <div className="absolute right-10 top-10 text-6xl opacity-10 md:text-8xl">🍌</div>
      <div className="absolute bottom-20 left-10 rotate-45 text-5xl opacity-10 md:text-7xl">🍌</div>

      <div className="container relative mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center text-center">
          <Badge variant="secondary" className="mb-6 border border-primary/20 bg-primary/10 text-sm">
            <span className="mr-1">🎉</span>
            The AI model that outperforms competitors
          </Badge>

          <h1 className="mb-6 max-w-4xl text-balance text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Transform Images with Simple Text Prompts
          </h1>

          <p className="mb-10 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            {
              "Nano Banana's advanced AI delivers consistent character editing and scene preservation. Experience the future of AI image editing."
            }
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
              <Link href="#editor">Start Editing</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#showcase">View Examples</Link>
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="text-primary">✓</span>
              <span>One-shot editing</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-primary">✓</span>
              <span>Multi-image support</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-primary">✓</span>
              <span>Natural language</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
