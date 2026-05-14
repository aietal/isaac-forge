/**
 * Metadata for scientific documents.
 */
export interface ScientificMetadata {
  title: string;
  authors?: string[];
  doi?: string;
  publicationDate?: string;
  source: 'local' | 'semantic-scholar';
  url?: string;
}

/**
 * A citation reference.
 */
export interface Citation {
  source: string;
  text: string;
  metadata: ScientificMetadata;
}

/**
 * Result of a RAG query.
 */
export interface RAGResult {
  answer: string;
  citations: Citation[];
}
