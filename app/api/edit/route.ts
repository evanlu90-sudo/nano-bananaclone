export const runtime = "nodejs"
import OpenAI from "openai"

type OpenRouterImagePart = {
  type: "image_url"
  image_url: { url: string }
}

type OpenRouterAssistantMessage = {
  content?: string | unknown
  images?: OpenRouterImagePart[]
}

function pickEnv(name: string) {
  const value = process.env[name]
  return value && value.trim() ? value.trim() : null
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const imageFile = formData.get("image")
    const prompt = (formData.get("prompt") ?? "").toString().trim()
    const apiKey = pickEnv("OPENROUTER_API_KEY")

    if (!(imageFile instanceof File)) {
      return Response.json({ error: "Missing image file (field: image)." }, { status: 400 })
    }
    if (!imageFile.type.startsWith("image/")) {
      return Response.json({ error: "Unsupported file type (expected an image)." }, { status: 415 })
    }
    if (!prompt) {
      return Response.json({ error: "Missing prompt (field: prompt)." }, { status: 400 })
    }
    if (!apiKey) {
      return Response.json(
        { error: "Server missing OPENROUTER_API_KEY. Add it to .env.local and restart dev server." },
        { status: 500 },
      )
    }

    const inputBuffer = Buffer.from(await imageFile.arrayBuffer())
    const maxBytes = 10 * 1024 * 1024
    if (inputBuffer.length > maxBytes) {
      return Response.json({ error: "Image too large (max 10MB)." }, { status: 413 })
    }

    const dataUrl = `data:${imageFile.type};base64,${inputBuffer.toString("base64")}`

    const siteUrl = pickEnv("OPENROUTER_SITE_URL")
    const siteName = pickEnv("OPENROUTER_SITE_NAME")

    const openai = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey,
      defaultHeaders: {
        ...(siteUrl ? { "HTTP-Referer": siteUrl } : {}),
        ...(siteName ? { "X-Title": siteName } : {}),
      },
    })

    const completion = (await openai.chat.completions.create({
      model: "google/gemini-2.5-flash-image",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            { type: "image_url", image_url: { url: dataUrl } },
          ],
        },
      ],
      // OpenRouter-specific: request image output.
      modalities: ["image", "text"],
      stream: false,
    } as any)) as unknown as {
      choices?: Array<{ message?: OpenRouterAssistantMessage }>
    }

    const message = completion.choices?.[0]?.message
    const images = message?.images?.map((p) => p.image_url.url).filter(Boolean) ?? []

    if (!images.length) {
      return Response.json(
        {
          error:
            "Model did not return an image. Try a more explicit prompt (e.g., “Edit this image: … Return only the edited image.”).",
        },
        { status: 502 },
      )
    }

    return Response.json({ images })
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    )
  }
}
