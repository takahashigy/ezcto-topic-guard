# EZCTO Topic Guard (Cloudflare Worker)

English | [中文](./README.zh-CN.md)

A lightweight Telegram moderation bot running on Cloudflare Workers.

It locks specific Topics in a Telegram supergroup:
- Only the configured OWNER can post in those Topics
- Messages from other users are automatically deleted

## Features
- Serverless on Cloudflare Workers
- Webhook-based (no polling, no VPS required)
- Topic-level enforcement using message_thread_id
- Extremely low latency and cost

## Requirements
- A Telegram bot created via @BotFather
- The bot must be admin in your group and have permission to delete messages
- A Cloudflare account with Workers enabled

## Configuration (Cloudflare Secrets)

```bash
wrangler secret put BOT_TOKEN
wrangler secret put OWNER_ID
wrangler secret put GROUP_ID
wrangler secret put LOCKED_TOPIC_IDS
