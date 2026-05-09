import { toFile } from "openai/uploads";
import { getOpenAIClient } from "@/lib/openai/client";

export async function transcribeAudio(input: {
  audio: Buffer;
  mimeType: string;
  filename?: string;
}) {
  const openai = getOpenAIClient();
  const file = await toFile(
    input.audio,
    input.filename ?? "whatsapp-audio.ogg",
    {
      type: input.mimeType
    }
  );

  const transcription = await openai.audio.transcriptions.create({
    model: "gpt-4o-mini-transcribe",
    file
  });

  return transcription.text;
}

export async function synthesizeSpeech(text: string) {
  const openai = getOpenAIClient();
  const speech = await openai.audio.speech.create({
    model: "gpt-4o-mini-tts",
    voice: "alloy",
    input: text,
    response_format: "opus"
  });

  const arrayBuffer = await speech.arrayBuffer();
  return {
    audio: Buffer.from(arrayBuffer),
    mimeType: "audio/ogg; codecs=opus"
  };
}
