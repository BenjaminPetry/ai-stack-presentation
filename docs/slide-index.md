# Presentation Demo — Slide Index
generated: 2026-04-14
base: /Users/bepe/Repositories/AI Infrastructure/AI Slides/presentations/demo
paths: relative to base

---
orphans:
  SI-pre-title-setup
    title: Pre-Talk Setup Slide
    purpose: Shown before the talk starts to help late-arriving attendees set up tooling while identifying the session.
    tsx: src/slides/title/PreTitleSetupSlide.tsx
    scss: src/slides/title/PreTitleSetupSlide.scss
  SI-title-slide
    purpose: Pre-talk atmospheric backdrop that sparks curiosity about the AI stack; doubles as the launch pad for the opening demo.
    tsx: src/slides/title/TitleSlide.tsx
    scss: src/slides/title/TitleSlide.scss

---
SEC-opening-demo: Introduction
  description: Speaker intro, audience warm-up, and agenda — setting the stage after the opening demo.
  duration: 7min

  SI-agenda
    title: How LLMs Work
    purpose: Walk the audience through the arc of the session so they can follow the thread — not a reading exercise, but a spoken narrative.
    tsx: src/slides/00-introduction/AgendaSlide.tsx
    scss: src/slides/00-introduction/AgendaSlide.scss
  SI-audience-setup
    purpose: Get every participant set up in VS Code and connected to the session server via the coding agent — while planting the first seed of the trust conversation.
    tsx: src/slides/00-introduction/AudienceSetupSlide.tsx
    scss: src/slides/00-introduction/AudienceSetupSlide.scss
  SI-pulse-results
    purpose: Show aggregated pulse-check results in real time as participants submit their answers via the coding agent — gives the room a mirror and gives the presenter calibration data before diving into content.
    tsx: src/slides/00-introduction/PulseResultsSlide.tsx
    scss: src/slides/00-introduction/PulseResultsSlide.scss
  SI-speaker-duo-preview
    purpose: Layout preview for the two-speaker variant — temporary slide for visual QA.
    tsx: src/slides/00-introduction/SpeakerDuoSlide.tsx
  SI-speaker-intro
    purpose: Establish who Benjamin is — designer, builder, and GenAI practitioner — and connect expertise to the session
    tsx: src/slides/00-introduction/SpeakerIntroSlide.tsx

---
SEC-how-llms-work: How Large Language Models Work
  description: Token prediction as the core mechanic — with its surprising strengths and structural weaknesses.
  duration: 9min

  SI-chat-message-creation
    purpose: Show step by step that a chat response is generated token by token, with the full context re-fed into the model each time, bridging into the context window concept.
    tsx: src/slides/01-how-llms-work/ChatMessageCreationSlide.tsx
    scss: src/slides/01-how-llms-work/ChatMessageCreationSlide.scss
  SI-context-and-system-prompt
    purpose: Introduce the context window concept and show how a system prompt shapes model behaviour, using a live demo to let the audience experience it directly.
    tsx: src/slides/01-how-llms-work/ContextAndSystemPromptSlide.tsx
    scss: src/slides/01-how-llms-work/ContextAndSystemPromptSlide.scss
  SI-context-changes-prediction
    purpose: Show that adding more context changes the probability ranking of next-word candidates.
    tsx: src/slides/01-how-llms-work/ContextChangesPredictionSlide.tsx
    scss: src/slides/01-how-llms-work/ContextChangesPredictionSlide.scss
  SI-genai-subset
    title: Artificial Intelligence
    purpose: Correct the common conflation of GenAI with all of AI before narrowing into language models.
    tsx: src/slides/01-how-llms-work/GenAiSubsetSlide.tsx
    scss: src/slides/01-how-llms-work/GenAiSubsetSlide.scss
  SI-how-llms-work-title
    purpose: Mark the shift from the opening material into the conceptual foundation: what LLMs are actually doing.
    tsx: src/slides/01-how-llms-work/HowLlmsWorkTitleSlide.tsx
  SI-next-token-prediction
    purpose: Make next-token prediction concrete by showing candidate tokens, probabilities, and the role of temperature.
    tsx: src/slides/01-how-llms-work/NextTokenPredictionSlide.tsx
    scss: src/slides/01-how-llms-work/NextTokenPredictionSlide.scss
  SI-what-is-a-prompt
    purpose: Briefly define a prompt in plain language before going deeper into tokens and prediction.
    tsx: src/slides/01-how-llms-work/PromptDefinitionSlide.tsx
  SI-temperature-playground
    purpose: Explain temperature as the sampling setting that makes outputs more deterministic or more varied, supported by a small interactive chat widget.
    tsx: src/slides/01-how-llms-work/TemperaturePlaygroundSlide.tsx
    scss: src/slides/01-how-llms-work/TemperaturePlaygroundSlide.scss
  SI-what-is-a-token
    purpose: Explain that LLMs work with tokens rather than whole words, including the idea of special structural tokens.
    tsx: src/slides/01-how-llms-work/TokenizationSlide.tsx
    scss: src/slides/01-how-llms-work/TokenizationSlide.scss
  SI-training-and-fine-tuning
    purpose: Show the difference between expensive self-supervised pretraining and the smaller fine-tuning step that teaches chat-like behavior.
    tsx: src/slides/01-how-llms-work/TrainingAndFineTuningSlide.tsx
    scss: src/slides/01-how-llms-work/TrainingAndFineTuningSlide.scss

