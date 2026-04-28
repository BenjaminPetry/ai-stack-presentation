import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import "./TokenizationSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-what-is-a-token",
  purpose: "Explain that LLMs work with tokens rather than whole words, including the idea of special structural tokens.",
  background: "This slide is the conceptual hinge of the section. Once the audience understands that the model works with tokens rather than ideas or whole words, the next-token prediction story becomes much easier to explain honestly.",
  notes: "Start with the sentence as normal text, then reveal the token chips.\nMake the key point explicit: a token is not necessarily a word.\nCall out the special token example because it prepares the audience for later explanations of tool calls, message boundaries, or stopping conditions.",
  type: "content",
};

export const slideSettings: SlideSettings = {};


const TOKENS = [
  { text: "What", tone: "purple" },
  { text: "are", tone: "green" },
  { text: "the", tone: "yellow" },
  { text: "latest", tone: "orange" },
  { text: "news", tone: "blue" },
  { text: "about", tone: "purple" },
  { text: "the", tone: "green" },
  { text: "company", tone: "yellow" },
  { text: "Net", tone: "orange" },
  { text: "light", tone: "purple" },
  { text: "Consulting", tone: "blue" },
  { text: "?", tone: "green" },
  { text: "<END>", tone: "special" }
] as const;

function createSentence(useColor: boolean) {
  return (
    <div
      className={`si-token-slide__tokens si-token-slide__tokens--${useColor ? "color" : "transparent"}`}
    >
      {TOKENS.filter((token) => useColor || token.text !== "<END>").map((token) => (
        <span
          key={`${token.text}-${token.tone}`}
          className={`si-token-slide__chip si-token-slide__chip--${useColor ? token.tone : "transparent"}`}
          // Set style: remove marginRight for "Net", remove marginLeft for "light"
          style={
            token.text === "Net"
              ? { paddingRight: 0 }
              : token.text === "light"
                ? { paddingLeft: 0 }
                : undefined
          }
        >
          {token.text}
        </span>
      ))}
    </div>
  );
}

export function TokenizationSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} className="si-token-slide" totalSteps={3} settings={slideSettings}>
      <ContentLayout heading="Tokens">
        <div className="si-token-slide__canvas">
          {createSentence(false)}
          {createSentence(true)}
        </div>
      </ContentLayout>
    </Slide>
  );
}
