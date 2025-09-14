// pages/api/aws-polly.js
import AWS from "aws-sdk";

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        const { text, voice } = req.body;

        if (!text) {
            return res.status(400).json({ error: "Text is required" });
        }

        // Load credentials from environment variables
        const polly = new AWS.Polly({
            region: process.env.AWS_REGION || "us-east-1",
            accessKeyId: process.env.AWS_ACCESS_KEY_ID,
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        });

        const params = {
            OutputFormat: "mp3",
            Text: text,
            VoiceId: voice || "Joanna", // default Joanna
        };

        const data = await polly.synthesizeSpeech(params).promise();

        if (data.AudioStream) {
            // Return as base64 so Flutter can decode
            const audioBase64 = data.AudioStream.toString("base64");
            return res.status(200).json({ audio: audioBase64 });
        } else {
            return res.status(500).json({ error: "No audio stream returned" });
        }
    } catch (error) {
        console.error("Polly error:", error);
        return res.status(500).json({ error: "AWS Polly request failed" });
    }
}
