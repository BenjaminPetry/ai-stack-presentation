source: ChatGPT Deep Research (local file: ~/Downloads/deep-research-report Context Engineering.md)
fetched: 2026-03-23

---

# Context Engineering for Generative AI and Agentic Coding Systems

## Definition and scope of context engineering

"Context engineering" emerged because real-world LLM applications moved from single-turn prompting to multi-step, tool-using agents that accumulate state, evidence, and intermediate artifacts across many turns. In that shift, the dominant engineering problem is less "find the perfect wording" and more "decide what the model should see (and in what shape) at each step."

Across major sources, the shared core idea is **inference-time context curation**:

- Anthropic frames context engineering as strategies to *curate and maintain the optimal set of tokens during inference*, explicitly including more than prompts (e.g., system instructions, tools, external data, and history), because agents generate ever more candidate information to include each step.
- LangChain defines it as building *dynamic systems* that provide the right information and tools, in the right format, so the model can plausibly complete the task.
- Thoughtworks (Technology Radar) defines it as systematic design/optimization of information provided to an LLM during inference, including structuring, selecting, and sequencing prompts, retrieved data, memory, instructions, and environmental signals.
- A recent academic survey formalizes context engineering as systematic optimization of the **information payload** provided at inference time, and explicitly decomposes the space into retrieval/generation, processing, and management (and systems like RAG, memory/tool reasoning, and multi-agent setups).

**Working definition: Context engineering is the discipline of designing the inference-time context pipeline — how instructions, state, evidence, tools, and memories are selected, transformed, and assembled into the limited context window for each model call — to make an agent reliable, efficient, and debuggable.**

Two constraints make this discipline non-trivial even with large context windows: (a) attention and retrieval quality can degrade in long contexts ("lost in the middle" and related long-context failure modes), and (b) cost/latency scale with how much you stuff into the window — so "just paste everything" rarely scales.

## What context engineering contains

Most definitions treat context engineering as an umbrella over **everything that ends up governing what a model can use at inference time**, not just the "prompt text." Practically, that "what the model sees" usually contains a mixture of the following categories.

**Instructional context (behavioral and procedural):** system instructions, reusable rules/guardrails, few-shot exemplars, tool descriptions, output-format constraints, and "skills" (prewritten playbooks) that guide multi-step work.

**Task state and working memory:** conversation history, short-term scratchpads, intermediate plans, partial results, and distilled "session summaries" that keep the agent coherent over long horizons.

**External knowledge (grounding evidence):** retrieved documents (vector/hybrid search, structured DB queries, internal KBs), web search results, and higher-level or structured representations such as knowledge graphs (especially when simple similarity retrieval struggles to "connect the dots").

**Tool affordances and tool feedback:** tool schemas ("what tools exist and how to call them"), selected toolsets (sometimes loaded just-in-time), plus tool outputs (logs, files, test results, API responses) that become part of downstream context.

**Lifecycle, governance, and constraints:** what is allowed to be shown, persisted, or retrieved; how data access is authorized; and how context is compiled from a richer state store into a "working" prompt for each invocation. This is where protocol/connector layers and "context stacks" show up in production systems.

A key point: several sources explicitly treat **prompt engineering as a subset** of context engineering — because prompt wording still matters, but it's only one component of the broader context pipeline.

## What is not part of context engineering and where the boundary gets fuzzy

Because most authoritative definitions explicitly anchor context engineering to **inference-time information design** — "the information provided to the model during inference" and "the tokens included when sampling" — some adjacent activities are best treated as *outside the core scope*, even though they strongly interact with it.

**Not context engineering (core boundary): model training and weight-changing optimization.**
If the goal is to change what the model "knows" by updating parameters (pretraining, fine-tuning, RLHF-style alignment, or other weight updates), that's **model training/finetuning**, not context engineering. Context engineering assumes a (mostly) fixed model and optimizes what you feed it at inference time.

**Also typically not context engineering: product UX by itself.**
UI/UX choices can influence what context is captured, but the UI layer is not automatically "context engineering" unless it is explicitly part of how context is collected/structured/compiled and injected into the model call.