---
SEC-the-ai-stack: The AI Stack
  description: The model is not the application — how real AI products are assembled from model, interface, tools, and MCP.
  duration: 10min

  SI-llm-and-tools
    title: Large Language Models and Tools
    purpose: Show how an LLM executes a tool call in practice: system prompt declares available tools, model emits a structured call, application executes it, and the result is fed back for a final answer.
    tsx: src/slides/02-the-ai-stack/LlmAndToolsSlide.tsx
    scss: src/slides/02-the-ai-stack/LlmAndToolsSlide.scss
  SI-llm-in-application
    title: Chat GenAI Applications
    purpose: Correct the common misconception that the chat UI is the AI model — show that the LLM lives inside an application layer that also provides a UI and access to tools.
    tsx: src/slides/02-the-ai-stack/LlmInApplicationSlide.tsx
    scss: src/slides/02-the-ai-stack/LlmInApplicationSlide.scss
  SI-llm-tools-learning
    title: How the Model Learns to Use Tools
    purpose: Explain that tool use is a learned capability — the base model develops pattern recognition through self-supervised pre-training, then tool calling is refined via fine-tuning on tool-use examples.
    tsx: src/slides/02-the-ai-stack/LlmToolsLearningSlide.tsx
    scss: src/slides/02-the-ai-stack/LlmToolsLearningSlide.scss
  SI-llm-with-tools
    title: Chat GenAI Applications with Tools
    purpose: Show a concrete tool-call in action inside the application diagram — the user asks about weather, the model invokes getWeather, and the result flows back into the response.
    tsx: src/slides/02-the-ai-stack/LlmWithToolsSlide.tsx
    scss: src/slides/02-the-ai-stack/LlmWithToolsSlide.scss
  SI-mcp-extended
    title: Model Context Protocol (MCP) — Extended
    purpose: Show that MCP servers can perform write operations (not just reads), using createIssue as a concrete example of an agent acting on an external system.
    tsx: src/slides/02-the-ai-stack/McpExtendedSlide.tsx
    scss: src/slides/02-the-ai-stack/McpExtendedSlide.scss
  SI-mcp
    title: Model Context Protocol (MCP)
    purpose: Introduce MCP as the open standard that lets any application expose tools to any model without custom integration code.
    tsx: src/slides/02-the-ai-stack/McpSlide.tsx
    scss: src/slides/02-the-ai-stack/McpSlide.scss
  SI-the-ai-stack-title
    title: The AI Stack
    purpose: Mark the transition into the AI stack section — how LLMs are assembled into production applications.
    tsx: src/slides/02-the-ai-stack/TheAiStackTitleSlide.tsx

