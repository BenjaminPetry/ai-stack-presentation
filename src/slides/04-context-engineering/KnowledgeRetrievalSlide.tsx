import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout, LabeledNode } from "@benjaminpetry/ai-slides-template-netlight";
import { Globe, Database, Network, Layers, FileText } from "lucide-react";
import "./KnowledgeRetrievalSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-knowledge-retrieval",
  purpose: "Show the five main patterns for getting external knowledge into an agent's context — from the simplest (direct files) to the most dynamic (web search, RAG, knowledge graphs, MCP).",
  notes: "**Framing (before revealing anything):**\n\"We said more context isn't always better — but the right context is everything. So how does an agent actually access knowledge it wasn't trained on? There are five main patterns — I'll go from simplest to most sophisticated.\"\n---\n**1. Direct Files**\nWhat it is: The simplest pattern — just include the file directly in context. A spec, a transcript, a report, a config file. You paste it in or the agent reads it from disk.\nAdvantage: Zero infrastructure. Immediate. Exact — the model sees the full document, nothing can be missed by a retrieval step.\nLimitation: Consumes context window. Only practical for small-to-medium documents. Doesn't scale to large corpora — you load everything upfront whether you need it or not.\n---\n**2. Web Search**\nWhat it is: The agent queries the live web at inference time — same as you googling something mid-task.\nAdvantage: Always current. No setup needed. Good for public facts, news, documentation, anything that changes.\nLimitation: Slow relative to the others. Results vary. You're trusting external content you don't control. Not suitable for private or sensitive knowledge.\n---\n**3. RAG — Retrieval-Augmented Generation**\nWhat it is: Your documents are pre-processed into embeddings and stored in a vector database. When the agent needs information, it searches by *meaning* — not exact keywords — and retrieves the most relevant chunks.\nAdvantage: Works on large private document libraries (hundreds or thousands of docs). Scales well. Semantic search finds relevant content even if the wording differs from the query.\nLimitation: Requires upfront setup — embed, index, maintain. Retrieval quality depends heavily on chunking strategy and embedding model. Can miss context if relevant information is spread across multiple chunks.\n---\n**4. Knowledge Graph**\nWhat it is: Entities (people, products, policies, projects) and their relationships are stored as a structured graph. The agent can query: \"show me everything connected to this policy\" or \"who approved this change and what else did they approve.\"\nAdvantage: Excellent for relationship queries and multi-hop reasoning across entities. Deterministic — no hallucination risk for stored facts.\nLimitation: Complex to build and maintain. Requires a clear data model upfront. Best suited for enterprise settings with well-defined entity types. Overkill for most practitioner use cases.\n---\n**5. MCP Resources**\nWhat it is: MCP servers expose resources through a structured three-step pattern — `discover` (what categories exist?), `list` (what items are in this category?), `get` (give me this specific item). The agent navigates on demand, going deeper only where it needs to.\nAdvantage: Highly efficient — the agent only loads what it actually needs. Works naturally with code repos, file systems, APIs, and knowledge bases. No pre-indexing required.\nLimitation: The MCP server must be available and well-structured. Navigation quality depends on how clearly the resource tree is organised. Less suited for fuzzy \"find something relevant\" queries — better for targeted retrieval.\n---\n**Closing bridge:**\n\"In practice, you often combine these. Direct files for the spec you're working on right now. RAG for the company knowledge base. MCP to navigate the codebase. The pattern is always the same: get the *right* information into context at the *right* time.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function KnowledgeRetrievalSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={5} settings={slideSettings}>
      <ContentLayout heading="How Agents Access Knowledge">
        <div className="si-knowledge-retrieval">
          <div className="si-knowledge-retrieval__nodes">
            <LabeledNode icon={FileText} label="Direct Files"      color="orange" shade="light"  border shadow iconSize="5cqw" className="si-knowledge-retrieval__node si-knowledge-retrieval__node--1" />
            <LabeledNode icon={Globe}    label="Web Search"        color="purple" shade="light"  border shadow iconSize="5cqw" className="si-knowledge-retrieval__node si-knowledge-retrieval__node--2" />
            <LabeledNode icon={Database} label="RAG"               color="orange" shade="normal" border shadow iconSize="5cqw" className="si-knowledge-retrieval__node si-knowledge-retrieval__node--3" />
            <LabeledNode icon={Network}  label="Knowledge Graph"   color="purple" shade="normal" border shadow iconSize="5cqw" className="si-knowledge-retrieval__node si-knowledge-retrieval__node--4" />
            <LabeledNode icon={Layers}   label="MCP Resources"     color="orange" shade="dark"   border shadow iconSize="5cqw" className="si-knowledge-retrieval__node si-knowledge-retrieval__node--5" />
          </div>
        </div>
      </ContentLayout>
    </Slide>
  );
}
