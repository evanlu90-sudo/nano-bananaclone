import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const showcaseItems = [
  {
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with optimized neural engine",
    image: "/majestic-mountain-sunset.png",
  },
  {
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds",
    image: "/beautiful-zen-garden-with-cherry-blossoms.jpg",
  },
  {
    title: "Real-time Beach Synthesis",
    description: "Photorealistic results at lightning speed",
    image: "/tropical-beach-paradise-with-palm-trees.jpg",
  },
  {
    title: "Rapid Aurora Generation",
    description: "Advanced effects processed instantly",
    image: "/northern-lights-aurora-over-snowy-landscape.jpg",
  },
]

export function ShowcaseSection() {
  return (
    <section id="showcase" className="border-b border-border/40 bg-muted/30 py-20">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center">
          <Badge variant="secondary" className="mb-4 border border-primary/20 bg-primary/10">
            <span className="mr-1">⚡</span>
            Lightning-Fast AI Creations
          </Badge>
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-5xl">See What Nano Banana Creates</h2>
          <p className="text-pretty text-lg text-muted-foreground">Professional results generated in milliseconds</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {showcaseItems.map((item, index) => (
            <Card key={index} className="overflow-hidden transition-shadow hover:shadow-xl">
              <div className="relative aspect-video overflow-hidden bg-muted">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
                <Badge className="absolute right-3 top-3 bg-primary/90 text-primary-foreground">
                  <span className="mr-1">🍌</span>
                  Nano Banana
                </Badge>
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="mb-4 text-lg font-medium">Experience the power yourself</p>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
            <Link href="#editor">Try Nano Banana Generator</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
