import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { BrandBox, ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import { LlmMiniChat } from "@benjaminpetry/ai-slides-widgets";
import "./AiAssistantSlide.scss";

const NETLIGHT_SYSTEM_PROMPT = `You are a helpful assistant for Netlight consultants. Answer concisely and practically.

KNOWLEDGE
ES – Engagement Search: Summarises the way Netlight searches for and selects engagements according to Netlight's high quality standards.
EC – Engagement Coach: Senior Netlighter associated to an engagement, helping the team maintain global perspectives, including delivery quality, personal and client development, ensuring we grow with every engagement and make real impact.
EM – Engagement Management: All that we do to attract and develop our engagement in our clients' challenges. Includes Perfect Match and One Netlight business.
TS – Talent Search: Summarises the way Netlight searches for and selects talented individuals according to Netlight's high quality standards.`;

const SECTIONS = [
  { key: "role",    label: "Role",                   text: "You are [assistant's role]",                        step: 2 },
  { key: "context", label: "Context",                 text: "[Provide relevant context]",                        step: 3 },
  { key: "task",    label: "Task / Workflow",          text: "[Describe the steps the assistant should do]",      step: 4 },
  { key: "rules",   label: "Context-Handling Rules",  text: "[Describe rules how to deal with context]",         step: 5 },
  { key: "format",  label: "Output Format",            text: "[Describe your desired format]",                    step: 6 },
  { key: "action",  label: "First Action",             text: "[Start with step 1]",                               step: 7 },
];

export const slideIntent: SlideIntent = {
  id: "SI-ai-assistant",
  title: "AI Assistant",
  purpose: "Show the six-part system prompt structure for a production AI assistant: role, context, task/workflow, context-handling rules, output format, and first action.",
  background: "Makes the assistant pattern concrete and actionable — the audience sees exactly what goes in each section before the live demo.",
  notes: "Walk through each section as it appears.\nRole: who the assistant is — anchors the persona.\nContext: the knowledge it has access to.\nTask/workflow: the steps it should follow.\nContext-handling rules: how to handle edge cases and off-topic questions.\nOutput format: what the response looks like.\nFirst action: the opening move — usually 'greet and ask for the task'.\nThe right panel shows a live demo with real Netlight context loaded.",
  type: "content",
};

export const slideSettings: SlideSettings = {};

export function AiAssistantSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} totalSteps={8} settings={slideSettings}>
      <ContentLayout heading="AI Assistant">
        <div className="si-ai-assistant">

          {/* System Prompt template — animated section by section */}
          <BrandBox color="blue" shade="light" border className="si-ai-assistant__box si-ai-assistant__step--1">
            <span className="si-ai-assistant__box-header">System Prompt</span>
            {SECTIONS.map(({ key, label, text, step }) => (
              <div key={key} className={`si-ai-assistant__section si-ai-assistant__step--${String(step)}`}>
                <span className="si-ai-assistant__section-label">{label}</span>
                <span className="si-ai-assistant__section-text">{text}</span>
              </div>
            ))}
          </BrandBox>

          {/* Live demo — Netlight assistant with knowledge pre-loaded */}
          <div className="si-ai-assistant__demo si-ai-assistant__step--8">
            <LlmMiniChat
              showSystemPrompt
              initialSystemPrompt={NETLIGHT_SYSTEM_PROMPT}
              initialInput="What does ES mean?"
              storageKey="ai-assistant-demo"
            />
          </div>

        </div>
      </ContentLayout>
    </Slide>
  );
}