**Fuzzy boundary: evaluation, tracing, and observability.**
Strictly speaking, tracing/evals don't *create* context; they let you inspect and tune the context pipeline. Many practitioners still treat them as part of the discipline because context engineering fails silently without tooling that reveals "what the model actually saw."

**Fuzzy boundary: guardrails and governance.**
If you define guardrails as runtime checks that prevent unsafe tool calls or validate outputs, they're not "context" per se — but they are part of the *context lifecycle and constraints* that determine what the agent can do and which artifacts survive into future steps.

A helpful way to present this in a talk: draw a boundary around **the inference loop** — anything that systematically controls *selection → transformation → assembly* of what goes into (or comes out of) that loop is "in family," while weight updates are "out of family."

## Approaches and systems that implement context engineering

The most research-backed way to structure the landscape is the three-layer decomposition from the context engineering survey: **context retrieval & generation**, **context processing**, and **context management**, which then combine into systems like RAG, memory/tool reasoning, and multi-agent architectures.

**Retrieval and augmentation systems (grounding):**
Retrieval-Augmented Generation (RAG) is the prototypical pattern: retrieve relevant passages from an external "non-parametric memory" (e.g., a vector index) and condition generation on them, originally introduced as a way to improve knowledge-intensive tasks and allow updating/attribution vs purely parametric knowledge.

A key talk point: multiple sources explicitly treat "context engineering" as broader than RAG — it includes retrieval, but also the logic of **what else** goes into the window, and how it is shaped to fit limitations.

**Web search as retrieval augmentation:**
Web search is increasingly a first-class tool for "freshness" and external evidence. OpenAI documents web search as a built-in tool that lets models search the internet and return sourced outputs.

**Knowledge graphs and GraphRAG-style systems:**
Graph-based retrieval aims to fix a classic RAG weakness: similarity search may retrieve nearby snippets but fail at questions needing multi-hop connections or holistic theme extraction. Microsoft Research describes GraphRAG as using an LLM-generated knowledge graph plus clustering/summaries to improve retrieval relevance.

**Context processing (compression, ranking, transformation):**
Once you retrieve (or accumulate) context, you often need to *reshape it* so it is usable and fits. Common processing patterns include summarization, ordering/ranking, and formatting into structured representations before injecting into the next model call.

OpenAI's Agents SDK cookbook gives a concrete production-oriented split for short-term memory management: **trimming** (keep last N turns verbatim) vs **compression/summarization** (replace older history with a structured summary), with explicit discussion of tradeoffs (predictability vs drift/poisoning).

**Context management (lifecycle, state stores, "compiled context"):**
At scale, context becomes a lifecycle problem: you have durable state (memories, artifacts, tool outputs) and you compile a smaller "working context" each step. Google's production multi-agent framing explicitly treats context as a first-class system with architecture, lifecycle, and constraints, and describes a "compiled view" approach: sources (sessions/memory/artifacts) → processors (transforms/compaction) → working context shipped to the LLM.

**Tool ecosystems and just-in-time tool loading:**
Giving models access to many tools creates a new context problem: tool definitions themselves consume tokens, and bloated toolsets increase confusion. Two prominent responses: (a) standardized tool/data connection protocols and (b) tool search / deferred tool loading.

- The Model Context Protocol (MCP) is specified as an open protocol for integrating LLM applications with external data sources/tools, with explicit foregroundding of security and trust considerations.
- OpenAI documents "tool search" as a mechanism to dynamically load tool definitions into context only as needed.
- Anthropic similarly describes advanced tool use mechanisms (including tool search and programmatic tool calling) motivated by reducing context-window pressure.

**Why "bigger context windows" don't eliminate context engineering:**
Even as context windows grow, research and industry reports repeatedly show degradation and failure modes with long inputs: "lost in the middle" positional effects; context-quality sensitivity ("how information is presented"); and the cost/latency spiral of naïvely appending everything.

## Context engineering for coding agents and how they get context

Coding agents are a particularly clear case because "the world" the agent must reason over (a repository + toolchain + issue discussion) is too large and dynamic to paste into a single prompt. A Thoughtworks memo on coding agents highlights that the space of "context configuration features" has expanded rapidly and that concepts like **rules** and **skills** have become foundational in how coding agents are configured.

