import { ScientificRAG } from "../src/rag/engine";
import { ScientificMetadata } from "../src/rag/types";

async function runVerification() {
  console.log("Leo: Starting Scientific RAG Verification...");

  const rag = new ScientificRAG();

  const mockDocs = [
    {
      text: "Graphene is an allotrope of carbon consisting of a single layer of atoms arranged in a 2D honeycomb lattice.",
      metadata: {
        title: "Introduction to Graphene",
        source: "local" as const,
        doi: "10.1038/nmat1849",
      },
    },
    {
      text: "The high thermal conductivity of graphene makes it an excellent material for heat dissipation in electronics.",
      metadata: {
        title: "Thermal properties of graphene",
        source: "semantic-scholar" as const,
        url: "https://api.semanticscholar.org/v1/paper/...",
      },
    },
  ];

  console.log("Leo: Initializing index with mock scientific documents...");
  await rag.initialize(mockDocs);

  const query = "What are the structural and thermal properties of graphene?";
  console.log(`Leo: Querying: "${query}"`);

  const result = await rag.query(query);

  console.log("\n--- VERIFICATION RESULT ---");
  console.log("Answer:", result.answer);
  console.log("\nCitations Found:", result.citations.length);
  result.citations.forEach((c, i) => {
    console.log(`[${i + 1}] ${c.source} (${c.metadata.doi || c.metadata.url})`);
    console.log(`    Excerpt: ${c.text.substring(0, 100)}...`);
  });

  if (result.citations.length >= 2 && result.answer.toLowerCase().includes("graphene")) {
    console.log("\n✅ Verification Successful: Multi-source retrieval and citations verified.");
  } else {
    console.log("\n❌ Verification Failed: Insufficient retrieval or citation data.");
    process.exit(1);
  }
}

runVerification().catch((err) => {
  console.error("Leo: Error during verification:", err);
  process.exit(1);
});
