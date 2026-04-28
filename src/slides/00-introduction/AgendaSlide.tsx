import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import agendaBg from "../../assets/agenda-bg.png";
import "./AgendaSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-agenda",
  purpose: "Walk the audience through the arc of the session so they can follow the thread — not a reading exercise, but a spoken narrative.",
  background: "Placed right after the pulse check results so the room moves from self-orientation (who's here) to content-orientation (what we'll cover). The numbered list with subtitles gives both a title and a one-line framing for each section, helping participants follow the spoken narrative. Items reveal one by one as the speaker walks through them.",
  notes: "Walk through the agenda as a narrative, not a list. Reveal each item as you talk to it:\n*\"We start by understanding how the models actually work — what they do under the hood.\"*\n*\"Then we look at what exists around the model that makes it more powerful — the stack of tools, interfaces, and connections on top.\"*\n*\"From there we explore the different patterns for how you can interact with AI — from chat all the way to autonomous agents.\"*\n*\"That brings us to the two biggest practical challenges. First: context engineering — because quality scales with the quality of context you provide. Second: coding agents in practice — where we'll actually build something together, so you leave with a concrete experience, not just theory.\"*\n*\"And then we close with the bigger picture: what all of this means for the work we do as consultants, and where things are heading.\"*\nKeep the tone forward-moving. The goal is that by the end of this slide, participants feel like they understand the logic of the session — not just the list of topics.",
  type: "structure",
};

export const slideSettings: SlideSettings = {};


const SECTIONS = [
  { title: "How LLMs Work", subtitle: "Token prediction — strengths and limits" },
  { title: "The AI Stack", subtitle: "Model, interface, tools, and MCP" },
  { title: "Interaction Patterns", subtitle: "Chat → workflow → agent → assistant" },
  { title: "Context Engineering", subtitle: "Designing the context that scales quality" },
  { title: "Coding Agents in Practice", subtitle: "Hands-on: build it together" },
  { title: "Bias, Privacy & Security", subtitle: "The risks worth knowing" },
  { title: "The Bigger Picture", subtitle: "What this means for consulting work" },
];

export function AgendaSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={SECTIONS.length} settings={slideSettings}>
      <ImageContentLayout
        heading="Agenda"
        imageSrc={agendaBg}
        imageAlt="Mountain landscape"
        imageFocusXPercent={60}
        imagePosition="left"
      >
        <ol className="si-agenda__list">
          {SECTIONS.map((s, i) => (
            <li key={i} className="si-agenda__item">
              <span className="si-agenda__number">{String(i + 1).padStart(2, "0")}</span>
              <div className="si-agenda__content">
                <span className="si-agenda__title">{s.title}</span>
                <span className="si-agenda__subtitle">{s.subtitle}</span>
              </div>
            </li>
          ))}
        </ol>
      </ImageContentLayout>
    </Slide>
  );
}
