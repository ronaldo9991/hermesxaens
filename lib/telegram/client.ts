import { getEnv, requireEnv } from "@/lib/env";
import { logger } from "@/lib/logger";

export async function sendOwnerAlert(text: string) {
  const token = getEnv("TELEGRAM_BOT_TOKEN");
  const chatId = getEnv("OWNER_TELEGRAM_CHAT_ID");

  if (!token || !chatId) {
    logger.warn("Telegram alert skipped because bot token or owner chat id is missing");
    return;
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: requireEnv("OWNER_TELEGRAM_CHAT_ID"),
      text,
      parse_mode: "HTML",
      disable_web_page_preview: true
    })
  });

  if (!response.ok) {
    const body = await response.text();
    logger.error("Telegram owner alert failed", { status: response.status, body });
  }
}

export function escapeTelegramHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
