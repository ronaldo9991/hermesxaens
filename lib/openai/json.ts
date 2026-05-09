import { z } from "zod";
import { getOpenAIClient } from "@/lib/openai/client";
import { logger } from "@/lib/logger";

export async function generateJson<T>({
  system,
  user,
  schema,
  fallback
}: {
  system: string;
  user: string;
  schema: z.ZodSchema<T>;
  fallback: T;
}) {
  try {
    const openai = getOpenAIClient();
    const response = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      temperature: 0.1,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `${system}\nReturn only valid JSON.`
        },
        {
          role: "user",
          content: user
        }
      ]
    });

    const content = response.choices[0]?.message.content ?? "{}";
    return schema.parse(JSON.parse(content));
  } catch (error) {
    logger.warn("OpenAI JSON generation failed, using fallback", {
      error: error instanceof Error ? error.message : error
    });
    return fallback;
  }
}
