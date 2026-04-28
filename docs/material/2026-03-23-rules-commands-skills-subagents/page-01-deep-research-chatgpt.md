source: ChatGPT Deep Research (local file: ~/Downloads/deep-research-report Rules Commands Skills Subagents.md)
fetched: 2026-03-23

---

# Rules, commands, skills, and sub‑agents in coding agents

## Why the definitions feel fuzzy

Across modern coding agents, the *same words* refer to different layers of the "agent harness" (instruction layer vs workflow layer vs execution controls), which is why practitioners keep talking past each other. For example, in Codex "rules" are *execution-policy rules* that control which shell commands can run outside the sandbox, implemented as `.rules` files (Starlark) and evaluated against command prefixes. In Cursor, "Rules" are *prompt-level project instructions* meant to shape how the agent works with your codebase, and they sit alongside Skills and Commands as ways of customising behaviour.

A second reason: most "rules" in coding agents are not enforced configuration in the traditional sense (like a compiler flag). They are *context* that the model is expected to follow. Claude Code is unusually explicit about this: its persistent instruction systems load at the start of the conversation, but Claude "treats them as context, not enforced configuration," so contradictions or excessive length reduce adherence. Cursor's community has similarly noted that "rules" can behave like "guidelines" and that the agent may decide relevance or skip them depending on how they're injected/activated.

Finally, the ecosystem is converging on *portable artefacts* (notably the Agent Skills specification), which changes the meaning of "commands" and "skills" over time. Claude Code explicitly states that custom commands have been merged into skills, and that `/…` invocation is now largely a *skill mechanism* (built-ins aside). This kind of consolidation is exactly the dynamic you were sensing in Cursor, even though the details differ.

## Definitive working definitions for a consultant-friendly AI stack

Below is a set of *tool-agnostic* definitions you can use on stage, designed to survive vendor naming drift. They're grounded in how the major tools implement and describe these concepts, but phrased in a way that stays stable.

A **rule** is *persistent guidance* injected into the agent's context to shape behaviour: conventions, constraints, "how we do things here," and pointers to canonical examples. Cursor explicitly frames rules as "always-on context" that the agent sees at the start of every conversation. Claude Code similarly supports project rules scoped by path patterns under `.claude/rules/` so they load only when matching files are involved (reducing noise). Gemini Code Assist agent mode uses a `GEMINI.md` (or `AGENT.md` in some IDEs) "context file" for "rules, style guide information, or context."

A **command** is an *explicitly-invoked workflow trigger* (often slash-based) that packages a repeatable procedure ("do this specific job now"). Cursor's own best-practices guide describes storing commands as markdown files in `.cursor/commands/` for workflows you run frequently, and notes the agent can also use those commands autonomously once they exist (so "command" ≠ "manual-only" in Cursor). Codex also uses slash commands heavily, but in Codex CLI they are primarily *session-control operations* (model, permissions, plan mode, etc.), distinct from "skills". Gemini Code Assist exposes a small set of `/` commands in agent mode (for example listing tools and MCP servers) and explicitly ties them to Gemini CLI command availability.

A **skill** is a *packaged capability* that can be loaded on demand, usually with metadata describing when to use it, and optionally with scripts/templates/references. The Agent Skills open standard defines a skill as a directory containing `SKILL.md` (required) and optional `scripts/`, `references/`, and `assets/`, with progressive disclosure: metadata first, full instructions only when activated. Codex highlights this progressive disclosure model explicitly as the reason skills reduce context bloat. Claude Code states its skills follow the Agent Skills standard and adds controls such as disabling model invocation, restricting tools, and running a skill in an isolated subagent context.

A **sub-agent** is a delegated agent instance with its own context window and (often) its own tool permissions and model settings, used to isolate noisy work, run parallel investigations, or enforce tighter constraints. Claude Code defines subagents as specialised assistants with their own context windows, custom system prompts, and tool/perms, and describes automatic delegation to built-in subagents like Explore and Plan. Codex frames subagents as a workflow to avoid "context pollution/rot" by moving noisy exploration/test/log work off the main thread and returning summaries instead; importantly, Codex says it should not spawn subagents automatically and does so only when you explicitly ask.