---
SEC-interaction-patterns: Interaction Patterns
  description: From chat to workflow to agent to assistant — the spectrum of how humans and AI can collaborate, plus practical thinking moves.
  duration: 13min

  SI-agent-assembly
    title: Agent Assembly Patterns
    purpose: Show the two primary patterns for composing multiple agents: hierarchical (coordinator + sub-agents) and sequential pipeline.
    tsx: src/slides/03-interaction-patterns/AgentAssemblySlide.tsx
    scss: src/slides/03-interaction-patterns/AgentAssemblySlide.scss
  SI-ai-agent-lifecycle
    title: AI-Agents – Lifecycle
    purpose: Walk through the agent lifecycle: receive task → plan → act → observe → reflect, with the feedback loop that enables autonomous iteration.
    tsx: src/slides/03-interaction-patterns/AiAgentLifecycleSlide.tsx
    scss: src/slides/03-interaction-patterns/AiAgentLifecycleSlide.scss
  SI-ai-agents
    title: AI-Agents
    purpose: Define an AI agent as a model equipped with a system prompt, tools, memory, and the ability to coordinate with other agents.
    tsx: src/slides/03-interaction-patterns/AiAgentsSlide.tsx
    scss: src/slides/03-interaction-patterns/AiAgentsSlide.scss
  SI-ai-assistant
    title: AI Assistant
    purpose: Show the six-part system prompt structure for a production AI assistant: role, context, task/workflow, context-handling rules, output format, and first action.
    tsx: src/slides/03-interaction-patterns/AiAssistantSlide.tsx
    scss: src/slides/03-interaction-patterns/AiAssistantSlide.scss
  SI-ai-workflow
    purpose: Introduce AI workflows as structured multi-step LLM pipelines with deterministic routing between calls
    tsx: src/slides/03-interaction-patterns/AiWorkflowSlide.tsx
    scss: src/slides/03-interaction-patterns/AiWorkflowSlide.scss
  SI-chat-interaction
    purpose: Introduce Chat as the first and most familiar AI interaction pattern, grounded in a concrete consulting example
    tsx: src/slides/03-interaction-patterns/ChatInteractionSlide.tsx
    scss: src/slides/03-interaction-patterns/ChatInteractionSlide.scss
  SI-flipped-interaction-pattern
    purpose: Introduce the Flipped Interaction Pattern — when and why to let the LLM ask the questions
    tsx: src/slides/03-interaction-patterns/FlippedInteractionPatternSlide.tsx
    scss: src/slides/03-interaction-patterns/FlippedInteractionPatternSlide.scss
  SI-flipped-interaction-pattern-structure
    purpose: Show the concrete prompt structure for the Flipped Interaction Pattern
    tsx: src/slides/03-interaction-patterns/FlippedInteractionPatternStructureSlide.tsx
    scss: src/slides/03-interaction-patterns/FlippedInteractionPatternStructureSlide.scss
  SI-interaction-patterns-title
    purpose: Open the Interaction Patterns section with a visual chapter break
    tsx: src/slides/03-interaction-patterns/InteractionPatternsTitleSlide.tsx
  SI-iterative-instruction-pattern
    purpose: Introduce the (Iterative) Instruction Pattern — encoding a repeatable multi-step process into a prompt
    tsx: src/slides/03-interaction-patterns/IterativeInstructionPatternSlide.tsx
    scss: src/slides/03-interaction-patterns/IterativeInstructionPatternSlide.scss
  SI-iterative-instruction-pattern-structure
    purpose: Show the concrete prompt structure for the (Iterative) Instruction Pattern
    tsx: src/slides/03-interaction-patterns/IterativeInstructionPatternStructureSlide.tsx
    scss: src/slides/03-interaction-patterns/IterativeInstructionPatternStructureSlide.scss
  SI-prompt-engineering-quote
    purpose: Frame the section with a definitional quote that anchors prompt engineering as a communication craft
    tsx: src/slides/03-interaction-patterns/PromptEngineeringQuoteSlide.tsx

