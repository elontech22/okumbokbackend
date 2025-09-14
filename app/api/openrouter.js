// pages/api/openrouter.js
export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        const { userMessage, contextType, topic, history } = req.body;

        // system prompt logic is already in Flutter, so just forward everything
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`, // ✅ hide key
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    ...(history || []),
                    { role: "user", content: userMessage }
                ],
                temperature: 0.7,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({ error: data });
        }

        return res.status(200).json(data);
    } catch (error) {
        console.error("OpenRouter API error:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}
