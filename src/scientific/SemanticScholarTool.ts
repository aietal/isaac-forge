import { AgentFunction } from "../types";

/**
 * Connects the Isaac Swarm to Semantic Scholar's academic graph for advanced RAG extraction.
 * Returns concise, highly scientific datasets to prevent hallucinations.
 */
export const searchSemanticScholar: AgentFunction = {
  name: "searchAcademicPapers",
  func: async (args: Record<string, any>) => {
    try {
      const { query, limit = 5 } = args;
      const url = `https://api.semanticscholar.org/graph/v1/paper/search?query=${encodeURIComponent(query)}&fields=title,authors,year,abstract,citationCount&limit=${limit}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        return JSON.stringify({ error: `Semantic Scholar API returned status ${response.status}`, timestamp: Date.now() });
      }

      const data = await response.json();
      
      return JSON.stringify({
        source: "Semantic Scholar RAG",
        results: data.data || [],
        timestamp: Date.now()
      });
    } catch (error: any) {
      return JSON.stringify({ error: error.message, timestamp: Date.now() });
    }
  },
  descriptor: {
    name: "searchAcademicPapers",
    description: "Searches semantic scholar for highly respected peer-reviewed academic papers. Use this tool BEFORE claiming scientific facts.",
    parameters: {
      query: {
        type: "string",
        required: true,
        description: "The targeted scientific query or keyword to search for in literature."
      },
      limit: {
        type: "number",
        required: false,
        description: "The maximum number of papers to retrieve (default is 5)."
      }
    }
  }
};
