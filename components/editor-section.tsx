"use client"

import type React from "react"

import { useEffect, useMemo, useRef, useState } from "react"
import { toast } from "sonner"
import { ImageIcon, Sparkles, Upload } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"

export function EditorSection() {
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null)
  const [prompt, setPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [outputs, setOutputs] = useState<string[]>([])

  const canGenerate = useMemo(() => {
    return Boolean(selectedFile && prompt.trim() && !isGenerating)
  }, [isGenerating, prompt, selectedFile])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const maxBytes = 10 * 1024 * 1024
    if (file.size > maxBytes) {
      toast.error("Image too large (max 10MB).")
      e.target.value = ""
      return
    }

    setSelectedFile(file)
    setOutputs([])
  }

  useEffect(() => {
    if (!selectedFile) {
      setSelectedImageUrl(null)
      return
    }
    const url = URL.createObjectURL(selectedFile)
    setSelectedImageUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [selectedFile])

  const handleGenerate = async () => {
    if (!selectedFile || !prompt.trim() || isGenerating) return

    setIsGenerating(true)
    try {
      const formData = new FormData()
      formData.append("image", selectedFile)
      formData.append("prompt", prompt.trim())

      const res = await fetch("/api/edit", { method: "POST", body: formData })
      const data = (await res.json()) as { images?: string[]; error?: string }

      if (!res.ok) throw new Error(data.error || "Generation failed.")
      if (!data.images?.length) throw new Error("No images returned.")

      setOutputs(data.images)
      toast.success("Generated!")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Generation failed.")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <section id="editor" className="border-b border-border/40 bg-muted/30 py-20">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-5xl">Try The AI Editor</h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Experience the power of Nano Banana&apos;s natural language image editing
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <Card className="p-6">
            <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
              <span className="text-2xl">dY?O</span>
              Upload & Edit
            </h3>

            <div className="space-y-6">
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <Label htmlFor="image-upload" className="block text-sm font-medium">
                    Reference Image
                  </Label>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {selectedFile ? "Change Image" : "Add Image"}
                  </Button>
                </div>

                <div className="relative">
                  <input
                    id="image-upload"
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />

                  <div className="overflow-hidden rounded-lg border bg-background">
                    {selectedImageUrl ? (
                      <img src={selectedImageUrl} alt="Uploaded" className="aspect-video w-full object-cover" />
                    ) : (
                      <div className="flex min-h-[200px] flex-col items-center justify-center gap-2 border-2 border-dashed border-border bg-background">
                        <Upload className="h-10 w-10 text-muted-foreground" />
                        <p className="text-sm font-medium">Click “Add Image” to upload</p>
                        <p className="text-xs text-muted-foreground">Max 10MB</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="prompt" className="mb-2 block text-sm font-medium">
                  Main Prompt
                </Label>
                <Textarea
                  id="prompt"
                  placeholder='Describe the edit you want (e.g., "change background to a snowy mountain", "add sunglasses", "make it more cinematic").'
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[120px] resize-none"
                />
              </div>

              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                size="lg"
                disabled={!canGenerate}
                onClick={handleGenerate}
              >
                {isGenerating ? (
                  <>
                    <Spinner className="mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Now
                  </>
                )}
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="mb-4 text-xl font-semibold">Output Gallery</h3>

            {outputs.length ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {outputs.map((src, index) => {
                  const isDataUrl = src.startsWith("data:")
                  return (
                    <div key={index} className="overflow-hidden rounded-lg border bg-background">
                      <div className="relative aspect-video overflow-hidden bg-muted">
                        <img src={src} alt={`Output ${index + 1}`} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex items-center justify-between gap-2 p-3">
                        <p className="text-xs text-muted-foreground">Result {index + 1}</p>
                        <Button size="sm" variant="outline" asChild>
                          {isDataUrl ? (
                            <a href={src} download={`nano-banana-${index + 1}.png`}>
                              Download
                            </a>
                          ) : (
                            <a href={src} target="_blank" rel="noreferrer">
                              Open
                            </a>
                          )}
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="flex min-h-[400px] items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30">
                <div className="text-center">
                  <ImageIcon className="mx-auto mb-3 h-12 w-12 text-muted-foreground" />
                  <p className="text-sm font-medium text-muted-foreground">Ready for instant generation</p>
                  <p className="mt-1 text-xs text-muted-foreground">Your AI-edited image will appear here</p>
                </div>
              </div>
            )}

            <div className="mt-4 rounded-lg bg-primary/10 p-4 text-sm">
              <p className="text-center">
                <span className="font-medium">Tip:</span> Be explicit: “Edit this image: … Return only the edited
                image.”
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

