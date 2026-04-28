import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageSectionTitleLayout } from "@benjaminpetry/ai-slides-template-netlight";
import biggerPictureBg from "../../assets/bigger-picture-section-bg.png";

export const slideIntent: SlideIntent = {
  id: "SI-future-bigger-picture-title",
  purpose: "Open the closing section with a visual pause — the speaker talks while this stays on screen, covering what everyone has seen and where it leads.",
  notes: "\"You've now seen what coding agents can do. You've seen how context engineering changes what's possible.\"\n\"Let me zoom out. Because what we have today is the worst it will ever be. These models are getting better, faster, cheaper — and that changes something fundamental.\"\n\"When software creation becomes cheap, what happens to software as a business model?\"\nExamples:\nSpotify — value is the catalogue, network, and taste graph, not the app itself\nDropbox — value was the sync reliability and ecosystem lock-in, not the file transfer code\nCalendly — value **is** the software; if building a booking tool takes an afternoon, that's a different proposition\n\"We will see some business models that no longer hold. Companies will have to ask: where is our value, really?\"\nTransition: \"And this also changes what roles look like — which is what I want to close with.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function FutureBiggerPictureTitleSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ImageSectionTitleLayout title="The Bigger Picture" imageSrc={biggerPictureBg} />
    </Slide>
  );
}
