import { requireEnv } from "@/lib/env";
import { logger } from "@/lib/logger";

const GRAPH_BASE_URL = "https://graph.facebook.com/v20.0";

function whatsappHeaders(contentType = "application/json") {
  return {
    Authorization: `Bearer ${requireEnv("WHATSAPP_TOKEN")}`,
    ...(contentType ? { "Content-Type": contentType } : {})
  };
}

export function verifyWebhook(searchParams: URLSearchParams) {
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === requireEnv("WHATSAPP_VERIFY_TOKEN")) {
    return challenge;
  }

  return null;
}

export async function sendTextMessage(to: string, text: string) {
  const phoneNumberId = requireEnv("WHATSAPP_PHONE_NUMBER_ID");
  const response = await fetch(`${GRAPH_BASE_URL}/${phoneNumberId}/messages`, {
    method: "POST",
    headers: whatsappHeaders(),
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to,
      type: "text",
      text: {
        preview_url: false,
        body: text
      }
    })
  });

  if (!response.ok) {
    const body = await response.text();
    logger.error("WhatsApp text send failed", { status: response.status, body });
    throw new Error("WhatsApp text send failed");
  }

  return response.json();
}

export async function downloadMedia(mediaId: string) {
  const metadataResponse = await fetch(`${GRAPH_BASE_URL}/${mediaId}`, {
    headers: whatsappHeaders()
  });

  if (!metadataResponse.ok) {
    const body = await metadataResponse.text();
    logger.error("WhatsApp media metadata failed", {
      status: metadataResponse.status,
      body
    });
    throw new Error("WhatsApp media metadata failed");
  }

  const metadata = (await metadataResponse.json()) as {
    url: string;
    mime_type?: string;
  };

  const mediaResponse = await fetch(metadata.url, {
    headers: {
      Authorization: `Bearer ${requireEnv("WHATSAPP_TOKEN")}`
    }
  });

  if (!mediaResponse.ok) {
    const body = await mediaResponse.text();
    logger.error("WhatsApp media download failed", {
      status: mediaResponse.status,
      body
    });
    throw new Error("WhatsApp media download failed");
  }

  return {
    audio: Buffer.from(await mediaResponse.arrayBuffer()),
    mimeType: metadata.mime_type ?? mediaResponse.headers.get("content-type") ?? "audio/ogg"
  };
}

export async function uploadMedia(input: { audio: Buffer; mimeType: string }) {
  const phoneNumberId = requireEnv("WHATSAPP_PHONE_NUMBER_ID");
  const form = new FormData();
  const arrayBuffer = input.audio.buffer.slice(
    input.audio.byteOffset,
    input.audio.byteOffset + input.audio.byteLength
  ) as ArrayBuffer;
  const blob = new Blob([arrayBuffer], { type: input.mimeType });

  form.append("messaging_product", "whatsapp");
  form.append("type", input.mimeType);
  form.append("file", blob, "hermes-reply.ogg");

  const response = await fetch(`${GRAPH_BASE_URL}/${phoneNumberId}/media`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${requireEnv("WHATSAPP_TOKEN")}`
    },
    body: form
  });

  if (!response.ok) {
    const body = await response.text();
    logger.error("WhatsApp media upload failed", { status: response.status, body });
    throw new Error("WhatsApp media upload failed");
  }

  const result = (await response.json()) as { id: string };
  return result.id;
}

export async function sendVoiceMessage(to: string, mediaId: string) {
  const phoneNumberId = requireEnv("WHATSAPP_PHONE_NUMBER_ID");
  const response = await fetch(`${GRAPH_BASE_URL}/${phoneNumberId}/messages`, {
    method: "POST",
    headers: whatsappHeaders(),
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to,
      type: "audio",
      audio: {
        id: mediaId
      }
    })
  });

  if (!response.ok) {
    const body = await response.text();
    logger.error("WhatsApp voice send failed", { status: response.status, body });
    throw new Error("WhatsApp voice send failed");
  }

  return response.json();
}