A rigorous research example is SWE-agent, which shows that **interface design** — the commands available to the agent and the format/conciseness of environment feedback — materially impacts agent performance on software engineering tasks.

Modern coding tools operationalize context engineering through user-manageable "context surfaces," typically including:

**Rules and reusable guidance (persistent instruction context):**
Windsurf explicitly distinguishes manually defined Rules (guiding behavior) from automatically generated Memories, and documents multiple activation modes (always-on vs model-decision vs glob-scoped vs manual), explicitly tying these choices to context-window cost. Cursor documents rules as files created/stored under `.cursor/rules`.

**Skills / playbooks (procedure + progressive disclosure):**
Skills are a direct "context engineering" mechanism: they let you keep a small "index card" (name/description) in the prompt and only load the full procedure + supporting files when needed. Windsurf documents this explicitly as progressive disclosure. Claude Code similarly documents skills as SKILL.md-based extensions.

**Workflows and commands (trajectory-level control):**
Windsurf describes Workflows as manual-only, multi-step markdown procedures invoked via slash commands, contrasting them with Skills (which may be model-invoked). This is effectively "trajectory engineering": shaping *the sequence of steps* and what context is introduced at each step.

**Sub-agents / delegation (context isolation as a scaling strategy):**
Multiple sources surface the same scaling move: isolate subtasks into separate contexts and summarize results back to a lead agent. Thoughtworks' Tech Radar calls out sub-agent architectures as a context management technique for long-horizon tasks.

Anthropic's multi-agent research system describes the lead agent writing a plan to memory to persist context and delegating work to specialized subagents — an explicit example of "write outside the window, then re-load selectively."

OpenAI's Agents SDK documents "handoffs" where one agent delegates to another, implemented as tools (so delegation becomes an explicit, inspectable part of the agent's action space).

**The unifying point for a talk: coding-agent "rules," "skills," "commands," and "sub-agents" are not separate from context engineering — they are concrete mechanisms for controlling the agent's inference-time context** (instructions, tool access, and what gets loaded when).

## A comprehensive way to present the topic in a talk

A slide-friendly framing that stays consistent with both industry definitions and the academic taxonomy is to treat context engineering as **a compiler pipeline for the context window**. The full system has far more information than fits in the window; the context pipeline compiles that rich state into the minimal, highest-signal prompt for the next step.

A practical "map" you can present (and then hang examples on) is:

**Context = Instructions + Task State + Evidence + Tools + Memory → compiled per step.**

If you want to explicitly address the question "Are rules/skills/sub-agents/commands part of context engineering?", the most defensible answer from the literature is:

- **Rules** are *persistent instruction context* with explicit lifecycle/cost tradeoffs (always-on vs selectively loaded).
- **Skills** are *packaged procedural context + resources*, often with progressive disclosure (load full content only when invoked), which is a direct context-window management strategy.
- **Commands/Workflows** are *trajectory-level structure* (forcing step sequences and when to introduce certain context), which fits "context management for long-horizon tasks."
- **Sub-agents (and handoffs)** are *context isolation mechanisms* — one of the cleanest ways to scale beyond a single context window while keeping relevance high.

Short "misconceptions" slide, grounded in evidence:

- **"Just increase context length" is not a full solution**: long-context performance can degrade depending on where relevant information appears, and longer contexts raise cost/latency and can reduce signal density.
- **"RAG = context engineering" is incomplete**: several sources explicitly say context engineering extends beyond retrieval to include ordering, compression, tool access, memory, and multi-agent organization.
- **"Tools are just an add-on" is misleading**: tool definitions and tool outputs compete for tokens; protocols (like MCP) and mechanisms (like tool search) exist largely to control this context pressure.

**Anchor metaphor** (attributed to Andrej Karpathy, widely repeated in practitioner writing): treat the model as CPU and the context window as RAM — context engineering is the "OS" deciding what goes into working memory next. This matches how multiple context-engineering overviews motivate the discipline and aligns with the "compiled context view" used in production agent frameworks.
