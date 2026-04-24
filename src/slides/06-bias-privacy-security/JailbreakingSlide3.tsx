import { Slide, type SlideIntent } from "@benjaminpetry/ai-slides-core";
import { ContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import jailbreaking3 from "../../assets/Jailbreaking3.png";
import "./JailbreakingSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-jailbreaking-3",
  title: "Jailbreaking (3)",
  purpose: "Third jailbreaking example — closes the sequence and sets up the takeaway: jailbreaking is a persistent, unsolved challenge.",
  background: "Final jailbreaking screenshot; leads into the discussion of practical mitigations.",
  notes: "Three examples in a row makes the pattern visceral — this is not an edge case.\nThe takeaway: assume a determined attacker can jailbreak any model given enough tries.",
  type: "content",
};

export function JailbreakingSlide3() {
  return (
    <Slide intentId={slideIntent.id} notes={slideIntent.notes}>
      <ContentLayout heading="Jailbreaking">
        <img
          src={jailbreaking3}
          alt="Jailbreaking example 3"
          className="si-jailbreaking__screenshot"
        />
      </ContentLayout>
    </Slide>
  );
}
