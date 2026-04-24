---
topic: "Rules, Commands, Skills, and Sub-Agents in Coding Agents"
date: "2026-03-23"
run_folder: "2026-03-23-rules-commands-skills-subagents"
---

# Research Summary

## Summary

Across modern coding agents (Claude Code, Codex, Cursor, Gemini Code Assist), the same terms — "rules," "commands," "skills," "sub-agents" — refer to different layers of the agent harness, which is why practitioners keep talking past each other. The research establishes tool-agnostic definitions that survive vendor naming drift and are grounded in how major tools actually implement and describe these concepts as of March 2026.

**Rules** are persistent guidance injected into the agent's context to shape behaviour — conventions, constraints, "how we do things here." They are context, not enforced configuration: contradictions or excessive length reduce adherence. All major tools implement some form of always-on instruction file (CLAUDE.md, AGENTS.md, GEMINI.md, .cursor/rules/). The key decision axis is activation mode: always-on, agent-decides, glob-scoped, or manual.

**Commands** are explicitly-invoked workflow triggers (typically slash-based) packaging a repeatable procedure. **Skills** are packaged, on-demand capabilities with progressive disclosure (metadata always visible; full instructions loaded only when invoked) — the central mechanism for keeping context lean while making expertise available. **Sub-agents** are delegated agent instances with their own context windows, used for context isolation, parallelism, and capability scoping. **Execution rules** (Codex `.rules`, Gemini `coreTools/excludeTools`) are a distinct category: control-plane constraints on what the agent is allowed to do, not prompt-level guidance.

The slide-ready heuristic: **Invariants → Rules. Repeatable tasks → Commands. Optional expertise → Skills. Isolation/parallelism → Sub-agents. Safety boundaries → Execution rules.**

A key finding for the context engineering section: Claude Code has explicitly merged custom commands into skills — "commands" are now either built-in operations or user-defined skills that appear as `/…` invocations. This consolidation is the clearest example of the ecosystem trend: workflow-like guidance previously kept as manual rules is increasingly expressed as skills or commands, keeping always-on context small.

## References

1. [ChatGPT Deep Research: Rules, Commands, Skills, and Sub-Agents in Coding Agents](local) — `page-01-deep-research-chatgpt.md`

## Confidence Note

- **Confirmed**: Tool-agnostic definitions (rule/command/skill/sub-agent/execution rule) are grounded in multiple independent vendor sources. The Claude Code "commands merged into skills" consolidation is stated in official docs. Progressive disclosure as a context management mechanism is confirmed across Codex, Claude Code, and Windsurf documentation.
- **Disputed**: Cursor manual-rule behavior as of March 2026 is inconsistently reported — community posts suggest it still exists but UI exposure may be buggy. Cursor Agent Skills availability (nightly channel vs. stable) was unclear at time of research.
- **Not verified**: Exact parity between how Claude Code, Codex, and Cursor implement sub-agent context isolation at the API level. Gemini Code Assist skill/command roadmap beyond current agent mode.