One extra definition you'll likely want in your talk because it prevents category errors:

An **execution rule** (or **policy rule**) is *not* a prompt rule; it is a control-plane constraint on tool execution. Codex "Rules" are exactly this: rules controlling which commands can run outside the sandbox, with allow/prompt/forbid decisions and safeguards like splitting safe compound shell scripts. Gemini Code Assist has a comparable control plane via `coreTools` and `excludeTools`, including command-level restrictions like allowlisting `ShellTool(ls -l)` or blocking `ShellTool(rm -rf)`.

## How people decide what to use

In practice, teams decide based on four axes: **persistence**, **activation**, **context cost**, and **risk containment**. That decision logic is visible directly in vendor guidance: Cursor recommends rules only for essentials and encourages adding them when you see repeated mistakes; skills load dynamically "when relevant" to keep context clean; and commands are ideal for repeated workflows. Claude Code makes the same trade-off explicit: put always-needed instructions into CLAUDE.md / `.claude/rules/`, and use skills when the instructions don't need to be in context all the time. Codex positions AGENTS.md as "durable project guidance" and skills as reusable workflows/domain expertise, again separating always-on from on-demand.

A robust "when to use what" framework you can present is:

Use **rules** when the instruction is an *invariant* (you want it to bias almost every relevant action): coding standards, repo conventions, "run typecheck after edits," "don't introduce new deps without approval," canonical examples.

Use **commands** when you need a *repeatable, named workflow* that someone consciously triggers ("run my PR workflow," "do a review pass," "create an issue fix PR"). Cursor provides concrete examples like `/review` and `/update-deps`, stored as markdown in `.cursor/commands/`.

Use **skills** when you want *optional expertise* or a *procedural playbook* that is too long/rare to live in always-on rules, and where on-demand loading is valuable. This is the central premise of the Agent Skills standard (progressive disclosure, metadata-driven activation).

Use **sub-agents** when you need *isolation* (to prevent the main thread from filling with logs/notes), *parallelism*, or *tighter capability boundaries*.

Use **execution rules / tool allowlists** when the risk is about *what the agent is allowed to do*, not what you want it to do.

**Slide-friendly heuristic: Invariants → Rules. Repeatable tasks → Commands. Optional expertise → Skills. Isolation/parallelism → Subagents. Safety boundaries → Execution rules / tool controls.**

## Cursor rule types and whether manual rules "became commands"

Cursor historically had `.cursorrules`, then introduced richer project rules under `.cursor/rules/` with frontmatter, and (as of March 2026) Cursor community posts describe `.cursorrules` as legacy and "planned to be deprecated," with a recommended migration to `.cursor/rules/*.mdc`.

Cursor's "rule types" are best understood as **activation modes**, not different semantic categories: Always Apply, Apply Intelligently (agent decides based on description), Apply to Specific Files (via glob patterns), and Apply Manually (via `@` mentions).

Even if manual rules are still supported, the ecosystem trend is "workflow things become slash-invoked artefacts now living under Skills/Commands, while rules shrink to essentials."

The strongest evidence for genuine consolidation is on the Claude Code side: "Custom commands have been merged into skills" and `.claude/commands/*` and `.claude/skills/*/SKILL.md` both create the same `/deploy` style entry (with skills providing additional capabilities like tool control and supporting files).

## Tool-by-tool comparison of the primitives

### Claude Code

Claude Code exposes "persistent instructions" primarily via `CLAUDE.md` plus `.claude/rules/` for modular/path-specific rules, alongside auto memory. It is also explicit that this material is context, not enforced configuration, so you manage length, conflicts, and scope for adherence.

For skills, Claude Code uses `SKILL.md` (Agent Skills standard) and supports both auto-loading based on description and explicit invocation via `/skill-name`; it also provides controls like disabling model invocation, restricting tools, and running a skill in a forked subagent context. Crucially for the taxonomy story: Claude Code states "custom commands have been merged into skills."

