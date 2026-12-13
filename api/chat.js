export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const { message, messages } = req.body || {};

    const chatMessages = Array.isArray(messages)
      ? messages
      : [
          {
            role: "user",
            content: String(message || "")
          }
        ];

    if (!chatMessages.length) {
      return res.status(400).json({
        error: "Pesan kosong."
      });
    }

    const response = await fetch(
      "https://enrai.web.id/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.ENRAI_API_KEY}`
        },
        body: JSON.stringify({
          model: "Chatgpt",
          messages: [
            {
              role: "system",
              content: "Kamu adalah AI assistant yang pintar, ramah, dan membantu. Gunakan bahasa Indonesia yang santai dan mudah dipahami."
            },
            ...chatMessages
          ],
          temperature: 0.7
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "Enrai API gagal."
      });
    }

    return res.status(200).json({
      reply: data.choices?.[0]?.message?.content || "Tidak ada jawaban dari AI."
    });

  } catch (error) {
    console.error("Chat Error:", error);

    return res.status(500).json({
      error: "Terjadi kesalahan pada server."
    });
  }
}
