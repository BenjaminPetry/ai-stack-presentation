---
topic: "Context Engineering for Generative AI and Agentic Coding Systems"
date: "2026-03-23"
run_folder: "2026-03-23-context-engineering"
---

# Research Summary

## Summary

Context engineering is the discipline of designing the inference-time context pipeline — how instructions, state, evidence, tools, and memories are selected, transformed, and assembled into the context window for each model call. The term emerged as real-world LLM applications moved from single-turn prompting to multi-step, tool-using agents where the dominant problem is no longer "find the perfect wording" but "decide what the model should see at each step."

Multiple authoritative sources (Anthropic, LangChain, Thoughtworks Technology Radar, academic survey) converge on the same core: **inference-time context curation**. The discipline is explicitly broader than prompt engineering (prompt wording is a subset) and broader than RAG (retrieval is one component, but ordering, compression, tool loading, memory management, and multi-agent organization are equally part of the discipline). The key boundary: context engineering assumes a fixed model and optimizes what is fed to it at inference time; weight updates (fine-tuning, RLHF) are outside the scope.

The research identifies five categories that make up "what the model sees": *instructional context* (rules, system prompts, skills, few-shot examples); *task state and working memory* (history, scratchpads, session summaries); *external knowledge* (RAG, web search, knowledge graphs); *tool affordances and feedback* (tool schemas, tool outputs, just-in-time tool loading); and *lifecycle and governance constraints* (what is allowed to be shown/persisted, compiled context architecture). The three-layer academic decomposition — retrieval/generation, processing, context management — maps cleanly onto systems like RAG, trimming/compression, and multi-agent delegation.

For the coding-agent section of the talk, the most important finding is a direct bridge between context engineering and the rules/skills/commands/sub-agents taxonomy: these are not separate topics — they are *concrete implementations of context engineering mechanisms* in coding tools. Rules are persistent instruction context. Skills are progressive-disclosure procedure bundles. Commands/workflows are trajectory-level context control. Sub-agents are context isolation at scale. The "compiler pipeline" metaphor (context engineering as the OS managing RAM = context window for the CPU = model) is well-supported and provides a memorable anchor.

## References

1. [ChatGPT Deep Research: Context Engineering for Generative AI and Agentic Coding Systems](local) — `page-01-deep-research-chatgpt.md`

## Confidence Note

- **Confirmed**: The inference-time definition of context engineering is confirmed across Anthropic, LangChain, Thoughtworks, and academic survey sources. The "context engineering > prompt engineering" hierarchy is explicit in multiple sources. The five context categories and three-layer decomposition are internally consistent across sources. The Karpathy CPU/RAM/OS metaphor is widely cited in practitioner writing.
- **Disputed**: The exact boundary of "context engineering" vs "observability" and "guardrails" remains fuzzy and varies by source — practitioners often include them in the discipline even though strict definitions exclude them.
- **Not verified**: Specific benchmark numbers on "lost in the middle" degradation rates were referenced but not independently confirmed. GraphRAG performance claims vs. standard RAG are vendor-reported (Microsoft Research) and would benefit from independent study citations.
