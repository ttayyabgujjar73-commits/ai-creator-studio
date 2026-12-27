
module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Only POST requests are allowed"
    });
  }

  try {
    const apiKey = process.env.FISH_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "FISH_API_KEY is missing in Vercel"
      });
    }

    const { text } = req.body || {};

    if (!text || typeof text !== "string" || !text.trim()) {
      return res.status(400).json({
        error: "Please enter some text"
      });
    }

    if (text.length > 5000) {
      return res.status(400).json({
        error: "Text limit is 5000 characters"
      });
    }

    const response = await fetch(
      "https://api.fish.audio/v1/tts",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "model": "s3-pro-free"
        },
        body: JSON.stringify({
          text: text.trim(),
          format: "mp3"
        })
      }
    );

    if (!response.ok) {
      const errorText = await response.text();

      return res.status(response.status).json({
        error: "Fish Audio request failed",
        details: errorText.slice(0, 1000)
      });
    }

    const audio = Buffer.from(
      await response.arrayBuffer()
    );

    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="voiceover.mp3"'
    );
    res.setHeader("Cache-Control", "no-store");

    return res.status(200).send(audio);

  } catch (error) {
    return res.status(500).json({
      error: "Server error",
      details: error.message
    });
  }
};
