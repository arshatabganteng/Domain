const ENRAI_URL = "https://enrai.web.id/v1/chat/completions";
const MODEL = "Chatgpt";

const SYSTEM_PROMPT = `
Kamu adalah AI assistant yang pintar, ramah, dan komunikatif.
Gunakan bahasa Indonesia yang santai secara default.
Jawab pertanyaan dengan jelas dan sesuai konteks.
Jika tidak tahu, jangan mengarang informasi.
`;

export default async function handler(req, res) {
  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      error: "Method not allowed"
    });
  }

  // API key
  const apiKey = process.env.ENRAI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      success: false,
      error: "ENRAI_API_KEY belum diatur di Vercel."
    });
  }

  try {
    const body = req.body || {};
    let messages = [];

    // Terima message tunggal atau riwayat messages
    if (Array.isArray(body.messages)) {
      messages = body.messages;
    } else if (
      typeof body.message === "string" &&
      body.message.trim()
    ) {
      messages = [
        {
          role: "user",
          content: body.message.trim()
        }
      ];
    }

    if (!messages.length) {
      return res.status(400).json({
        success: false,
        error: "Pesan tidak boleh kosong."
      });
    }

    // Validasi pesan
    const allowedRoles = ["user", "assistant"];

    const validMessages = messages
      .filter((msg) =>
        msg &&
        allowedRoles.includes(msg.role) &&
        typeof msg.content === "string" &&
        msg.content.trim()
      )
      .slice(-20)
      .map((msg) => ({
        role: msg.role,
        content: msg.content.slice(0, 12000)
      }));

    if (!validMessages.length) {
      return res.status(400).json({
        success: false,
        error: "Format pesan tidak valid."
      });
    }

    // Request ke Enrai
    const response = await fetch(ENRAI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPT
          },
          ...validMessages
        ],
        temperature: 0.7
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Enrai Error:", response.status, data);

      return res.status(response.status).json({
        success: false,
        error:
          data?.error?.message ||
          `Enrai API error (${response.status})`
      });
    }

    const reply =
      data?.choices?.[0]?.message?.content;

    if (!reply) {
      return res.status(502).json({
        success: false,
        error: "Enrai tidak mengirimkan jawaban."
      });
    }

    return res.status(200).json({
      success: true,
      reply,
      model: MODEL
    });

  } catch (error) {
    console.error("Server Error:", error);

    return res.status(500).json({
      success: false,
      error: "Terjadi kesalahan pada server."
    });
  }
}
