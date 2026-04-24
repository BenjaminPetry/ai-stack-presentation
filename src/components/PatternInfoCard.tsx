import { BrandBox } from "@benjaminpetry/ai-slides-template-netlight";
import "./PatternInfoCard.scss";

type PatternInfoCardProps = {
  heading: string;
  children: React.ReactNode;
};

/**
 * PatternInfoCard — A bordered content card for interaction pattern slides.
 *
 * Renders a no-fill BrandBox with a bold uppercase heading label at the top
 * and free-form body content below. Used for WHEN TO USE, HOW IT WORKS,
 * CONSIDERATIONS, and STRUCTURE cards across the Interaction Patterns section.
 */
export function PatternInfoCard({ heading, children }: PatternInfoCardProps) {
  return (
    <BrandBox border className="pattern-info-card">
      <span className="pattern-info-card__heading">{heading}</span>
      <div className="pattern-info-card__body">{children}</div>
    </BrandBox>
  );
}
