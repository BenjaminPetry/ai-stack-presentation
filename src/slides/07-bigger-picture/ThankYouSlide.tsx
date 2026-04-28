import { Slide, type SlideIntent, type SlideSettings } from "@benjaminpetry/ai-slides-core";
import { ImageContentLayout } from "@benjaminpetry/ai-slides-template-netlight";
import speakerPhoto from "../../assets/Benjamin-Petry.jpg";
import linkedInLogo from "../../assets/LinkedIn.png";
import thankYouPhoto from "../../assets/thank-you-photo.png";
import linkedInQr from "../../assets/Benjamin Petry-QRCode.svg";
import "./ThankYouSlide.scss";

export const slideIntent: SlideIntent = {
  id: "SI-thank-you",
  purpose: "Close the session with contact details and a QR code link to the demo code repository.",
  notes: "\"Thank you. I hope this gave you a clearer picture of what's actually going on under the hood — and what it means for how you work.\"\n\"If you want to go deeper, scan the QR code — that's my LinkedIn. I'm happy to keep the conversation going.\"\n\"The code for this presentation is also on GitHub if you want to explore how it was built.\"",
  type: "content",
};

export const slideSettings: SlideSettings = {};


export function ThankYouSlide() {
  return (
    <Slide intentId={slideIntent.id} intent={slideIntent} notes={slideIntent.notes} settings={slideSettings}>
      <ImageContentLayout
        imageSrc={thankYouPhoto}
        imageAlt="Thank you"
        imagePosition="right"
      >
        <div className="si-thank-you">
          <div className="si-thank-you__spacer" aria-hidden="true" />
          <div className="si-thank-you__contact-row">
            <div className="si-thank-you__speaker">
              <img
                src={speakerPhoto}
                alt="Benjamin Petry"
                className="si-thank-you__speaker-photo"
              />
              <div className="si-thank-you__bio">
                <strong className="si-thank-you__name">Benjamin Petry</strong>
                <span className="si-thank-you__role">Design & GenAI</span>
                <a
                  href="mailto:benjamin.petry@netlight.com"
                  className="si-thank-you__email"
                >
                  benjamin.petry@netlight.com
                </a>
                <span className="si-thank-you__company">Netlight Consulting GmbH</span>
              </div>
            </div>
            <div className="si-thank-you__qr-box">
              <img src={linkedInLogo} alt="LinkedIn" className="si-thank-you__linkedin-logo" />
              <img src={linkedInQr} alt="LinkedIn QR code" className="si-thank-you__qr-image" />
            </div>
          </div>
        </div>
      </ImageContentLayout>
    </Slide>
  );
}
