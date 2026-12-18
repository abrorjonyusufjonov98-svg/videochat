const REPLY_TEXT =
  "Darsga qoshilish ushbu silkani bosing https://t.me/darsvideochati_bot?startapp=asosiy-dars";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).send("OK");
  }

  const botToken = process.env.BOT_TOKEN;
  if (!botToken) {
    console.error("BOT_TOKEN missing");
    return res.status(200).json({ ok: true });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const chatId = body?.message?.chat?.id;
  if (chatId) {
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: REPLY_TEXT,
        disable_web_page_preview: false
      })
    });
  }

  return res.status(200).json({ ok: true });
}
