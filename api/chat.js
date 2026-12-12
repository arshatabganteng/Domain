
export default async function handler(req, res) {
  // Hanya menerima POST
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method tidak diizinkan. Gunakan POST."
    });
  }

  try {
    // API key wajib disimpan di Environment Variables server
    const apiKey = process.env.XAI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "XAI_API_KEY belum dipasang di Environment Variables."
      });
    }

    // Ambil pesan dari frontend
    const { message } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Pesan tidak boleh kosong."
      });
    }

    const userMessage = message.trim();

    if (!userMessage) {
      return res.status(400).json({
        error: "Masukkan pesan terlebih dahulu."
      });
    }

    // Batas input untuk mencegah request terlalu besar
    if (userMessage.length > 4000) {
      return res.status(400).json({
        error: "Pesan terlalu panjang. Maksimal 4000 karakter."
      });
    }

    // Request ke xAI API
    const response = await fetch(
      "https://api.x.ai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "grok-4.3",
          messages: [
            {
              role: "system",
              content: `
Kamu adalah Güler AI, asisten AI yang ramah,
cerdas, santai, dan membantu.

Gunakan bahasa yang sesuai dengan bahasa user.
Jika user berbicara bahasa Indonesia, jawab dalam bahasa Indonesia.
Jika user berbicara bahasa Inggris, jawab dalam bahasa Inggris.

Jawab dengan jelas, natural, dan tidak bertele-tele.
Bantu user belajar, coding, membuat website, dan memahami berbagai topik.

Nama kamu adalah Güler AI.
Jangan memperkenalkan dirimu sebagai Grok kecuali user
secara khusus bertanya tentang model atau teknologi yang digunakan.
              `.trim()
            },
            {
              role: "user",
              content: userMessage
            }
          ],
          max_completion_tokens: 1000,
          temperature: 0.7
        })
      }
    );

    const data = await response.json();

    // Jika API mengembalikan error
    if (!response.ok) {
      console.error("xAI API Error:", data);

      return res.status(response.status).json({
        error: data.error?.message || "Güler AI API mengalami error."
      });
    }

    // Ambil jawaban AI
    const reply =
      data.choices?.[0]?.message?.content ||
      "Güler belum bisa memberikan jawaban.";

    return res.status(200).json({
      reply: reply,
      ai: "Güler"
    });

  } catch (error) {
    console.error("Server Error:", error);

    return res.status(500).json({
      error: "Terjadi kesalahan pada server Güler AI."
    });
  }
}
