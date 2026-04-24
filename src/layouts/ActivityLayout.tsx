import type { ReactNode } from "react";
import "./ActivityLayout.scss";

export type ActivityLayoutProps = {
  /** Activity title — shown above the panels, white text over the image. */
  heading: string;
  /** Duration in minutes — shown in top-right badge. Omit to hide. */
  duration?: number;
  /** Full-bleed background image. Falls back to a dark surface when omitted. */
  imageSrc?: string;
  /** Main task content rendered in the left panel (typically an <ol>). */
  children: ReactNode;
  /** Optional reference content rendered in the right panel. */
  reference?: ReactNode;
  /** Heading for the reference panel. Defaults to "Reference". */
  referenceHeading?: string;
};

/**
 * ActivityLayout — Full-bleed image with two-panel activity structure.
 *
 * Signals a mode shift from content delivery to hands-on work.
 * Left panel: step-by-step task instructions.
 * Right panel (optional): reference material, scaffolding, or prompt templates.
 *
 * Presentation-local layout — not part of the template package.
 *
 * Best for: exercises, live challenges, individual/group work prompts.
 */
export function ActivityLayout({
  heading,
  duration,
  imageSrc,
  children,
  reference,
  referenceHeading = "Reference",
}: ActivityLayoutProps) {
  return (
    <div className="ai-layout template-netlight template-netlight--full-bleed demo-activity-layout">
      {imageSrc && (
        <img
          className="demo-activity-layout__bg"
          src={imageSrc}
          alt=""
          aria-hidden="true"
        />
      )}
      <div className="demo-activity-layout__overlay" />

      <div className="demo-activity-layout__body">
        <div className="demo-activity-layout__meta">
          <span className="demo-activity-layout__badge">Your turn</span>
          {duration != null && (
            <span className="demo-activity-layout__duration">
              ⏱ {duration} min
            </span>
          )}
        </div>

        <h1 className="demo-activity-layout__heading">{heading}</h1>

        <div className="demo-activity-layout__panels">
          <div className="demo-activity-layout__task">{children}</div>
          {reference != null && (
            <div className="demo-activity-layout__reference">
              <h2 className="demo-activity-layout__panel-heading">
                {referenceHeading}
              </h2>
              {reference}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
