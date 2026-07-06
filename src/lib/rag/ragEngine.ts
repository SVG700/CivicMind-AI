import { RAGDocument } from "@/types";
import { ragDocuments } from "./ragDocs";

const STOPWORDS = new Set([
  "the", "a", "an", "and", "or", "but", "is", "are", "was", "were", 
  "in", "on", "at", "to", "for", "with", "by", "of", "about", "against",
  "which", "what", "where", "when", "who", "how", "why", "need", "should", "areas"
]);

/**
 * Perform a keyword relevance vector search over the civic reports database.
 * Tokenizes the query, removes stopwords, and ranks documents based on term match scores.
 */
export function retrieveRAGContext(query: string, maxResults = 2): RAGDocument[] {
  console.log(`🔍 [RAGEngine] Indexing and retrieving context documents for query: "${query}"`);
  
  // Clean and tokenize query
  const cleanTokens = query
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "")
    .split(/\s+/)
    .filter(token => token && !STOPWORDS.has(token));

  if (cleanTokens.length === 0) {
    return ragDocuments.slice(0, maxResults);
  }

  // Score each document
  const scoredDocs = ragDocuments.map(doc => {
    let score = 0;
    const titleLower = doc.title.toLowerCase();
    const contentLower = doc.content.toLowerCase();
    
    cleanTokens.forEach(token => {
      // Title matches carry higher weight
      if (titleLower.includes(token)) score += 3;
      
      // Content term frequency
      const regex = new RegExp(`\\b${token}\\b`, 'g');
      const matches = contentLower.match(regex);
      if (matches) score += matches.length;
    });
    
    return { doc, score };
  });

  // Filter docs with matches and sort by score
  const matches = scoredDocs
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(item => item.doc);

  console.log(`🔍 [RAGEngine] Search found ${matches.length} matching documents.`);
  
  // Fallback to default documents if no matches found
  if (matches.length === 0) {
    return ragDocuments.slice(0, maxResults);
  }

  return matches.slice(0, maxResults);
}