Subagents are first-class: they have their own context windows, custom system prompts, tool access controls, and can be delegated to automatically based on description; Claude includes built-in Explore and Plan subagents.

### Codex

Codex separates "project guidance" from skills and from security rules more explicitly than most tools. It uses `AGENTS.md` as durable project instructions, with a documented discovery/precedence chain across global and directory scopes and a size cap for combined guidance (default 32 KiB).

Skills are defined as directories containing `SKILL.md` plus optional scripts and references, with progressive disclosure: Codex loads skill metadata first, then loads full instructions only when the skill is activated.

Codex subagents are positioned as a deliberate solution to context pollution/rot. Codex says it should not spawn subagents automatically and should only do so when you explicitly ask for parallel agent work.

Codex's "Rules" are *execution rules* controlling shell commands outside the sandbox, with allow/prompt/forbidden decisions.

### Cursor

Cursor differentiates *static* vs *dynamic* artefacts in an unusually slide-ready way: "Rules" for static context, and "Skills" for dynamic capabilities loaded when relevant.

Cursor rule activation modes (always, agent-decided, glob-scoped, manual) are frequently discussed in the community; as of March 2026 there's evidence manual-only remains supported but may be inconsistently exposed in UI. Cursor also indicates that Agent Skills may be limited to a nightly channel (at least per the January 2026 best-practices guide).

Cursor additionally supports `AGENTS.md` as a plain-markdown alternative for project instructions.

### Gemini and Google's coding agent ecosystem

Google's coding-agent story is centred on Gemini Code Assist "agent mode" inside IDEs. Instead of "rules" UI, Gemini Code Assist uses **context files**: in VS Code you create `GEMINI.md` at global, project, or subdirectory scopes.

On the control-plane side, Gemini offers `coreTools` and `excludeTools` to restrict which tools (and even which tool commands) an agent can run.

## What to look out for when using these constructs

The biggest operational mistake teams make is treating prompt-layer artefacts — rules, skills, command templates — as if they were enforcement. Claude Code explicitly warns that contradictions across instruction sources can cause arbitrary behaviour.

The second mistake is letting always-on context grow until it becomes "prompt sludge". The whole point of skills' progressive disclosure is to keep metadata always available while loading detailed instructions only when needed.

The third mistake is mixing up *delegation* with *workflow packaging*. Subagents solve a different problem than skills: they isolate context and can be parallelised, but they introduce coordination cost.

Finally, autonomy without control-plane constraints is where the serious risk lives: Codex's `.rules` system exists to prevent dangerous commands from being smuggled in, and Gemini Code Assist warns that in agent mode there may be no undo for changes made to resources outside the IDE.

### Slide-ready cheat sheet

**Rules**: smallest possible set of always-needed constraints and pointers; scope by path/glob if supported; keep them easy to maintain.
**Commands**: named, explicit, repeatable workflows; ideal for high-frequency tasks; prefer when you need reliable activation.
**Skills**: optional expertise + procedural playbooks with progressive disclosure; use when the "how-to" is long or specialised; lock down auto-invocation for risky operations.
**Sub-agents**: isolation + parallelism + capability bounds; use to prevent context pollution, run research/test/log analysis, or split independent threads; be cautious with parallel editing.
**Execution rules / tool controls**: safety boundaries (what the agent can do) rather than preferences (what you want it to do).

### Reference links

```
Claude Code
- https://code.claude.com/docs/en/memory
- https://code.claude.com/docs/en/skills
- https://code.claude.com/docs/en/sub-agents

Codex
- https://developers.openai.com/codex/guides/agents-md/
- https://developers.openai.com/codex/skills/
- https://developers.openai.com/codex/concepts/subagents/
- https://developers.openai.com/codex/rules/

Cursor
- https://cursor.com/blog/agent-best-practices

Gemini Code Assist agent mode
- https://developers.google.com/gemini-code-assist/docs/use-agentic-chat-pair-programmer

Open standards
- https://agentskills.io/specification
- https://agents.md/
```
