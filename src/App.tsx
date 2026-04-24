import { SlideApp } from "@benjaminpetry/ai-slides-core";
import { NetlightThemeProvider } from "@benjaminpetry/ai-slides-template-netlight";
import { PreTitleSetupSlide } from "./slides/title/PreTitleSetupSlide";
import { TitleSlide } from "./slides/title/TitleSlide";
import { IntroductionSection } from "./slides/00-introduction/IntroductionSection";
import { HowLlmsWorkSection } from "./slides/01-how-llms-work/HowLlmsWorkSection";
import { TheAiStackSection } from "./slides/02-the-ai-stack/TheAiStackSection";
import { InteractionPatternsSection } from "./slides/03-interaction-patterns/InteractionPatternsSection";
import { ContextEngineeringSection } from "./slides/04-context-engineering/ContextEngineeringSection";
import { CodingAgentsInPracticeSection } from "./slides/05-coding-agents-in-practice/CodingAgentsInPracticeSection";
import { BiasPrivacySecuritySection } from "./slides/06-bias-privacy-security/BiasPrivacySecuritySection";
import { TheBiggerPictureSection } from "./slides/07-bigger-picture/TheBiggerPictureSection";

export default function App() {
  return (
    <SlideApp title="The AI Stack Every Consultant Should Understand">
      <NetlightThemeProvider theme="light">
        <PreTitleSetupSlide />
        <TitleSlide />
        <IntroductionSection />
        <HowLlmsWorkSection />
        <TheAiStackSection />
        <InteractionPatternsSection />
        <ContextEngineeringSection />
        <CodingAgentsInPracticeSection />
        <BiasPrivacySecuritySection />
        <TheBiggerPictureSection />
      </NetlightThemeProvider>
    </SlideApp>
  );
}
