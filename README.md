# Hermes X AENS - Phase 1

Hermes X AENS is a production-ready AI WhatsApp and Telegram business agent for Indian SMBs. Phase 1 focuses on bakery, restaurant, and food-order workflows with persistent PostgreSQL memory, voice-note intelligence, owner Telegram alerts, and a futuristic owner dashboard.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Prisma ORM
- Railway PostgreSQL
- OpenAI API
- Meta WhatsApp Cloud API
- Telegram Bot API

## Core Flow

1. Customer sends a WhatsApp text or voice note.
2. `/api/whatsapp/webhook` verifies and receives the event.
3. Voice notes are downloaded from WhatsApp and transcribed with `gpt-4o-mini-transcribe`.
4. Hermes Receptionist loads customer memory and recent conversation history.
5. Intent, Order, Complaint, Reply, and Memory agents coordinate the workflow.
6. `gpt-4.1-mini` generates a short WhatsApp-native reply.
7. Text messages receive text replies.
8. Voice messages receive generated voice replies from `gpt-4o-mini-tts`.
9. Conversation, orders, and memories are saved in PostgreSQL.
10. Owner updates are sent to Telegram.

## Routes

- `GET /api/whatsapp/webhook` - Meta webhook verification.
- `POST /api/whatsapp/webhook` - WhatsApp text and audio message receiver.
- `POST /api/telegram/daily-summary` - Sends a daily owner summary to Telegram.
- `GET /api/dashboard` - Dashboard metric API.
- `/dashboard` - Owner control room.
- `/customers` - Customer memory and profiles.
- `/orders` - Captured order pipeline.
- `/messages` - Conversation and AI activity log.

## Environment Variables

Copy `.env.example` to `.env` for local development.

```bash
OPENAI_API_KEY=

DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public

WHATSAPP_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_VERIFY_TOKEN=

TELEGRAM_BOT_TOKEN=
OWNER_TELEGRAM_CHAT_ID=

APP_BASE_URL=https://your-railway-domain.up.railway.app
```

## Local Development

```bash
npm install
npm run prisma:deploy
npm run dev
```

Open `http://localhost:3000/dashboard`.

For a fresh development database where you want migration history managed locally:

```bash
npm run prisma:migrate
```

## Railway Deployment

1. Create a new Railway project.
2. Add a PostgreSQL database plugin.
3. Deploy this repository as a Railway service.
4. Railway will provide `DATABASE_URL`; attach it to the app service.
5. Add the remaining environment variables from `.env.example`.
6. Use the included `railway.json`.
7. Build command: `npm run build`.
8. Start command: `npm run prisma:deploy && npm run start`.

The first deployment applies the Prisma migration in `prisma/migrations/20260508130000_init`.

## Meta WhatsApp Cloud API Setup

1. In Meta Developers, create or open a WhatsApp app.
2. Set the callback URL to:

```text
https://YOUR_RAILWAY_DOMAIN/api/whatsapp/webhook
```

3. Set verify token to the same value as `WHATSAPP_VERIFY_TOKEN`.
4. Subscribe to `messages` webhook events.
5. Add permanent or system-user access token as `WHATSAPP_TOKEN`.
6. Add your WhatsApp phone number ID as `WHATSAPP_PHONE_NUMBER_ID`.

## Telegram Setup

1. Create a Telegram bot with BotFather.
2. Save the token as `TELEGRAM_BOT_TOKEN`.
3. Send a message to the bot from the owner account.
4. Get the chat ID and save it as `OWNER_TELEGRAM_CHAT_ID`.
5. Hermes sends owner alerts for new orders, complaints, escalations, and daily summaries.

## Hermes Agent Modules

- `lib/hermes/agents/receptionist-agent.ts` - customer identity and memory loading.
- `lib/hermes/agents/intent-agent.ts` - intent detection.
- `lib/hermes/agents/order-agent.ts` - order extraction.
- `lib/hermes/agents/complaint-agent.ts` - complaint and escalation detection.
- `lib/hermes/agents/reply-agent.ts` - WhatsApp-native reply generation.
- `lib/hermes/agents/memory-agent.ts` - customer memory persistence.
- `lib/hermes/orchestrator.ts` - central autonomous coordination layer.

## Production Notes

- API routes use server-only environment reads and do not expose secrets to the browser.
- Prisma Client is generated during install and build.
- Dashboard pages are dynamic server-rendered views.
- WhatsApp media is handled with the Cloud API media download/upload flow.
- Voice replies are uploaded back to WhatsApp and sent as audio messages.
- Telegram alert failures are logged but do not block customer replies.
- npm production audit is clean with a PostCSS override for patched transitive dependency resolution.
