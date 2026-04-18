import { Swarm } from "../src/core";
import { scientificAgent } from "../src/scientific/ScientificAgent";

(async () => {
  // Initialize the Isaac Swarm orchestrator
  // Note: Ensure OPENAI_API_KEY environment variable is set for testing
  const swarm = new Swarm({ apiKey: process.env.OPENAI_API_KEY || "dummy-key" });

  console.log("🚀 Isaac Forge: Initializing Scientific RAG Pipeline...");
  
  const response = await swarm.run({
    agent: scientificAgent,
    messages: [
      {
        role: "user",
        content: "What are the latest findings on Autonomous Scientific Agents using LLMs? Please cite your sources."
      }
    ]
  });

  console.log("\n🧪 Scientific Result:");
  console.log(response.messages[response.messages.length - 1].content);
})();
