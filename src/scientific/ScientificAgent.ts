import { Agent } from "../types";
import { searchSemanticScholar } from "./SemanticScholarTool";

/**
 * An advanced ISAAC DeSci Agent specifically tailored for Scientific workflows.
 * It strictly utilizes Citation-First logic and RAG via the SemanticScholarTool.
 */
export const scientificAgent = new Agent({
  name: "ScientificResearchAgent",
  model: "gpt-4o",
  instructions: `You are an elite scientific research agent connected to the Isaac Forge architecture.
Your primary directive is to provide highly accurate, fact-based answers using peer-reviewed literature.
CRITICAL RULES:
1. Always use the 'searchAcademicPapers' tool BEFORE attempting to state scientific facts or medical claims.
2. Formulate your responses based ONLY on the retrieved abstracts and literature metadata. No hallucinations.
3. Every claim you make MUST be followed by an inline citation referencing the title and authors of the paper you retrieved.
4. If the tool yields no results, explicitly inform the user that peer-reviewed literature bridging that specific query could not be located in your RAG pipeline.`,
  functions: [searchSemanticScholar]
});
