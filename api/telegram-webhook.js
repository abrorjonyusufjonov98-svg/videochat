const BOT_TOKEN = process.env.BOT_TOKEN;
const START_REPLY_TEXT =
  "Darsga qoshilish ushbu silkani bosing https://t.me/darsvideochati_bot?startapp=asosiy-dars";
const WELCOME_STICKER_FILE_ID = ""; // ixtiyoriy: stiker file_id

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).send("OK");
  }

  try {
    const msg = req.body && req.body.message;
    if (msg && msg.chat && (msg.text || "").trim().startsWith("/start")) {
      const chatId = msg.chat.id;

      if (WELCOME_STICKER_FILE_ID && BOT_TOKEN) {
        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendSticker`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            sticker: WELCOME_STICKER_FILE_ID
          })
        });
      }

      if (BOT_TOKEN) {
        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: START_REPLY_TEXT,
            disable_web_page_preview: false
          })
        });
      }
    }
  } catch (err) {
    console.error("Webhook error:", err);
  }

  return res.status(200).json({ ok: true });
}
