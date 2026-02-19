const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

/* ================= MIDDLEWARE ================= */
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // serve html files from root

/* ================= PORT ================= */
const PORT = process.env.PORT || 3000;

/* ================= ENV VARIABLES ================= */
const ELEVEN_API_KEY = process.env.ELEVEN_API_KEY;
const VOICE_ID = "JjsQrIrIBD6TZ656NQfi";

/* ================= GPT-5 CHAT ================= */
app.post("/api/chat", async (req, res) => {
  try {
    const userText = req.body.message;

    const response = await axios.get(
      `https://apis.prexzyvilla.site/ai/gpt-5?text=${encodeURIComponent(userText)}`
    );

    res.json(response.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "AI failed" });
  }
});

/* ================= ELEVENLABS VOICE ================= */
app.post("/api/voice", async (req, res) => {
  try {
    const { text } = req.body;

    const response = await axios.post(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
      {
        text: text,
        model_id: "eleven_monolingual_v1",
      },
      {
        headers: {
          "xi-api-key": ELEVEN_API_KEY,
          "Content-Type": "application/json",
        },
        responseType: "arraybuffer",
      }
    );

    res.set("Content-Type", "audio/mpeg");
    res.send(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Voice failed" });
  }
});

/* ================= TIKTOK ================= */
app.post("/api/tiktok", async (req, res) => {
  try {
    const { url } = req.body;

    const response = await axios.get(
      `https://apis.prexzyvilla.site/download/tiktok?url=${encodeURIComponent(url)}`
    );

    res.json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to fetch video" });
  }
});

/* ================= INSTAGRAM ================= */
app.post("/api/instagram", async (req, res) => {
  try {
    const { url } = req.body;

    const response = await axios.get(
      `https://apis.prexzyvilla.site/download/instagram?url=${encodeURIComponent(url)}`
    );

    res.json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to fetch Instagram data" });
  }
});

/* ================= YOUTUBE ================= */
app.post("/api/youtube", async (req, res) => {
  try {
    const { url } = req.body;

    const response = await axios.get(
      `https://apis.prexzyvilla.site/download/ytdown?url=${encodeURIComponent(url)}`
    );

    res.json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to fetch YouTube data" });
  }
});

/* ================= FACEBOOK ================= */
app.post("/api/facebook", async (req, res) => {
  try {
    const { url } = req.body;

    const response = await axios.get(
      `https://apis.prexzyvilla.site/download/facebook?url=${encodeURIComponent(url)}`
    );

    res.json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to fetch Facebook data" });
  }
});

/* ================= DALL-E ================= */
app.post("/api/dalle", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await axios.get(
      `https://apis.prexzyvilla.site/ai/dalle?prompt=${encodeURIComponent(prompt)}`
    );

    res.json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to generate image" });
  }
});

/* ================= FLUX ================= */
app.post("/api/flux", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await axios.get(
      `https://apis.prexzyvilla.site/ai/image--cf-black-forest-labs-flux-1-schnell?prompt=${encodeURIComponent(prompt)}`
    );

    res.json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to generate Flux image" });
  }
});

/* ================= LUCID ================= */
app.post("/api/lucid", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await axios.get(
      `https://apis.prexzyvilla.site/ai/image--cf-leonardo-lucid-origin?prompt=${encodeURIComponent(prompt)}`
    );

    res.json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to generate Lucid image" });
  }
});

/* ================= START SERVER ================= */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});