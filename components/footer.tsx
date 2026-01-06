export function Footer() {
  return (
    <footer className="border-t border-border/40 py-12">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-2xl">🍌</span>
              <span className="text-xl font-bold">Nano Banana</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Transform any image with simple text prompts. The most advanced AI image editor for creators.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Product</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#features" className="transition-colors hover:text-foreground">
                  Features
                </a>
              </li>
              <li>
                <a href="#showcase" className="transition-colors hover:text-foreground">
                  Showcase
                </a>
              </li>
              <li>
                <a href="#editor" className="transition-colors hover:text-foreground">
                  Try Editor
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#testimonials" className="transition-colors hover:text-foreground">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-foreground">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-foreground">
                  Documentation
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 Nano Banana. Transform images with AI-powered editing.</p>
        </div>
      </div>
    </footer>
  )
}
