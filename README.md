# EZCTO Topic Guard (Cloudflare Worker)

English | [中文](./README.zh-CN.md)

A lightweight Telegram moderation bot running on Cloudflare Workers.

It locks specific Topics in a Telegram supergroup:
- Only the configured OWNER can post in those Topics
- Messages from other users are automatically deleted

---

## ✨ Features

- Serverless on Cloudflare Workers
- Webhook-based (no polling, no VPS required)
- Topic-level enforcement using `message_thread_id`
- Extremely low latency and cost

---

## 📦 Requirements

- A Telegram bot created via @BotFather
- The bot must be admin in your group and have permission to delete messages
- A Cloudflare account with Workers enabled

---

## 🔧 Configuration (Cloudflare Secrets)

Run the following commands to configure secrets:

```bash
wrangler secret put BOT_TOKEN
wrangler secret put OWNER_ID
wrangler secret put GROUP_ID
wrangler secret put LOCKED_TOPIC_IDS
```

Example values

- OWNER_ID: your Telegram user ID (use @userinfobot)

- GROUP_ID: your Telegram group ID (usually -100xxxxxxxxxx)

- LOCKED_TOPIC_IDS: comma-separated topic IDs, e.g. 43,61,62

## 🚀 Deploy
Deploy your Worker:
```bash
wrangler deploy
```
After deployment, you will receive a Worker URL similar to:
```bash
https://your-worker-name.your-subdomain.workers.dev
```
## 🔗 Set Telegram Webhook
Tell Telegram where to send updates (run once):
```bash
curl -s "https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook" \
  -H "content-type: application/json" \
  -d "{\"url\":\"https://YOUR_WORKER_URL\",\"drop_pending_updates\":true}"
```
Verify webhook status:
```bash
curl -s "https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getWebhookInfo"
```
## 🧪 Local Development (Optional)
```bash
cp .dev.vars.example .dev.vars
wrangler dev
```
Telegram cannot reach localhost. Use production deployment for real testing.

## 🔐 Security Notes
- Never commit BOT_TOKEN or secrets to GitHub

- Always use Cloudflare secrets for production

- Revoke your token immediately if leaked

## 📜 License
MIT





