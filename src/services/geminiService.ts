import OpenAI from "openai";

let _openai: OpenAI | null = null;
function getClient() {
  if (!_openai) {
    _openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return _openai;
}

export async function generateCarImage(prompt: string): Promise<Buffer> {
  const response = await getClient().images.generate({
    model: "gpt-image-1",
    prompt: `Top-down 2D sprite of a racing car on a completely transparent background with NO background color, NO ground, NO shadows beneath the car. Only the car itself, nothing else. Style: clean pixel art, suitable for a multiplayer racing game. ${prompt}`,
    n: 1,
    size: "1024x1024",
    quality: "medium",
  });

  const b64 = response.data?.[0]?.b64_json;
  if (!b64) {
    throw new Error("No image data returned from OpenAI");
  }

  return Buffer.from(b64, "base64");
}