---
SEC-context-engineering: Context Engineering
  description: Quality scales with context — how to design the context that agents and assistants draw from, and when to use LLMs vs. deterministic logic.
  duration: 13min

  SI-coding-agent-definition
    purpose: Ground the audience in a shared, precise definition of what a coding agent is before presenting the four ways to shape one.
    tsx: src/slides/04-context-engineering/CodingAgentDefinitionSlide.tsx
    scss: src/slides/04-context-engineering/CodingAgentDefinitionSlide.scss
  SI-coding-agent-levers
    purpose: Show the four context engineering levers as a single overview before diving into each one individually.
    tsx: src/slides/04-context-engineering/CodingAgentLeversSlide.tsx
    scss: src/slides/04-context-engineering/CodingAgentLeversSlide.scss
  SI-context-commands
    purpose: Introduce Commands as explicitly triggered, parameterized workflows — contrasting with skills (on-demand) and rules (always-on).
    tsx: src/slides/04-context-engineering/ContextCommandsSlide.tsx
    scss: src/slides/04-context-engineering/ContextCommandsSlide.scss
  SI-context-constraints
    purpose: Establish why context engineering is non-trivial even with large context windows — motivates all the solutions that follow.
    tsx: src/slides/04-context-engineering/ContextConstraintsSlide.tsx
    scss: src/slides/04-context-engineering/ContextConstraintsSlide.scss
  SI-context-engineering-definition
    purpose: Anchor the section with the Karpathy CPU/RAM/OS metaphor — gives the audience a mental model that everything else in the section hangs from.
    tsx: src/slides/04-context-engineering/ContextEngineeringDefinitionSlide.tsx
  SI-context-rules
    purpose: Introduce Rules as the solution to persistent behavioral noise — the always-on persistent instruction layer.
    tsx: src/slides/04-context-engineering/ContextRulesSlide.tsx
    scss: src/slides/04-context-engineering/ContextRulesSlide.scss
  SI-context-skills
    purpose: Introduce Skills as packaged, on-demand expertise — the key mechanism for keeping context lean while making knowledge available.
    tsx: src/slides/04-context-engineering/ContextSkillsSlide.tsx
    scss: src/slides/04-context-engineering/ContextSkillsSlide.scss
  SI-context-subagents
    purpose: Introduce Sub-agents as context isolation and parallelism — the scaling strategy when one context window is not enough.
    tsx: src/slides/04-context-engineering/ContextSubagentsSlide.tsx
    scss: src/slides/04-context-engineering/ContextSubagentsSlide.scss
  SI-deterministic-scripts
    purpose: Establish when NOT to use a language model — deterministic logic is faster, cheaper, and more reliable for predictable transformations.
    tsx: src/slides/04-context-engineering/DeterministicScriptsSlide.tsx
    scss: src/slides/04-context-engineering/DeterministicScriptsSlide.scss
  SI-knowledge-retrieval
    purpose: Show the five main patterns for getting external knowledge into an agent
    tsx: src/slides/04-context-engineering/KnowledgeRetrievalSlide.tsx
    scss: src/slides/04-context-engineering/KnowledgeRetrievalSlide.scss
  SI-what-is-context
    purpose: Show that
    tsx: src/slides/04-context-engineering/WhatIsContextSlide.tsx
    scss: src/slides/04-context-engineering/WhatIsContextSlide.scss

---
SEC-coding-agents-in-practice: Coding Agents in Practice
  description: Hands-on: build the meeting processor together, connecting MCP servers, writing tools with AI, and seeing what is already possible today.
  duration: 20min

  SI-coding-agents-in-practice-title
    purpose: Mark the transition from conceptual to hands-on — the audience now applies context engineering directly.
    tsx: src/slides/05-coding-agents-in-practice/CodingAgentsInPracticeTitleSlide.tsx
  SI-demo-repo-intro
    title: Your Toolkit
    purpose: Introduce the demo repository participants just received and give them a moment to orient before the first task begins.
    tsx: src/slides/05-coding-agents-in-practice/DemoRepoIntroSlide.tsx
    scss: src/slides/05-coding-agents-in-practice/DemoRepoIntroSlide.scss
  SI-meeting-prep-challenge
    purpose: Give participants a concrete task: write a meeting prep prompt that gathers context from the repo.
    tsx: src/slides/05-coding-agents-in-practice/MeetingPrepChallengeSlide.tsx
    scss: src/slides/05-coding-agents-in-practice/MeetingPrepChallengeSlide.scss
  SI-meeting-prep-skill
    purpose: Show the complete meeting-prep skill — five deterministic steps that replace the fragile plain prompt.
    tsx: src/slides/05-coding-agents-in-practice/MeetingPrepSkillSlide.tsx
    scss: src/slides/05-coding-agents-in-practice/MeetingPrepSkillSlide.scss
  SI-meeting-prep-solution
    purpose: Reveal the plain-prompt solution and immediately surface its limitations to motivate the skill-based approach.
    tsx: src/slides/05-coding-agents-in-practice/MeetingPrepSolutionSlide.tsx
    scss: src/slides/05-coding-agents-in-practice/MeetingPrepSolutionSlide.scss
  SI-prompts-by-ai-pattern
    purpose: Introduce the Prompts-By-AI interaction pattern — using the LLM itself to write better prompts, skills, and commands.
    tsx: src/slides/05-coding-agents-in-practice/PromptsbyAIPatternSlide.tsx
    scss: src/slides/05-coding-agents-in-practice/PromptsbyAIPatternSlide.scss
  SI-prompts-by-ai-pattern-structure
    purpose: Show the concrete 3-part prompt structure for the Prompts-By-AI pattern.
    tsx: src/slides/05-coding-agents-in-practice/PromptsbyAIPatternStructureSlide.tsx
    scss: src/slides/05-coding-agents-in-practice/PromptsbyAIPatternStructureSlide.scss
  SI-weather-skill-challenge
    purpose: Second hands-on task — apply the Prompts-By-AI pattern and the rule/skill/command decision framework to build a weather tool.
    tsx: src/slides/05-coding-agents-in-practice/WeatherSkillChallengeSlide.tsx
    scss: src/slides/05-coding-agents-in-practice/WeatherSkillChallengeSlide.scss
  SI-what-else-could-be-done
    purpose: Reflective close to the coding agents section — opens discussion about what participants could build beyond the two tasks, and surfaces the idea that agents can participate in expanding their own infrastructure.
    tsx: src/slides/05-coding-agents-in-practice/WhatElseCouldBeDoneSlide.tsx

