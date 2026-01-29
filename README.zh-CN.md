# 📄 README.zh-CN.md（中文完整版 · 可直接整体复制）

[English](./README.md) | 中文

一个运行在 Cloudflare Workers 上的轻量级 Telegram 社群治理机器人。

用于锁定群组中的指定 Topic：
- 只有配置的管理员账号可以发言
- 其他用户的消息会被自动删除

---

## ✨ 功能特点

- 无服务器部署（Cloudflare Workers）
- Webhook 架构（无需轮询、无需服务器）
- 精确控制到 Topic 级别（`message_thread_id`）
- 延迟极低，几乎零成本运行

---

## 📦 使用前准备

- 使用 @BotFather 创建一个 Telegram Bot
- 将 Bot 设置为群管理员，并授予删除消息权限
- 一个已开通 Workers 的 Cloudflare 账号

---

## 🔧 配置（Cloudflare Secrets）

请执行以下命令配置环境变量：

```bash
wrangler secret put BOT_TOKEN
wrangler secret put OWNER_ID
wrangler secret put GROUP_ID
wrangler secret put LOCKED_TOPIC_IDS
```
示例说明

- OWNER_ID：你的 Telegram 用户 ID（可通过 @userinfobot 查询）

- GROUP_ID：群组 ID（通常为 -100xxxxxxxxxx）

- LOCKED_TOPIC_IDS：需要锁定的 Topic ID，多个用逗号分隔，例如 43,61,62

## 🚀 部署
```bash
wrangler deploy
```
部署完成后，你会获得一个 Worker 地址，例如：
```bash
https://your-worker-name.your-subdomain.workers.dev
```
## 🔗 设置 Telegram Webhook
告诉 Telegram 将消息推送到 Worker（只需执行一次）：
```bash
curl -s "https://api.telegram.org/bot<你的BOT_TOKEN>/setWebhook" \
  -H "content-type: application/json" \
  -d "{\"url\":\"https://你的WORKER地址\",\"drop_pending_updates\":true}"
```
验证 Webhook 状态：
```bash
curl -s "https://api.telegram.org/bot<你的BOT_TOKEN>/getWebhookInfo"
```
## 🧪 本地开发（可选）
```bash
cp .dev.vars.example .dev.vars
wrangler dev
```
Telegram 无法访问本地地址，仅用于调试。

## 🔐 安全提示

- 永远不要将 BOT_TOKEN 或任何密钥提交到 GitHub

- 生产环境请使用 Cloudflare Secrets 管理敏感信息

- 一旦泄露请立即在 BotFather 中撤销 Token

## 📜 License
MIT

