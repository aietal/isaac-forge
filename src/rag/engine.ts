import {
  Document,
  VectorStoreIndex,
  RetrieverQueryEngine,
  MetadataMode,
} from "llamaindex";
import { OpenAI } from "@llamaindex/openai";
import { RAGResult, Citation, ScientificMetadata } from "./types";

/**
 * Enhanced RAG Pipeline for Scientific/Research Workflows.
 * Designed to provide high-precision retrieval with verifiable citations.
 */
export class ScientificRAG {
  private index?: VectorStoreIndex;
  private openai: OpenAI;

  constructor(apiKey?: string) {
    this.openai = new OpenAI({ apiKey: apiKey || process.env.OPENAI_API_KEY });
  }

  /**
   * Initializes the index with documents from diverse sources.
   * @param documents Array of documents with metadata.
   */
  async initialize(documents: Array<{ text: string; metadata: ScientificMetadata }>) {
    const llamaDocs = documents.map(
      (doc) =>
        new Document({
          text: doc.text,
          metadata: { ...doc.metadata },
        })
    );

    this.index = await VectorStoreIndex.fromDocuments(llamaDocs);
  }

  /**
   * Queries the pipeline and returns structured, metadata-linked citations.
   * @param query The scientific query.
   * @returns RAGResult with synthesized answer and verified citations.
   */
  async query(query: string): Promise<RAGResult> {
    if (!this.index) {
      throw new Error("RAG Pipeline not initialized. Call initialize() first.");
    }

    const retriever = this.index.asRetriever({ similarityTopK: 5 });
    const queryEngine = new RetrieverQueryEngine(retriever);

    const response = await queryEngine.query({ query });

    const citations: Citation[] = (response.sourceNodes ?? []).map((node: any) => {
      const metadata = node.node?.metadata || {};
      return {
        source: metadata.title || "Unknown Source",
        text: node.node?.getContent(MetadataMode.NONE) || "",
        metadata: {
          title: metadata.title || "",
          authors: metadata.authors || undefined,
          doi: metadata.doi || undefined,
          publicationDate: metadata.publicationDate || undefined,
          source: metadata.source || "local",
          url: metadata.url || undefined,
        } as ScientificMetadata,
      };
    }).filter(c => c.text.trim().length > 0);

    return {
      answer: response.response?.toString() || "",
      citations,
    };
  }
}