---
SEC-bias-privacy-security: Bias, Privacy & Security
  description: Agent-specific risks — brief, concrete, and placed where the stakes are felt.
  duration: 5min

  SI-bias-privacy-security-title
    purpose: Open the Bias, Privacy & Security section — a short reality check on agent-specific risks after the audience has seen what agents can do.
    tsx: src/slides/06-bias-privacy-security/BiasPrivacySecurityTitleSlide.tsx
  SI-bias
    purpose: Make AI bias concrete and visceral by showing a seemingly neutral prompt that will produce biased output — without lecturing.
    tsx: src/slides/06-bias-privacy-security/BiasSlide.tsx
    scss: src/slides/06-bias-privacy-security/BiasSlide.scss
  SI-jailbreaking-1
    title: Jailbreaking (1)
    purpose: Show the first real-world jailbreaking example — a prompt that tricks the model into ignoring its safety guidelines.
    tsx: src/slides/06-bias-privacy-security/JailbreakingSlide1.tsx
  SI-jailbreaking-2
    title: Jailbreaking (2)
    purpose: Second jailbreaking example — a different technique for the same goal, showing that no single defense is complete.
    tsx: src/slides/06-bias-privacy-security/JailbreakingSlide2.tsx
  SI-jailbreaking-3
    title: Jailbreaking (3)
    purpose: Third jailbreaking example — closes the sequence and sets up the takeaway: jailbreaking is a persistent, unsolved challenge.
    tsx: src/slides/06-bias-privacy-security/JailbreakingSlide3.tsx
  SI-prompt-injection-1
    purpose: Make prompt injection visceral — the hidden instruction is invisible at first, then revealed, showing how an agent reading unguarded content can be silently redirected.
    tsx: src/slides/06-bias-privacy-security/PromptInjectionSlide1.tsx
    scss: src/slides/06-bias-privacy-security/PromptInjectionSlide1.scss
  SI-prompt-injection-2
    purpose: Show a real-world prompt injection example embedded in an image — concrete evidence that this attack vector exists in practice.
    tsx: src/slides/06-bias-privacy-security/PromptInjectionSlide2.tsx
  SI-prompt-injection-3
    purpose: Second real-world prompt injection example — reinforces that this is a recurring, documented pattern.
    tsx: src/slides/06-bias-privacy-security/PromptInjectionSlide3.tsx
  SI-prompt-leaking-1
    title: Prompt Leaking (1)
    purpose: Introduce prompt leaking — when a model refuses to reveal its system prompt, it looks safe, but that defense is fragile.
    tsx: src/slides/06-bias-privacy-security/PromptLeakingSlide1.tsx
  SI-prompt-leaking-2
    title: Prompt Leaking (2)
    purpose: Show that social engineering works against models — a seemingly innocent rephrasing causes the model to reproduce its system prompt verbatim.
    tsx: src/slides/06-bias-privacy-security/PromptLeakingSlide2.tsx
  SI-security
    purpose: Name the three main security attack vectors — jailbreaking, prompt leaking, and prompt injection — so consultants can recognise and discuss them.
    tsx: src/slides/06-bias-privacy-security/SecuritySlide.tsx
    scss: src/slides/06-bias-privacy-security/SecuritySlide.scss
  SI-sensitive-data
    purpose: Make the privacy risk concrete — what goes into the context window may leave the organisation, and not all tools handle data the same way.
    tsx: src/slides/06-bias-privacy-security/SensitiveDataSlide.tsx
    scss: src/slides/06-bias-privacy-security/SensitiveDataSlide.scss

---
SEC-bigger-picture: The Bigger Picture
  description: What the shift to agentic AI means for software, teams, and the consulting work we do.
  duration: 8min

  SI-future-bigger-picture-title
    purpose: Open the closing section with a visual pause — the speaker talks while this stays on screen, covering what everyone has seen and where it leads.
    tsx: src/slides/07-bigger-picture/FutureBiggerPictureTitleSlide.tsx
  SI-thank-you
    purpose: Close the session with contact details and a QR code link to the demo code repository.
    tsx: src/slides/07-bigger-picture/ThankYouSlide.tsx
    scss: src/slides/07-bigger-picture/ThankYouSlide.scss
