import express from "express";
import { askOllama } from "./ollama";

const app = express();
const port = 5002;

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/chat", async (req, res) => {
  const prompt: unknown = req.body?.prompt;

  if (typeof prompt !== "string" || !prompt.trim()) {
    res.status(400).json({ error: "A non-empty prompt is required." });
    return;
  }

  try {
    const reply = await askOllama(prompt.trim());
    res.json({ reply });
  } catch (error) {
    console.error("Ollama request failed:", error);
    res.status(502).json({ error: "Could not get a reply from Ollama." });
  }
});

app.listen(port, "127.0.0.1", () => {
  console.log(`Server running at http://127.0.0.1:${port}`);
});
