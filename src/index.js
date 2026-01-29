export default {
  async fetch(request, env) {
    // Telegram webhook updates are POST requests
    if (request.method !== "POST") return new Response("OK", { status: 200 });

    let update;
    try {
      update = await request.json();
    } catch {
      return new Response("Bad Request", { status: 400 });
    }

    const msg = update.message;
    // Ignore non-message updates (e.g., edited_message, callback_query, etc.)
    if (!msg) return new Response("OK", { status: 200 });

    const chatId = msg.chat?.id;
    const fromId = msg.from?.id;
    const threadId = msg.message_thread_id ?? null;

    // --- Load env ---
    const BOT_TOKEN = env.BOT_TOKEN;
    const OWNER_ID = Number(env.OWNER_ID);
    const GROUP_ID = Number(env.GROUP_ID);

    const lockedTopicIds = new Set(
      String(env.LOCKED_TOPIC_IDS || "")
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean)
        .map(Number)
    );

    // --- Guards ---
    if (!BOT_TOKEN || !OWNER_ID || !GROUP_ID || lockedTopicIds.size === 0) {
      // Misconfiguration - still respond OK to Telegram to avoid retries
      return new Response("OK", { status: 200 });
    }

    // Only work in the target group
    if (chatId !== GROUP_ID) return new Response("OK", { status: 200 });

    // Only topic messages
    if (!threadId) return new Response("OK", { status: 200 });

    // Only locked topics
    if (!lockedTopicIds.has(threadId)) return new Response("OK", { status: 200 });

    // Allow only owner
    if (fromId === OWNER_ID) return new Response("OK", { status: 200 });

    // Delete the message
    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/deleteMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, message_id: msg.message_id }),
    });

    return new Response("OK", { status: 200 });
  },
};
