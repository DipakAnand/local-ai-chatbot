async function askOllama(prompt: string): Promise<string> {
    const response = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "qwen3:1.7b",
        messages: [{ role: "user", content: prompt }],
        stream: false,
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama returned HTTP ${response.status}`);
    }

    const data = await response.json();
    // console.log(data.message.content);
  return data.message.content;
}

async function main() {
  const prompt = process.argv.slice(2).join(" ").trim();

  if (!prompt) {
    throw new Error('Usage: npx tsx chat.ts "Your question"');
  }
const reply = await askOllama(prompt);
console.log(reply);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
