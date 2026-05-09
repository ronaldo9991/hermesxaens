import { MessageType } from "@prisma/client";
import { NextResponse } from "next/server";
import { processIncomingMessage } from "@/lib/hermes/orchestrator";
import { logger } from "@/lib/logger";
import { transcribeAudio, synthesizeSpeech } from "@/lib/openai/speech";
import {
  downloadMedia,
  sendTextMessage,
  sendVoiceMessage,
  uploadMedia,
  verifyWebhook
} from "@/lib/whatsapp/client";
import { receiveMessage } from "@/lib/whatsapp/parser";
import type { WhatsAppWebhookPayload } from "@/types/whatsapp";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const challenge = verifyWebhook(url.searchParams);

  if (challenge) {
    return new Response(challenge, {
      status: 200
    });
  }

  return new Response("Forbidden", {
    status: 403
  });
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as WhatsAppWebhookPayload;
    const messages = receiveMessage(payload);

    if (messages.length === 0) {
      return NextResponse.json({
        ok: true,
        processed: 0
      });
    }

    const results = [];

    for (const item of messages) {
      try {
        if (item.type === "text" && item.text) {
          const result = await processIncomingMessage({
            channel: "whatsapp",
            customerPhone: item.from,
            customerName: item.name,
            messageType: MessageType.TEXT,
            content: item.text,
            whatsappMessageId: item.id
          });

          await sendTextMessage(item.from, result.replyText);
          results.push({ id: item.id, ok: true, type: item.type });
        }

        if (item.type === "audio" && item.mediaId) {
          const media = await downloadMedia(item.mediaId);
          const transcript = await transcribeAudio({
            audio: media.audio,
            mimeType: item.mimeType ?? media.mimeType
          });

          const result = await processIncomingMessage({
            channel: "whatsapp",
            customerPhone: item.from,
            customerName: item.name,
            messageType: MessageType.VOICE,
            content: "[voice note]",
            transcript,
            whatsappMessageId: item.id,
            mediaId: item.mediaId,
            mimeType: item.mimeType ?? media.mimeType
          });

          const speech = await synthesizeSpeech(result.replyText);
          const mediaId = await uploadMedia(speech);
          await sendVoiceMessage(item.from, mediaId);
          results.push({ id: item.id, ok: true, type: item.type });
        }
      } catch (error) {
        logger.error("WhatsApp message processing failed", {
          id: item.id,
          error: error instanceof Error ? error.message : error
        });
        results.push({ id: item.id, ok: false, type: item.type });
      }
    }

    return NextResponse.json({
      ok: true,
      processed: results.length,
      results
    });
  } catch (error) {
    logger.error("WhatsApp webhook failed", {
      error: error instanceof Error ? error.message : error
    });

    return NextResponse.json(
      {
        ok: false,
        error: "Webhook processing failed"
      },
      {
        status: 500
      }
    );
  }
}
