// pages/api/assemblyai-token.js
export default async function handler(req, res) {
    try {
        // Get the API key from environment variable (safe, not in code)
        const API_KEY = process.env.ASSEMBLYAI_API_KEY;

        if (!API_KEY) {
            return res.status(500).json({ error: "AssemblyAI API key not configured" });
        }

        // Ask AssemblyAI for a temporary Realtime token
        const response = await fetch("https://api.assemblyai.com/v2/realtime/token", {
            method: "POST",
            headers: {
                "Authorization": API_KEY,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ expires_in: 3600 }), // 1 hour expiry
        });

        const data = await response.json();
        return res.status(200).json(data);
    } catch (error) {
        console.error("Error fetching AssemblyAI token:", error);
        return res.status(500).json({ error: "Failed to fetch token" });
    }
}
