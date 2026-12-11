import process from "node:process";
import { askOllama } from "./ollama";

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
