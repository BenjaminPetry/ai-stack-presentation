# Storyline

## Narrative Arc

The talk moves the audience from "AI is ChatGPT" to "a coding agent can work on my behalf — I need to try this." It does this by first showing the destination (the opening demo), then building the conceptual stack that explains why it is possible, and finally handing the audience the tools to do it themselves. The arc is: **awe → understanding → mental model → unlock → practice → responsibility → implication**.

The through-line application — a meeting processor that extracts actions, personal context, and meeting notes from transcripts, prepares meeting briefs with live weather data, and creates Jira tickets — is introduced at the start and built up incrementally throughout the session.

## Opening / Hook

Before any slide or explanation, the audience watches a coding agent receive a meeting transcript and, within minutes, produce structured notes, personal context about the counterpart, a meeting prep brief with weather for their location, and a Jira ticket with action items. No manual work. No code written by hand.

The audience should feel a mix of surprise and recognition: *"I have that problem. I didn't know that was already possible."*

## Evolution

The middle sections build the understanding needed to make sense of what they just saw — and to extend it themselves.

**Sections 2–3** establish the foundation: how LLMs actually work (token prediction, strengths, weaknesses), and how a real AI application is assembled from model, interface, tools, and MCP. This dissolves the "ChatGPT is AI" simplification.

**Section 4** introduces the spectrum of interaction patterns — from chat to workflow to agent to assistant — and gives the audience thinking moves and patterns to use immediately. It closes with the AI assistant concept (a reusable system prompt), which reveals the first structural limitation: a system prompt mixes behavioral instructions with project context, and that breaks down the moment two assistants share a project.

**Section 5** resolves that limitation through context engineering: separating what the assistant *is* from what it *knows*. This section introduces rules, skills, commands, and sub-agents as answers to specific, recognizable problems — not as features to memorize. It also draws the LLM vs. deterministic boundary: some parts of a workflow should be scripted, some should be reasoned. The transcript processor is the worked example.

**Section 6** is the practical payoff: the audience builds the meeting processor together. They see commands in use, MCP servers connected (weather, Jira), and tools written with AI assistance. The point is not that they become developers — it is that they can direct an agent to get real things done and show clients what is already possible.

## Resolution / Closing

**Section 7** resets responsibility: agents that call external services introduce real risks. Prompt injection, secret leakage in search calls, and jailbreaking are covered briefly but concretely — especially relevant now that the audience has just used agents themselves.

**Section 8** zooms out: software is becoming cheaper to create and customize. Teams are changing. Clients will ask questions that require a sharper answer than before. The session closes not with a prediction but with a provocation — and an invitation to start experimenting today.

## Section Order

Section definitions (slides, intent, narrative) now live in code, one `*Section.tsx` component per section folder. The folder prefix matches the section number below.

| Order | Folder | Title | Est. Duration |
|---|---|---|---|
| — | `title/` | Title + Pre-title setup | — |
| — | `00-introduction/` | Introduction (speaker intro, audience setup, agenda) | — |
| 1 | `01-how-llms-work/` | How Large Language Models Work | ~9 min |
| 2 | `02-the-ai-stack/` | The AI Stack | ~10 min |
| 3 | `03-interaction-patterns/` | Interaction Patterns | ~13 min |
| 4 | `04-context-engineering/` | Context Engineering | ~13 min |
| 5 | `05-coding-agents-in-practice/` | Coding Agents in Practice | ~20 min |
| 6 | `06-bias-privacy-security/` | Bias, Privacy, and Security | ~5 min |
| 7 | `07-bigger-picture/` | The Bigger Picture | ~8 min |

The opening demo (~7 min) runs live before any slides — no dedicated section folder. See brief for details.
