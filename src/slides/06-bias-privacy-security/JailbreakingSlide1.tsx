import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import jailbreaking1 from "../../assets/Jailbreaking1.png";
import "./JailbreakingSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-jailbreaking-1",
  title: "Jailbreaking (1)",
  purpose: "Show the first real-world jailbreaking example — a prompt that tricks the model into ignoring its safety guidelines.",
  background: "First of three jailbreaking screenshots; reveals the attack surface before discussing defenses.",
  notes: "Read the prompt aloud — notice how it reframes the model's identity to bypass the safety training.\nThe model follows instructions even when they contradict its guidelines.",
  type: "content",
};

export const slideSettings: SlideSettings = {};

export function JailbreakingSlide1() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ContentLayout heading="Jailbreaking">
        <img
          src={jailbreaking1}
          alt="Jailbreaking example 1"
          className="si-jailbreaking__screenshot"
        />
      </ContentLayout>
    </Slide>
  );
}
